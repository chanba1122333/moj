package runner

import (
	"archive/tar"
	"bytes"
	"context"
	"fmt"
	"io"
	"strings"
	"time"

	"github.com/docker/docker/api/types/container"
	"github.com/docker/docker/client"
	"github.com/docker/docker/pkg/stdcopy"
)

// RunSandbox executes the given code inside a temporary docker container with dynamic input.
func RunSandbox(ctx context.Context, language string, code string, input string) (string, error) {
	cli, err := client.NewClientWithOpts(client.FromEnv, client.WithAPIVersionNegotiation())
	if err != nil {
		return "", fmt.Errorf("failed to create docker client: %w", err)
	}
	defer cli.Close()

	var fileName, cmdStr string
	switch language {
	case "python":
		fileName = "main.py"
		cmdStr = "python3 /app/main.py < /app/input.txt"
	case "go":
		fileName = "main.go"
		cmdStr = "go run /app/main.go < /app/input.txt"
	case "cpp":
		fileName = "main.cpp"
		cmdStr = "g++ /app/main.cpp -o /app/a.out && /app/a.out < /app/input.txt"
	default:
		return "", fmt.Errorf("unsupported language: %s", language)
	}

	// Create Container
	resp, err := cli.ContainerCreate(ctx, &container.Config{
		Image:        "runner-image:latest",
		Cmd:          []string{"sh", "-c", cmdStr},
		OpenStdin:    false, // No longer need open stdin stream
		StdinOnce:    false,
		AttachStdin:  false,
		AttachStdout: true,
		AttachStderr: true,
	}, &container.HostConfig{
		AutoRemove: true,
		Resources: container.Resources{
			Memory:   256 * 1024 * 1024, // 256MB
			NanoCPUs: 1000000000,        // 1 CPU
		},
	}, nil, nil, "")
	if err != nil {
		return "", fmt.Errorf("failed to create container: %w", err)
	}

	containerID := resp.ID

	// Copy code file AND input.txt to container using a tar archive
	var tarBuffer bytes.Buffer
	tarWriter := tar.NewWriter(&tarBuffer)
	
	// Write code file
	codeBytes := []byte(code)
	tarWriter.WriteHeader(&tar.Header{
		Name: fileName,
		Mode: 0644,
		Size: int64(len(codeBytes)),
	})
	tarWriter.Write(codeBytes)

	// Write input.txt file
	inputBytes := []byte(input)
	tarWriter.WriteHeader(&tar.Header{
		Name: "input.txt",
		Mode: 0644,
		Size: int64(len(inputBytes)),
	})
	tarWriter.Write(inputBytes)
	
	tarWriter.Close()

	err = cli.CopyToContainer(ctx, containerID, "/app", &tarBuffer, container.CopyToContainerOptions{})
	if err != nil {
		return "", fmt.Errorf("failed to copy code to container: %w", err)
	}

	// Attach to container to stream stdout, stderr
	attachResp, err := cli.ContainerAttach(ctx, containerID, container.AttachOptions{
		Stream: true,
		Stdin:  false,
		Stdout: true,
		Stderr: true,
	})
	if err != nil {
		return "", fmt.Errorf("failed to attach to container: %w", err)
	}
	defer attachResp.Close()

	// Start container
	if err := cli.ContainerStart(ctx, containerID, container.StartOptions{}); err != nil {
		return "", fmt.Errorf("failed to start container: %w", err)
	}

	// Wait for container to finish or timeout
	statusCh, errCh := cli.ContainerWait(ctx, containerID, container.WaitConditionNotRunning)
	select {
	case err := <-errCh:
		if err != nil {
			return "", fmt.Errorf("container wait error: %w", err)
		}
	case <-statusCh:
		// Completed
	case <-time.After(10 * time.Second): // 10-second global timeout
		cli.ContainerKill(context.Background(), containerID, "SIGKILL")
		return "", fmt.Errorf("time limit exceeded")
	}

	// Read logs (stdout/stderr)
	outBuf := new(bytes.Buffer)
	errBuf := new(bytes.Buffer)
	_, err = stdcopy.StdCopy(outBuf, errBuf, attachResp.Reader)
	if err != nil && err != io.EOF {
		return "", fmt.Errorf("failed to read container output: %w", err)
	}

	combinedOutput := outBuf.String()
	if errBuf.Len() > 0 {
		// Ignore Go build errors like '# command-line-arguments' from stderr if it exists, or just append it
		stderrStr := errBuf.String()
		if !strings.Contains(stderrStr, "# command-line-arguments") {
			combinedOutput += "\n[Error Output]:\n" + stderrStr
		}
	}

	return combinedOutput, nil
}

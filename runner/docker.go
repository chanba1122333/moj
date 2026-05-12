package runner

import (
	"bytes"
	"context"
	"fmt"
	"io"
	"time"

	"github.com/docker/docker/api/types/container"
	"github.com/docker/docker/client"
	"github.com/docker/docker/pkg/stdcopy"
)

// RunSandbox executes the given code inside a temporary docker container.
func RunSandbox(ctx context.Context, code string) (string, error) {
	cli, err := client.NewClientWithOpts(client.FromEnv, client.WithAPIVersionNegotiation())
	if err != nil {
		return "", fmt.Errorf("failed to create docker client: %w", err)
	}
	defer cli.Close()

	// Create Container
	resp, err := cli.ContainerCreate(ctx, &container.Config{
		Image:        "runner-image:latest",
		Cmd:          []string{"/app/run.sh"},
		OpenStdin:    true,
		StdinOnce:    true,
		AttachStdin:  true,
		AttachStdout: true,
		AttachStderr: true,
	}, &container.HostConfig{
		AutoRemove: true,
		Resources: container.Resources{
			Memory:   128 * 1024 * 1024, // 128MB
			NanoCPUs: 1000000000,        // 1 CPU
		},
	}, nil, nil, "")
	if err != nil {
		return "", fmt.Errorf("failed to create container: %w", err)
	}

	containerID := resp.ID

	// Attach to container to stream stdin, stdout, stderr
	attachResp, err := cli.ContainerAttach(ctx, containerID, container.AttachOptions{
		Stream: true,
		Stdin:  true,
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

	// Write code to stdin
	go func() {
		defer attachResp.CloseWrite()
		io.WriteString(attachResp.Conn, code)
	}()

	// Wait for container to finish or timeout
	statusCh, errCh := cli.ContainerWait(ctx, containerID, container.WaitConditionNotRunning)
	select {
	case err := <-errCh:
		if err != nil {
			return "", fmt.Errorf("container wait error: %w", err)
		}
	case <-statusCh:
		// Completed
	case <-time.After(3 * time.Second): // 3-second global timeout for MVP
		// Kill container if it times out
		cli.ContainerKill(context.Background(), containerID, "SIGKILL")
		return "", fmt.Errorf("time limit exceeded")
	}

	// Read logs (stdout/stderr)
	outBuf := new(bytes.Buffer)
	errBuf := new(bytes.Buffer)

	// Since we used AutoRemove, we cannot use ContainerLogs. We must read from the attach stream.
	// We use stdcopy.StdCopy to demultiplex the docker stream format
	_, err = stdcopy.StdCopy(outBuf, errBuf, attachResp.Reader)
	if err != nil && err != io.EOF {
		return "", fmt.Errorf("failed to read container output: %w", err)
	}

	combinedOutput := outBuf.String()
	if errBuf.Len() > 0 {
		combinedOutput += "\n[Error Output]:\n" + errBuf.String()
	}

	return combinedOutput, nil
}

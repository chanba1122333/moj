package runner

import (
	"strings"

	"github.com/chanba1122333/moj/models"
)

func Evaluate(output string, expected string) models.SubmissionResponse {
	cleanOut := strings.TrimSpace(output)
	cleanExp := strings.TrimSpace(expected)

	if cleanOut == cleanExp {
		return models.SubmissionResponse{
			Status: "accepted",
			Passed: 1,
			Total:  1,
		}
	}

	// For MVP, hardcode diagnostic tag for wrong answer
	return models.SubmissionResponse{
		Status: "wrong_answer",
		Passed: 0,
		Total:  1,
		FailedCases: []models.FailedCase{
			{
				CaseID:        "test_1",
				Expected:      cleanExp,
				Actual:        cleanOut,
				DiagnosticTag: "루프 방향 오류이거나 잘못된 점화식을 사용했습니다.",
			},
		},
	}
}

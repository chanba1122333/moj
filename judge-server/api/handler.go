package api

import (
	"fmt"
	"net/http"
	"strings"

	"github.com/chanba1122333/moj/models"
	"github.com/chanba1122333/moj/runner"
	"github.com/gin-gonic/gin"
)

func HandleSubmit(c *gin.Context) {
	var req models.SubmissionRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	problem, exists := models.ProblemsDB[req.ProblemID]
	if !exists {
		// Fallback to a default if not found
		problem = models.Problem{
			ID: req.ProblemID,
			TestCases: []models.TestCase{
				{Input: "", Expected: "", DiagnosticTag: "알 수 없는 논리 오류가 발생했습니다."},
			},
		}
	}

	passedCount := 0
	totalCount := len(problem.TestCases)

	for i, tc := range problem.TestCases {
		output, err := runner.RunSandbox(c.Request.Context(), req.Language, req.Code, tc.Input)
		
		if err != nil {
			if err.Error() == "time limit exceeded" {
				c.JSON(http.StatusOK, models.SubmissionResponse{Status: "time_limit_exceeded"})
				return
			}
			c.JSON(http.StatusOK, models.SubmissionResponse{
				Status: "runtime_error",
				FailedCases: []models.FailedCase{
					{
						CaseID:        fmt.Sprintf("test_%d", i+1),
						Expected:      tc.Expected,
						Actual:        err.Error() + "\n" + output,
						DiagnosticTag: "런타임 에러(Runtime Error)가 발생했습니다. (예: 인덱스 초과, 0으로 나누기, 구문 오류)",
					},
				},
			})
			return
		}

		cleanOut := strings.TrimSpace(output)
		cleanExp := strings.TrimSpace(tc.Expected)

		if cleanOut != cleanExp {
			c.JSON(http.StatusOK, models.SubmissionResponse{
				Status: "wrong_answer",
				Passed: passedCount,
				Total:  totalCount,
				FailedCases: []models.FailedCase{
					{
						CaseID:        fmt.Sprintf("test_%d", i+1),
						Expected:      cleanExp,
						Actual:        cleanOut,
						DiagnosticTag: tc.DiagnosticTag,
					},
				},
			})
			return
		}
		passedCount++
	}

	c.JSON(http.StatusOK, models.SubmissionResponse{
		Status: "accepted",
		Passed: passedCount,
		Total:  totalCount,
	})
}

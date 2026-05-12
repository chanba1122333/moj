package api

import (
	"net/http"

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

	// Run code via runner package
	output, err := runner.RunSandbox(c.Request.Context(), req.Code)
	if err != nil {
		if err.Error() == "time limit exceeded" {
			c.JSON(http.StatusOK, models.SubmissionResponse{Status: "time_limit_exceeded"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Sandbox execution failed: " + err.Error()})
		return
	}

	// Evaluate results (Mocking expected output for MVP '평범한 배낭')
	expectedOutput := "14\n"
	res := runner.Evaluate(output, expectedOutput)

	c.JSON(http.StatusOK, res)
}

package models

type SubmissionRequest struct {
	ProblemID string `json:"problem_id"`
	Language  string `json:"language"`
	Code      string `json:"code"`
}

type FailedCase struct {
	CaseID        string `json:"case_id"`
	InputSummary  string `json:"input_summary"`
	Expected      string `json:"expected"`
	Actual        string `json:"actual"`
	DiagnosticTag string `json:"diagnostic_tag"`
}

type SubmissionResponse struct {
	Status      string       `json:"status"` // "accepted", "wrong_answer", "time_limit_exceeded", "runtime_error"
	Passed      int          `json:"passed"`
	Total       int          `json:"total"`
	RuntimeMs   int          `json:"runtime_ms"`
	FailedCases []FailedCase `json:"failed_cases"`
}

package predict

type PredictRequestText struct {
	Text string `json:"text"`
}

type Result struct {
	ProbabilityAIGenerated float64 `json:"probability_ai_generated"`
	Error                  string  `json:"error"`
}

type Response struct {
	Status string `json:"status"`
	Result Result `json:"result"`
}

package predict

import (
	"context"
	"encoding/json"
	"io"
	"net/http"
)

type PredictHandler struct {
	useCase PredictUseCase
}

func NewPredictHandler(useCase PredictUseCase) *PredictHandler {
	return &PredictHandler{useCase: useCase}
}

func (h *PredictHandler) handleFile(ctx context.Context, w http.ResponseWriter, r *http.Request) bool {
	file, header, err := r.FormFile("file")
	if err != nil {
		return false
	}
	defer file.Close()
	data, err := io.ReadAll(file)
	if err != nil {
		http.Error(w, "failed to read file", http.StatusBadRequest)
		return true
	}
	resp, err := h.useCase.HandleFile(ctx, header.Filename, data)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return true
	}
	writeJSON(w, resp)
	return true
}

func (h *PredictHandler) handleText(ctx context.Context, w http.ResponseWriter, r *http.Request) {
	var body PredictRequestText
	if err := json.NewDecoder(r.Body).Decode(&body); err != nil {
		http.Error(w, "invalid json", http.StatusBadRequest)
		return
	}
	resp, err := h.useCase.HandleText(ctx, body.Text)
	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}
	writeJSON(w, resp)
}

func (h *PredictHandler) ServeHTTP(w http.ResponseWriter, r *http.Request) {
	ctx := r.Context()

	if h.handleFile(ctx, w, r) {
		return
	}
	h.handleText(ctx, w, r)
}

func writeJSON(w http.ResponseWriter, v interface{}) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(http.StatusOK)
	if err := json.NewEncoder(w).Encode(v); err != nil {
		http.Error(w, "failed to encode response", http.StatusInternalServerError)
	}
}

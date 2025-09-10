package main

import (
	"log"
	"net/http"
	"os"

	"github.com/Sp1ta4/predict_ai/initializers"
	"github.com/Sp1ta4/predict_ai/internal/predict"
)

func init() {
	initializers.LoadEnvVariables()
}

func corsMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Access-Control-Allow-Origin", "http://localhost:5173")
		w.Header().Set("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
		w.Header().Set("Access-Control-Allow-Headers", "Content-Type")

		// Если это preflight-запрос OPTIONS — просто отвечаем 200
		if r.Method == "OPTIONS" {
			w.WriteHeader(http.StatusOK)
			return
		}

		next.ServeHTTP(w, r)
	})
}
func main() {
	service := predict.NewPredictService(os.Getenv("AI_SERVICE_URL"))
	useCase := predict.NewPredictUseCase(service)
	handler := predict.NewPredictHandler(useCase)

	http.Handle("/predict", corsMiddleware(handler))

	log.Println("Go service running on :8888")
	log.Fatal(http.ListenAndServe(":8888", nil))
}

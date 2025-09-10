package predict

import (
	"bytes"
	"context"
	"encoding/json"

	// "fmt"
	"mime/multipart"
	"net/http"
	"time"
)

type PredictService interface {
	PredictText(ctx context.Context, text string) (*Response, error)
	PredictFile(ctx context.Context, filename string, file []byte) (*Response, error)
}

type predictService struct {
	baseURL    string
	httpClient *http.Client
}

func NewPredictService(baseURL string) PredictService {
	return &predictService{
		baseURL: baseURL,
		httpClient: &http.Client{
			Timeout: 10 * time.Second,
		},
	}
}

func (s *predictService) PredictText(ctx context.Context, text string) (*Response, error) {
	body := map[string]string{"text": text}
	jsonData, _ := json.Marshal(body)

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, s.baseURL+"/predict-text", bytes.NewReader(jsonData))
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", "application/json")

	resp, err := s.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result Response
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return &result, nil
}

// Отправка файла
func (s *predictService) PredictFile(ctx context.Context, filename string, file []byte) (*Response, error) {
	var buf bytes.Buffer
	writer := multipart.NewWriter(&buf)

	part, err := writer.CreateFormFile("file", filename)
	if err != nil {
		return nil, err
	}
	part.Write(file)
	writer.Close()

	req, err := http.NewRequestWithContext(ctx, http.MethodPost, s.baseURL+"/predict-file", &buf)
	if err != nil {
		return nil, err
	}
	req.Header.Set("Content-Type", writer.FormDataContentType())

	resp, err := s.httpClient.Do(req)
	if err != nil {
		return nil, err
	}
	defer resp.Body.Close()

	var result Response
	if err := json.NewDecoder(resp.Body).Decode(&result); err != nil {
		return nil, err
	}

	return &result, nil
}

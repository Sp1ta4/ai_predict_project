package predict

import (
	"context"
	"errors"
)

type PredictUseCase interface {
	HandleText(ctx context.Context, text string) (*Response, error)
	HandleFile(ctx context.Context, filename string, file []byte) (*Response, error)
}

type predictUseCase struct {
	service PredictService
}

func NewPredictUseCase(service PredictService) PredictUseCase {
	return &predictUseCase{service: service}
}

func (u *predictUseCase) HandleText(ctx context.Context, text string) (*Response, error) {
	if text == "" {
		return nil, errors.New("text is empty")
	}
	return u.service.PredictText(ctx, text)
}

func (u *predictUseCase) HandleFile(ctx context.Context, filename string, file []byte) (*Response, error) {
	if len(file) == 0 {
		return nil, errors.New("file is empty")
	}
	return u.service.PredictFile(ctx, filename, file)
}

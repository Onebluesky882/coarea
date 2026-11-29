package post

import (
	"time"

	"github.com/google/uuid"
	"github.com/uptrace/bun"
)

type Post struct {
	bun.BaseModel `bun:"table:posts,alias:p"`
	ID uuid.UUID `bun:"id,pk,type:uuid,default:gen_random_uuid()"`
	UserID    uuid.UUID    `bun:"user_id,type:uuid,notnull"`
	Content   *string    `bun:"content"`
	CreatedAt time.Time `bun:"created_at,nullzero,default:current_timestamp"`
	UpdatedAt time.Time `bun:"updated_at,nullzero,default:current_timestamp"`
}

type CreatePostRequest struct {
    Content *string `json:"content"`
}

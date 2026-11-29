package server

import (
	"context"
	"log"

	"github.com/gofiber/fiber/v3"

	"go-api/internal/database"
	"go-api/internal/post"
)

type FiberServer struct {
	*fiber.App

	db database.Service
}

func New() *FiberServer {
	db := database.New()

	ctx := context.Background()
	if err := post.CreatePostTable(ctx, db.DB()); err != nil {
		log.Fatal(err)
	}

		if err := database.InspectDatabase(ctx, db.DB());err != nil{
		log.Fatal(err)
	}

	
 
	server := &FiberServer{
		App: fiber.New(fiber.Config{
			ServerHeader: "go-api",
			AppName:      "go-api",
		}),

		db: database.New(),
	}

// Register Routes
	post.Register(server.App, db.DB())
	return server
}

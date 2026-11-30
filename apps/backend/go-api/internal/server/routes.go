package server

import (
	"go-api/internal/post"
	"log"

	"github.com/gofiber/fiber/v3"
	"github.com/gofiber/fiber/v3/middleware/cors"
)

func (s *FiberServer) RegisterFiberRoutes(
	authMiddleware fiber.Handler,
) {
	// CORS Middleware
	s.App.Use(cors.New(cors.Config{
		AllowOrigins: []string{"*"},
		AllowMethods: []string{
			"GET",
			"POST",
			"PUT",
			"DELETE",
			"OPTIONS",
			"PATCH",
		},
		AllowHeaders: []string{
			"Accept",
			"Authorization",
			"Content-Type",
		},
		AllowCredentials: false,
		MaxAge:           300,
	}))

	// Public Routes
	s.App.Get("/", s.HelloWorldHandler)
	s.App.Get("/health", s.healthHandler)

	// API Routes
	RegisterRoutes(s, authMiddleware)
}

func (s *FiberServer) HelloWorldHandler(c fiber.Ctx) error {
	return c.JSON(fiber.Map{
		"message": "Hello World",
	})
}

func (s *FiberServer) healthHandler(c fiber.Ctx) error {
	return c.JSON(s.db.Health())
}

// Register API Routes
func RegisterRoutes(
	s *FiberServer,
	authMiddleware fiber.Handler,
) {
	api := s.App.Group("/api/v1")

	// Protected Routes
	protected := api.Group("", authMiddleware)

	// Post Domain
	post.Register(protected, s.db.DB())
	for _, routes := range s.App.Stack() {
		for _, route := range routes {
			log.Printf("%s %s", route.Method, route.Path)
		}

	}
}

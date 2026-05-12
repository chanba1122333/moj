package main

import (
	"log"

	"github.com/chanba1122333/moj/api"
	"github.com/gin-gonic/gin"
)

func main() {
	r := gin.Default()

	// Simple CORS Middleware
	r.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, GET, OPTIONS, PUT, DELETE")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Accept, Content-Type, Content-Length, Accept-Encoding, X-CSRF-Token, Authorization")
		
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// Health check
	r.GET("/ping", func(c *gin.Context) {
		c.JSON(200, gin.H{
			"message": "pong",
		})
	})

	// Submission endpoint
	r.POST("/submit", api.HandleSubmit)

	log.Println("Starting MOJ Judge Server on :8080...")
	if err := r.Run(":8080"); err != nil {
		log.Fatal(err)
	}
}

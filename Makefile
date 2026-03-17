.PHONY: up dev down restart logs build clean db-shell db-reset backend-shell frontend-shell help

help: ## Show this help
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "\033[36m%-20s\033[0m %s\n", $$1, $$2}'

up: ## Start all services (production build)
	docker compose up --build -d

dev: ## Start with frontend hot reload
	docker compose --profile dev up --build -d

down: ## Stop all services
	docker compose --profile dev down

restart: ## Restart all services
	docker compose --profile dev down
	docker compose up --build -d

logs: ## Follow all logs
	docker compose logs -f

logs-be: ## Follow backend logs
	docker compose logs -f backend

logs-fe: ## Follow frontend logs
	docker compose logs -f frontend

build: ## Rebuild all images (no cache)
	docker compose build --no-cache

clean: ## Stop everything and remove volumes (DB reset!)
	docker compose --profile dev down -v

db-shell: ## Open psql shell
	docker compose exec db psql -U baeko

db-reset: ## Reset database (destroys data!)
	docker compose down -v
	docker compose up db -d

backend-shell: ## Shell into backend container
	docker compose exec backend sh

frontend-shell: ## Shell into frontend container
	docker compose exec frontend sh

.DEFAULT_GOAL := help

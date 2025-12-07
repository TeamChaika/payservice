.PHONY: help build up down logs migrate shell test clean

help:
	@echo "Доступные команды:"
	@echo "  make build     - Собрать контейнеры"
	@echo "  make up        - Запустить проект"
	@echo "  make down      - Остановить проект"
	@echo "  make logs      - Посмотреть логи"
	@echo "  make migrate   - Применить миграции"
	@echo "  make shell     - Войти в backend shell"
	@echo "  make test      - Запустить тесты"
	@echo "  make clean     - Очистить все данные"

build:
	docker-compose build

up:
	docker-compose up -d

down:
	docker-compose down

logs:
	docker-compose logs -f

migrate:
	docker-compose exec backend alembic upgrade head

shell:
	docker-compose exec backend /bin/bash

test:
	docker-compose exec backend pytest

clean:
	docker-compose down -v
	rm -rf backend/__pycache__
	rm -rf frontend-admin/node_modules
	rm -rf frontend-guest/node_modules

restart:
	docker-compose restart

ps:
	docker-compose ps

backend-logs:
	docker-compose logs -f backend

celery-logs:
	docker-compose logs -f celery-worker celery-beat


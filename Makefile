ENGINE ?= docker
-include .docker/local.mk

ifeq ($(origin SITE_HOST), undefined)
SITE_HOST_DEFAULT = 1
endif
SITE_HOST ?= 0.0.0.0
SITE_PORT ?= 8080
export ENGINE SITE_HOST SITE_PORT SITE_HOST_DEFAULT

COMPOSE = bash .docker/preview-compose.sh

.PHONY: up down logs ps
up:
	$(COMPOSE) up -d --build --force-recreate

down:
	$(COMPOSE) down

logs:
	$(COMPOSE) logs -f

ps:
	$(COMPOSE) ps

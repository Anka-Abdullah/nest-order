.PHONY: run stop inventory order

run:
	docker compose -f docker-compose.yml up

stop:
	docker compose down -v

inventory:
	docker exec -it postgres psql -U postgres -d inventory_db -c "SELECT * FROM inventory;"

order:
	docker exec -it postgres psql -U postgres -d order_db -c "SELECT * FROM orders;"
<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest
<br>

## Microservices Backend Test - Order System

This project is a technical test for Backend Developer candidates. It
simulates a distributed system using microservices architecture with
asynchronous communication via RabbitMQ.

<br>

## 📦 Services Overview

| Service | Description |
|--------|-------------|
| `order-service` | Exposes an API to create orders and publishes `order.created` events |
| `inventory-service` | Listens to `order.created`, checks stock availability, updates inventory, and publishes inventory results |
| `notification-service` | Listens to inventory result events and logs a success or failure message |

<br>

## 🛠 Tech Stack

- NestJS  
- TypeORM  
- RabbitMQ  
- PostgreSQL
- Docker  

<br>

## 🐳 Running the Application (via Docker)

- Docker & Docker Compose installed

- run all services :  `$ make run`

- stop all services : `$ make stop`

- success test : <br>
`curl --location 'http://localhost:3001/orders' \
--header 'Content-Type: application/json' \
--data '{
    "userId": "01KAKJJP63H5F6K3G8NPA7VCFT",
    "itemId": "ITEM-001",
    "quantity": 1
}'`

- failed test : <br>
`curl --location 'http://localhost:3001/orders' \
--header 'Content-Type: application/json' \
--data '{
    "userId": "01KAKJJP63H5F6K3G8NPA7VCFT",
    "itemId": "ITEM-0013",
    "quantity": 1
}'`

- Check Order Data: : `$ make order`

- Check Inventory Data:: `$ make inventory`

<br>

## 📄 License

MIT

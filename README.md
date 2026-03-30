# Promo Codes API (test-task)

## Запуск (Docker Compose)

Сидинг (создание тестовых данных) выполняется в отдельном сервисе `seed` перед запуском приложения.


docker compose up --build

Проверить логи сидера:

```bash
docker compose logs -f seed
```

После успешного запуска API будет доступно по адресу:

- `http://localhost:3000`


## Seed data

Users (3):
- `alice@example.com`
- `bob@example.com`
- `carol@example.com`

Promo codes (5):
- `PROMO10` (discount 10%, limit 3)
- `PROMO15` (discount 15%, limit 2)
- `PROMO20` (discount 20%, limit 5)
- `PROMO25` (discount 25%, limit 1)
- `PROMO30` (discount 30%, limit 4)

## Endpoints

`user`
- `GET /user?page=1&pageSize=10` — список пользователей (пагинация)

`promo` (CRUD)
- `POST /promo` — создать промокод
- `GET /promo?page=1&pageSize=10` — список промокодов (пагинация)
- `GET /promo/:id` — получить промокод
- `PATCH /promo/:id` — обновить промокод
- `DELETE /promo/:id` — удалить промокод

`promo-activation`
- `POST /promo-activation/activate` — активация промокода по `email`
  - body:
    ```json
    { "email": "alice@example.com", "code": "PROMO10" }
    ```

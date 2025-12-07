# HelpChaika - SaaS для кафе и ресторанов

Платформа для приема депозитов и продажи билетов на мероприятия через СБП.

## 🎯 Возможности

- 🎫 **Продажа билетов** на мероприятия с различными типами
- 💰 **Прием депозитов** для резервирования столиков
- 📱 **Оплата через СБП** (QR Manager интеграция)
- 👥 **Управление персоналом** с ролями и правами
- 📊 **Аналитика и отчеты** по продажам и мероприятиям
- 💳 **Внутренний биллинг** с комиссиями и подписками
- 📧 **Email/SMS уведомления** для пользователей
- ⭐ **Система отзывов** о мероприятиях
- 🗺️ **Геолокация** мероприятий
- 🔐 **Двухфакторная аутентификация** (2FA)

## 🛠 Технологии

### Backend
- **FastAPI** - современный async фреймворк для Python
- **PostgreSQL 16** - надежная реляционная БД
- **Redis** - кеширование и очереди задач
- **SQLAlchemy 2.0** - ORM для работы с БД
- **Alembic** - миграции базы данных
- **Celery** - фоновые и периодические задачи
- **Pydantic v2** - валидация данных
- **JWT** - безопасная аутентификация

### Frontend Admin
- **Vue 3** (Composition API) + **TypeScript**
- **Vite** - быстрая сборка
- **Pinia** - управление состоянием
- **Vue Router** - маршрутизация
- **TailwindCSS** - современные стили
- **PrimeVue** - готовые UI компоненты

### Frontend Guest
- **Vue 3** + **TypeScript**
- **TailwindCSS** - адаптивный дизайн
- Простой и быстрый интерфейс для гостей

### DevOps
- **Docker** + **Docker Compose**
- **Nginx** - reverse proxy
- **PostgreSQL** + **Redis** в контейнерах

## 🚀 Быстрый старт

### Требования

- Docker и Docker Compose
- Git

### Установка

1. **Клонируйте репозиторий**
```bash
git clone <repository-url>
cd ServicePay
```

2. **Создайте .env файл**
```bash
cp backend/.env.example backend/.env
```

Отредактируйте `backend/.env` и укажите:
- `SECRET_KEY` - случайная строка для JWT
- `ENCRYPTION_KEY` - 32-байтный ключ для шифрования (base64)
- `JWT_SECRET_KEY` - ключ для JWT токенов
- Настройки SMS и Email провайдеров

3. **Запустите проект**
```bash
docker-compose up -d
```

4. **Примените миграции БД**
```bash
make migrate
# или
docker-compose exec backend alembic upgrade head
```

5. **Откройте в браузере:**
- 🔧 API документация: http://localhost:8000/docs
- 👨‍💼 Админ панель: http://localhost:3000
- 👤 Гостевой портал: http://localhost:3001

## 📝 Команды Makefile

```bash
make help        # Показать все команды
make build       # Собрать контейнеры
make up          # Запустить проект
make down        # Остановить проект
make logs        # Посмотреть логи
make migrate     # Применить миграции
make shell       # Войти в backend shell
make test        # Запустить тесты
make clean       # Очистить все данные
```

## 📦 Структура проекта

```
/
├── backend/                 # Backend на FastAPI
│   ├── app/
│   │   ├── api/            # API endpoints
│   │   ├── models/         # SQLAlchemy модели
│   │   ├── schemas/        # Pydantic схемы
│   │   ├── services/       # Бизнес-логика
│   │   ├── core/           # Безопасность, шифрование
│   │   ├── tasks/          # Celery задачи
│   │   └── websocket/      # WebSocket handlers
│   ├── alembic/            # Миграции БД
│   └── tests/              # Тесты
│
├── frontend-admin/          # Админ панель (Vue 3)
│   └── src/
│       ├── api/            # API клиенты
│       ├── components/     # Vue компоненты
│       ├── stores/         # Pinia stores
│       ├── views/          # Страницы
│       └── router/         # Маршрутизация
│
├── frontend-guest/          # Гостевой портал (Vue 3)
│   └── src/
│       └── views/          # Страницы для гостей
│
├── docker/                  # Docker конфигурация
│   └── nginx/              # Nginx настройки
│
├── docker-compose.yml       # Оркестрация контейнеров
└── Makefile                 # Команды для разработки
```

## 🔧 Разработка

### Backend (локально)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # или venv\Scripts\activate на Windows
pip install -r requirements.txt
uvicorn app.main:app --reload
```

### Frontend Admin (локально)

```bash
cd frontend-admin
npm install
npm run dev
```

### Frontend Guest (локально)

```bash
cd frontend-guest
npm install
npm run dev
```

## 🗄 База данных

### Создание миграции

```bash
docker-compose exec backend alembic revision --autogenerate -m "Description"
```

### Применение миграций

```bash
docker-compose exec backend alembic upgrade head
```

### Откат миграции

```bash
docker-compose exec backend alembic downgrade -1
```

## 📊 Основные модели данных

- **User** - пользователи (владельцы, персонал, гости)
- **Venue** - заведения (кафе, рестораны)
- **Event** - мероприятия
- **Payment** - платежи (депозиты, билеты, пополнение)
- **Ticket** - билеты на мероприятия
- **TicketType** - типы билетов (VIP, Standard, etc.)
- **Balance** - балансы пользователей
- **BalanceTransaction** - транзакции по балансу
- **Terminal** - терминалы для приема платежей
- **Refund** - возвраты средств
- **Review** - отзывы о мероприятиях
- **Staff** - персонал заведений

## 🔐 Безопасность

- JWT токены для аутентификации
- Двухфакторная аутентификация (TOTP)
- Шифрование чувствительных данных (API ключи)
- HTTPS для production
- CORS политика
- Rate limiting (рекомендуется добавить)

## 📱 API Endpoints

### Аутентификация
- `POST /api/v1/auth/register` - регистрация
- `POST /api/v1/auth/login` - вход
- `GET /api/v1/auth/me` - текущий пользователь
- `POST /api/v1/auth/2fa/setup` - настройка 2FA

### Заведения
- `GET /api/v1/venues` - список заведений
- `POST /api/v1/venues` - создать заведение
- `PUT /api/v1/venues/{id}` - обновить
- `DELETE /api/v1/venues/{id}` - удалить

### Мероприятия
- `GET /api/v1/events` - список мероприятий
- `POST /api/v1/events` - создать мероприятие
- `GET /api/v1/events/{id}` - детали мероприятия
- `POST /api/v1/events/{id}/ticket-types` - добавить тип билета

### Платежи
- `POST /api/v1/payments` - создать платеж
- `GET /api/v1/payments/{id}` - статус платежа
- `POST /api/v1/deposits` - внести депозит

### Билеты
- `POST /api/v1/tickets/purchase` - купить билет
- `POST /api/v1/tickets/verify` - проверить билет
- `POST /api/v1/tickets/{id}/use` - использовать билет

### Баланс
- `GET /api/v1/balance` - текущий баланс
- `POST /api/v1/balance/topup` - пополнить
- `GET /api/v1/balance/transactions` - история

### Аналитика
- `GET /api/v1/analytics/dashboard` - дашборд
- `GET /api/v1/analytics/revenue` - доходы

Полная документация: http://localhost:8000/docs

## 🔄 Celery задачи

### Периодические задачи
- Проверка статуса платежей (каждую минуту)
- Списание месячной подписки (раз в день)
- Проверка низких балансов (каждый час)

### Фоновые задачи
- Отправка уведомлений
- Обработка комиссий
- Генерация QR кодов

## 🧪 Тестирование

```bash
# Backend тесты
docker-compose exec backend pytest

# Frontend тесты (TODO)
cd frontend-admin
npm run test
```

## 📈 Мониторинг

### Логи

```bash
# Все сервисы
make logs

# Только backend
make backend-logs

# Только Celery
make celery-logs
```

### Здоровье сервисов

- Backend health: http://localhost:8000/health
- PostgreSQL: `docker-compose exec postgres pg_isready`
- Redis: `docker-compose exec redis redis-cli ping`

## 🚀 Production деплой

### Подготовка

1. Измените `DEBUG=False` в `.env`
2. Укажите production домены в `CORS_ORIGINS`
3. Настройте SSL сертификаты для Nginx
4. Используйте безопасные пароли для БД
5. Настройте backup для PostgreSQL

### Запуск

```bash
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

## 📞 Интеграции

### СБП (QR Manager)
Интеграция с QR Manager для приема платежей через СБП.
Настройте API ключи в `backend/app/services/qr_manager_client.py`

### SMS (SmsAero)
Отправка SMS уведомлений через SmsAero.
Укажите `SMSAERO_EMAIL` и `SMSAERO_API_KEY` в `.env`

### Email (SendGrid / SMTP)
Отправка email через SendGrid или SMTP.
Настройте в `.env`

## 🤝 Участие в разработке

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Pull Request

## 📄 Лицензия

Proprietary

## 👨‍💻 Автор

HelpChaika Team

## 📝 TODO

- [ ] Добавить тесты для backend
- [ ] Добавить тесты для frontend
- [ ] Реализовать real-time интеграцию с QR Manager
- [ ] Добавить поддержку карточных платежей
- [ ] Реализовать мобильное приложение
- [ ] Добавить rate limiting
- [ ] Настроить CI/CD
- [ ] Добавить мониторинг (Prometheus + Grafana)
- [ ] Реализовать систему рефералов
- [ ] Добавить мультиязычность

## 🆘 Поддержка

Если у вас возникли проблемы:

1. Проверьте логи: `make logs`
2. Проверьте статус контейнеров: `docker-compose ps`
3. Перезапустите сервисы: `make restart`
4. Очистите и пересоберите: `make clean && make build && make up`

---

**Made with ❤️ by HelpChaika Team**


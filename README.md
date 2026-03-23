# Movie App

SPA-приложение для просмотра информации о фильмах с использованием React, TypeScript и API poiskkino.dev.

## Демо

- GitHub: https://github.com/osssinnna/movie-app
- Live demo: https://movie-app-black-iota.vercel.app/

## Функциональность

- просмотр списка фильмов
- бесконечный скролл с подгрузкой по 50 фильмов
- фильтрация по:
  - жанрам
  - рейтингу
  - году выпуска
- синхронизация фильтров с URL query params
- страница детальной информации о фильме
- добавление фильмов в избранное
- сохранение избранного после перезагрузки
- подтверждение добавления в избранное через модальное окно
- сравнение до двух фильмов

## Технологии

- React
- TypeScript
- Vite
- React Router
- VK UI
- localStorage
- CSS Modules

## Установка и запуск

1. Установить зависимости

```bash
npm install
```

2. Создать .env

   Создайте файл .env в корне проекта по примеру из env.default:

- VITE_API_TOKEN=your_api_token
- VITE_API_BASE_URL=https://api.poiskkino.dev

3. Запустить проект

```bash
   npm run dev
```

4. Сборка проекта

```bash
   npm run build
```

## Переменные окружения

Используются следующие переменные:

- VITE_API_TOKEN — токен доступа к API
- VITE_API_BASE_URL — базовый URL API

## Структура проекта

- src/
- api/
- app/
- components/
- constants/
- contexts/
- hooks/
- pages/
- styles/
- types/
- utils/

## Примечание

Для запуска приложения необходим валидный API-токен poiskkino.dev.

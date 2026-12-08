# 05-notehub

NoteHub — застосунок для зберігання, створення, видалення та пошуку нотатків.
Робота з колекцією нотатків відбувається через [NoteHub API](https://notehub-public.goit.study/api/docs).

## Стек технологій

- React 19 + TypeScript + Vite
- TanStack Query v5 — серверні дані, кешування та мутації
- Axios — HTTP-запити
- Formik + Yup — форма створення нотатки з валідацією
- React Paginate — пагінація колекції
- use-debounce — відкладений пошук
- CSS Modules + modern-normalize

## Запуск локально

1. Встановіть залежності:

   ```bash
   npm install
   ```

2. Створіть файл `.env` у корені проєкту та додайте персональний токен доступу
   (отримати можна на сторінці [документації API](https://notehub-public.goit.study/api/docs)):

   ```
   VITE_NOTEHUB_TOKEN=ваш_токен
   ```

3. Запустіть дев-сервер:

   ```bash
   npm run dev
   ```

## Додаткові команди

- `npm run build` — продакшн-збірка (tsc + vite build)
- `npm run lint` — перевірка ESLint
- `npm run format` — форматування Prettier

## Структура проєкту

```
src/
├── components/
│   ├── App/          # контейнер застосунку (стан, запити, пагінація, пошук, модалка)
│   ├── Modal/        # універсальна модалка (createPortal, Escape, бекдроп)
│   ├── NoteForm/     # форма створення нотатки (Formik + Yup)
│   ├── NoteList/     # колекція нотатків
│   ├── Pagination/   # пагінація (React Paginate)
│   └── SearchBox/    # поле пошуку
├── services/
│   └── noteService.ts  # fetchNotes, createNote, deleteNote
└── types/
    └── note.ts         # Note, NoteTag, NewNote
```

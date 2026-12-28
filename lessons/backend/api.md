# Build an API that others use

> **Goal:** Create an API with FastAPI that checks data and explains errors.
>
> **At work:** The app, the site and a partner company use the same API. If the date is wrong, it says "use YYYY-MM-DD", and nobody needs to call support.

**First:** APIs: how systems talk · Write better code

**FastAPI** is a Python tool for APIs, common in job ads. It checks what arrives and creates a documentation page by itself, at `/docs`.

## Do this

1. Create an API for a library: list, search, borrow, return.
2. Refuse wrong data with a clear message.
3. Write 6 tests, 3 of them for errors.

## Paste this

```
Guide me to build a small API with FastAPI and SQLite for a library.
I write the code. Ask me what each route should answer when the book does
not exist, is already borrowed or the date is wrong.
At the end, be another developer: use only my /docs page and tell me
what was confusing.
```

## Done when

Someone used your API reading only the `/docs` page.

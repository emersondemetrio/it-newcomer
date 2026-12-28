# PostgreSQL: the database of real companies

> **Goal:** Move your project to PostgreSQL and make a slow query fast.
>
> **At work:** The orders page takes 12 seconds. Someone reads the query plan, creates an index, and it opens in less than one.

**First:** Data and SQL · Build an API that others use

- **Index:** like the index of a book. It finds without reading everything.
- **Transaction:** all or nothing. The money leaves one account and enters the other, or nothing happens.
- **Migration:** a file that changes the tables, saved in Git.
- **Backup:** a copy that you have already tested.

## Do this

1. Run PostgreSQL with Docker and move your API to it.
2. Create 1 million made-up rows.
3. Find a slow query with `EXPLAIN ANALYZE`, create an index, measure again.
4. Make a backup, delete a table and restore it.

## Paste this

```
Teach me PostgreSQL using my library project. Help me create 1 million
made-up rows. Then give me 3 slow queries, one at a time.
I read the EXPLAIN ANALYZE and suggest an index. You ask why.
At the end, test my backup with me, on my own test database.
```

## Done when

You wrote down the time before and after, and the deleted table came back.

# Cache and queues

> **Goal:** Answer fast and leave the heavy work for later.
>
> **At work:** On Black Friday, 5,000 people buy at the same time. The site says "order received" immediately, and the emails go out little by little.

**First:** Build an API that others use

- **Cache:** keep a ready answer for some time. The price table does not change every second.
- **Queue:** a line of tasks. One program puts them in, another takes them out and does them.
- **Redis** does both, and appears in many job ads.

The hard part: what happens if the task runs twice?

## Do this

1. Choose a slow route of your API and put a 60-second cache on it.
2. Create a task that takes 10 seconds and put it in a queue.
3. Stop the worker in the middle of a task. See what was lost.

## Paste this

```
Teach me cache and queues with Redis and Python, with a pizza shop example.
Help me add both to my API, one step at a time.
Then create problems: old price in the cache, task done twice, worker that
died. I explain how to solve each one before you show it.
```

## Done when

The route answers immediately, and no task is lost when the worker stops.

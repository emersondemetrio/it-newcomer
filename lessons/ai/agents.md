# Agents: AI that uses tools

> **Goal:** Build an AI that decides which function to call to answer you.
>
> **At work:** A customer asks "where is my order?". The agent looks up the order, reads the status and answers. If it needs a refund, it calls a person.

**First:** Data and SQL · Answers in a fixed format

## Do this

1. Use your shop database from the SQL mission.
2. Paste the message below and give the agent 3 tools that only read data.
3. Print every tool it calls. Read the list and check if it made sense.

## Paste this

```
Help me build a small agent in Python with the Gemini API and
function calling. Tools: find_customer, list_orders, order_status.
They read my SQLite database and cannot change anything.
Limit it to 5 steps per question and print each tool call.
Explain the loop: the model asks for a tool, my code runs it,
the result goes back to the model. I write the code.
```

## Done when

It answers 5 questions about orders, and you can explain each tool call.

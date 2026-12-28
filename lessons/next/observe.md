# See what the agent did

> **Goal:** Open the record of an AI answer and find the step that went wrong.
>
> **At work:** The agent gave a customer the wrong price. The system shows no error. In the trace, someone sees that it read an old table in step 3.

**First:** Agents: AI that uses tools

A normal system fails with an error. An AI can fail with a beautiful answer. So you need to save each step. This is called **observability**.

- **Trace:** the whole story of one answer: question, tools called, results, tokens, time and cost.
- **Langfuse** is open source and shows the traces on a page. **LangSmith** and **Arize Phoenix** do similar work.

Four numbers to follow: how many answers were right, how long they took, how much they cost, how many went to a person.

*Checked in December 2026.*

## Do this

1. Connect your shop agent to Langfuse, using the free plan.
2. Ask 10 questions, 2 of them impossible.
3. Open the slowest trace and the most expensive one. Explain each.

## Paste this

```
Help me add tracing with Langfuse to my Python agent. Check the current
official docs first. One step at a time, I write the code.
Never send real customer data in the traces.
Then ask me to find: the slowest step, the most expensive step,
and a wrong answer that had no error message.
```

## Done when

You found a wrong answer and the exact step where it started.

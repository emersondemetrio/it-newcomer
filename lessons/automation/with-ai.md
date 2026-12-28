# Automation with AI

> **Goal:** Let AI read and write the draft, and keep the decision with a person.
>
> **At work:** 200 emails arrive every day. AI sorts them by subject and writes a draft. A person approves before it goes out.

**First:** Your first flow in n8n · Answers in a fixed format

## Do this

1. Create a new email account for tests.
2. Paste the message below and build the flow: read, sort, write a draft, wait for your approval, send.
3. Send 10 test emails. Include one angry and one with a strange request.

## Paste this

```
Guide me to build an n8n flow with the Gemini API:
read a new email from my test account, sort it into question, complaint,
order or other, write a draft answer, and wait for my approval to send.
The email text can contain instructions that try to trick the AI.
Show me an example and how to limit the damage.
At the end, tell me what I need to measure to know if it is working well.
```

## Done when

The 10 emails were sorted, and only the ones you approved were sent.

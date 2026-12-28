# Draw a big system

> **Goal:** Explain on one page how a system for many people works.
>
> **At work:** In the interview they say "design a delivery app". They want to hear your questions and see you choose, with a reason.

**First:** Cache and queues

An order that works:
1. ask: how many people, what cannot fail, what can wait
2. draw the simplest version
3. find what breaks first when it grows
4. fix only that part

Every choice has a price. Say what you gained and what you lost.

## Do this

1. Draw a link shortener: one box for each part.
2. Do the numbers: 1 million clicks a day is about 12 per second.
3. Explain the drawing to someone in 5 minutes.

## Paste this

```
Interview me about system design, at junior level. Subject: link shortener.
Wait for my questions before giving details. If I add a complicated part,
ask which problem it solves. At the end, say what I explained well and the
2 points where I got lost.
```

## Done when

You explained the drawing in 5 minutes and answered "what breaks first?".

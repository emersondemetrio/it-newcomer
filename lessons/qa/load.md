# How many people can it take?

> **Goal:** Discover when your own API starts to get slow.
>
> **At work:** The store will appear on TV on Sunday. On Thursday, someone simulates 2,000 visitors and discovers that it stops at 600. There is still time.

**First:** Build an API that others use

**k6** and **Locust** simulate many people at the same time.

Look at the slowest 5%, not only at the average. The average hides the people who gave up.

Test only what is yours. Doing this to another site is an attack.

## Do this

1. Run your API on your computer.
2. Simulate 10, 50 and 200 people for one minute each.
3. Write down the time and the errors in each round.
4. Improve one thing and repeat.

## Paste this

```
Help me write a load test with Locust for my own API, running on my computer.
Explain users, requests per second and percentile with a supermarket line.
I run it and paste the numbers. You ask what I conclude.
Then suggest one single change for me to test.
```

## Done when

You have a table before and after, and know what breaks first.

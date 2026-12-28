# A robot that tests your site

> **Goal:** Write a test that opens the browser, clicks and checks.
>
> **At work:** Before each release, someone used to click for 2 hours. Now 40 tests run in 3 minutes, and the person looks for the strange bugs.

**First:** Think like someone who breaks things · Code with AI

**Playwright** controls a real browser with code. It records your clicks and creates the first version of the test.

A good test looks for what a person sees, such as the "Buy" button, and not for the position on the screen.

## Do this

1. Install Playwright and record a test on your own site.
2. Read the code and take out what is not needed.
3. Write 3 tests: one that works, one with an error, one on the phone size.
4. Break the site and see the test fail.

## Paste this

```
Teach me Playwright with Python on my own site. Start by recording a test,
then help me read each line. I write the next 2.
Then create a change in my site that breaks the test without breaking
anything for the user, and ask me how to write a stronger test.
```

## Done when

You changed the colors and the tests passed. You removed the button and they failed.

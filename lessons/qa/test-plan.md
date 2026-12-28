# Think like someone who breaks things

> **Goal:** Write a test plan that finds problems before the customer.
>
> **At work:** The new coupon goes live tomorrow. QA tries it twice, with an empty cart, expired, with a space at the end. Finds 3 bugs in one hour.

**QA** (quality assurance) is a good door into IT: it asks for curiosity and attention, and teaches how the whole system works.

Where bugs hide: zero, empty, very big, twice, at the same time, the last day of the month, the back button, slow internet.

## Do this

1. Choose a real app and one function, such as "add to cart".
2. Write 15 tests as numbered steps with the expected result.
3. Run them all and mark: passed or failed.

## Paste this

```
Teach me to write test cases. I choose a function and write the tests.
After each group of 5, tell me one type of case I forgot, without
giving the test. At the end, order my tests by importance with me:
which 5 would you run if you had 10 minutes?
```

## Done when

Another person ran your 15 tests without asking you anything.

# The 10 most common web risks

> **Goal:** Know the OWASP Top 10 and see one risk happen.
>
> **At work:** A customer asks: "is your system checked against the OWASP Top 10?" The team opens the list and answers point by point.

**First:** What is allowed · Basic security

**OWASP** is a non-profit group. Its Top 10 is the list every web job mentions. The 2025 edition:

1. Broken access control: seeing what belongs to someone else
2. Wrong configuration: default password, open panel
3. Supply chain failures: a problem in code from other people
4. Cryptography failures
5. Injection: a field that becomes a command
6. Insecure design: the idea was already wrong
7. Authentication failures
8. Software or data changed without a check
9. Missing logs and alerts
10. Errors handled badly

You already met numbers 1, 4, 5 and 7 on this path.

**OWASP Juice Shop** is a fake store full of holes, made for practice. Run it only on your computer.

*Checked in December 2026.*

## Do this

1. Run the store with Docker: `docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop`
2. Open `http://localhost:3000` and find its score board. It is the first challenge.
3. Solve 3 one-star challenges. Write which of the 10 risks each one is.

## Paste this

```
I am running OWASP Juice Shop on my own computer to study.
I am a beginner. For each challenge I choose, ask what I already tried and give
one hint at a time, never the full answer. After I solve it, ask me which item
of the OWASP Top 10 it is and how the developer should have prevented it.
```

## Done when

You solved 3 challenges and wrote the fix for each.

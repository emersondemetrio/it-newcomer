# The comment that runs code

> **Goal:** Stop a text written by a user from becoming code on the page.
>
> **At work:** Someone writes a comment on a store page. Everyone who opens that page sends their session to a stranger, without clicking on anything.

**First:** JavaScript: make the page react · The 10 most common web risks

The name is **XSS**. The page takes what a person wrote and shows it as HTML. If the text has a script, the browser runs it, because it came from the site.

It is the same mistake as SQL injection: **data became a command**.

What protects:

- Show text as text. In JavaScript, use `textContent`, not `innerHTML`.
- React does this by itself, until someone uses `dangerouslySetInnerHTML`.
- **CSP:** a rule that tells the browser which scripts may run.
- Session cookies with `HttpOnly`, which scripts cannot read.

## Do this

1. Build a page with a comment box that uses `innerHTML`. Run it only on your computer.
2. Write a comment in bold with HTML tags. See the page obey.
3. Change it to `textContent` and try again.
4. Do the first XSS lab at PortSwigger Web Security Academy. It is free.

## Paste this

```
Teach me XSS on a small page that runs only on my computer. I write the code.
Start with a comment that shows bold text, and ask me why this is a problem.
Use only harmless tests, such as an alert. Then guide me through 3 protections:
textContent, CSP and HttpOnly cookies. For each one, ask what it does not cover.
```

## Done when

The same comment appears as plain text, and you solved the lab.

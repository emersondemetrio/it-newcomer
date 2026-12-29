# Cookies and sessions

> **Goal:** Explain how a site remembers you and how someone could use that.
>
> **At work:** A person is logged in to the store. In another tab, they open a strange page. That page sends an order to the store, and the store thinks it was the customer.

**First:** Login and permission · The digital signature

A site forgets you after each click. So it gives you a **cookie**, a small ticket that the browser shows every time. Whoever has the ticket is you.

- **Session:** the ticket is a number, and the data stays on the server.
- **Token (JWT):** the ticket carries the data, signed. Anyone can read it. Nobody can change it.

**CSRF** is the case above: the browser shows the ticket by itself, even when the request came from another site.

Three words on the cookie help a lot:

- `HttpOnly`: scripts cannot read it.
- `Secure`: it only travels through HTTPS.
- `SameSite`: it does not go along with requests that come from other sites.

And actions that change something use POST with a secret code from the page, the **CSRF token**.

## Do this

1. Open F12, tab Application, and look at the cookies of 3 sites. Which of the 3 words does each session cookie have?
2. Paste a token from your own API in a JWT decoder that runs on your computer. Read what is inside.
3. In your API, log out and try the old token. Did it still work?
4. Fix what you found.

## Paste this

```
Teach me cookies, sessions, JWT and CSRF using my own FastAPI project.
Ask questions before you explain. I write the code.
Help me write tests for my own API: old token after logout, changed token,
expired token, request without the CSRF code.
For each one, ask what the right answer from the server should be.
```

## Done when

The 4 tests pass, and the old token does not work after logout.

# Login and permission

> **Goal:** Let people log in and see only what is theirs.
>
> **At work:** Someone changes the number in the address from 101 to 102 and sees another customer's invoice. This mistake is common, and the login was working.

**First:** Build an API that others use · Basic security

- **Authentication:** who are you?
- **Authorization:** can you do this?
- **Hash:** the password becomes a code that does not go back. The system never saves the real password.
- **OAuth:** "sign in with Google".

In a real product, use a ready library or service. Build your own only to learn.

## Do this

1. Add login to your library API, with passwords saved as hash.
2. Create two users. Each one sees only their own loans.
3. Try to see the other user's loan by changing the number.

## Paste this

```
Teach me login in FastAPI for learning. Explain hash, session and token
with everyday examples. One step at a time, I write the code.
Then attack it with me: changed number, expired token, wrong password many
times. For each one, ask me where the check should be.
```

## Done when

Changing the number in the address returns "not allowed".

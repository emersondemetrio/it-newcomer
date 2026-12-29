# Passwords and passkeys

> **Goal:** Store passwords the right way and stop someone from guessing them.
>
> **At work:** A small store leaks its database. The passwords were saved with a slow hash and salt, so the attackers have a list that is very hard to use.

**First:** Encode, hash, encrypt · Login and permission

**On your side**

- Long is better than complicated. NIST asks for at least 15 characters when the password is the only protection.
- Change it when there is a reason, such as a leak. Changing every 90 days creates worse passwords.
- **Passkey:** your phone or computer keeps a private key, and the site gets the public one. There is no password to steal, and it does not work on a fake site.

**On the system's side**

- Save the **hash**, never the password.
- Use a slow hash made for passwords, such as **Argon2** or **bcrypt**. SHA-256 is too fast for this.
- **Salt:** a random piece added to each password, so equal passwords have different hashes.
- **Rate limiting:** after some wrong tries, make it wait.

*Checked in December 2026.*

## Do this

1. Turn on a passkey in one account.
2. In your library API, check how the password is saved. Change it to Argon2 if it is not a slow hash.
3. Make the login wait after 5 wrong tries.
4. Write a test that tries 20 wrong passwords on your own API.

## Paste this

```
Review with me how my own FastAPI project stores passwords and handles login.
I paste my code. Ask me about hash, salt, wrong tries and error messages.
One question at a time, and I fix it. Then explain why "user not found" and
"wrong password" should be the same message.
```

## Done when

Try number 6 has to wait, and two users with the same password have different hashes.

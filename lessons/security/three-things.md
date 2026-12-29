# Encode, hash, encrypt

> **Goal:** Tell apart three things that look the same.
>
> **At work:** A developer writes "the passwords are encrypted in base64". Base64 is not a lock. Anyone turns it back in one second.

- **Encode:** change the format. Anyone can undo it. Example: base64.
- **Hash:** turn any text into a fixed code. There is no way back. The same text always gives the same code. Example: SHA-256.
- **Encrypt:** lock with a key. Whoever has the key opens it. Example: AES.

What each one is for:

- Encode to **send** data in a format the system accepts.
- Hash to **check** if something changed.
- Encrypt to **hide** it.

## Do this

1. In Python, use `base64` to encode your name and decode it.
2. Use `hashlib.sha256` on a sentence. Change one letter and compare the two codes.
3. Make the hash of a file. Change one byte and make it again.

## Paste this

```
Teach me encoding, hash and encryption in Python, with base64 and hashlib.
I write the code. After each step, ask me to predict the result first.
Then give me 8 cases from real systems, one at a time, and I say which
of the three to use: check a download, send an image in JSON,
protect a backup, and others.
```

## Done when

You got 7 of the 8 cases, and can explain why one letter changes the whole hash.

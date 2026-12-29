# One key

> **Goal:** Lock and unlock a file with the same key.
>
> **At work:** A laptop is stolen from a car. The disk was encrypted, so the company lost a laptop and no data.

**First:** Encode, hash, encrypt

In **symmetric** encryption, the same key locks and unlocks. It is fast. Your phone's disk uses it. The most common algorithm is **AES**.

The algorithm is public. What you hide is the key.

The hard part is the key itself:

- Where do you keep it?
- How do you give it to the other person?
- What happens if you lose it? The data is gone.

Use a known library and its ready recipe. Do not invent your own algorithm, even if it looks clever.

## Do this

1. Install the Python package `cryptography` and use **Fernet**, its ready recipe with AES.
2. Encrypt a text file, delete the original copy and open it again with the key.
3. Try to open it with another key. Then change one letter of the locked file and try.
4. Check if your computer's disk is encrypted: BitLocker on Windows, FileVault on Mac.

## Paste this

```
Teach me symmetric encryption with Python and Fernet from the cryptography
package. I write the code. Use only made-up files.
Ask me at each step: where is the key now, and who can read it?
At the end, show me 3 bad ways to store a key and ask what is wrong with each.
```

## Done when

The file opened with the right key, and refused the wrong key and the changed file.

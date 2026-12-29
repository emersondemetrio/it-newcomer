# The digital signature

> **Goal:** Prove who wrote something and that nobody changed it.
>
> **At work:** The phone refuses an update because the signature does not match. Someone had changed the file on the way.

**First:** Two keys

The same pair of keys, in the other direction:

- You **sign** with the private key.
- Everyone **checks** with your public key.

If one letter changes, the check fails. A signature does not hide the text. It proves the author and the content.

You use it every day: app updates, **Pix** messages between banks, contracts signed on **gov.br**, commits with the "Verified" mark on GitHub.

## Do this

1. Sign a text file with Python or with `ssh-keygen -Y sign`.
2. Check the signature. Change one comma and check again.
3. Turn on commit signing with your SSH key on GitHub. Make a commit with the "Verified" mark.

## Paste this

```
Teach me digital signatures. I write the code in Python with Ed25519, from the
cryptography package. Then ask me about 6 situations, one at a time:
does a signature solve it, does encryption solve it, or do I need both?
Include one case where someone stole the private key.
```

## Done when

GitHub shows "Verified" on your commit, and the changed file failed the check.

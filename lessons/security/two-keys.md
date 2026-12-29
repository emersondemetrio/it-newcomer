# Two keys

> **Goal:** Send a secret to someone you have never met.
>
> **At work:** A new developer needs access to the server. They send a public key by chat, with no secret in it. Nobody ever typed a password.

**First:** One key

With one key, you need a safe way to deliver it. **Asymmetric** encryption solves that with a pair:

- **Public key:** you give it to everyone. It works like an open padlock.
- **Private key:** it stays with you. It opens the padlock.

Whoever has your public key can lock a message. Only you open it.

It is slow. So systems use the two keys to agree on one key, and then use that one key for the rest. WhatsApp and your bank's site do this.

The names you will see: **RSA** and **elliptic curves** (Ed25519, X25519).

## Do this

1. Create a pair with `ssh-keygen -t ed25519`. Look at the two files. Which one can you publish?
2. Add the public one to your GitHub and clone a project through SSH.
3. With Python, lock a message with a public key and open it with the private one.

## Paste this

```
Teach me public and private keys. Start with padlocks and boxes, no math.
Ask me who can open what in 5 situations.
Then guide me to create an SSH key and to lock a small message in Python
with the cryptography package. I write the code.
At the end, explain why systems mix the two kinds of encryption.
```

## Done when

You cloned a project with your SSH key, and your private key was never sent to anyone.

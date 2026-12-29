# Cryptography is changing

> **Goal:** Know what is happening to cryptography now and what a company should do.
>
> **At work:** A bank keeps contracts for 20 years. Someone can copy the locked data today and open it when a new attack exists. The bank starts changing its algorithms now.

**First:** The padlock in the browser

**Quantum computers.** A big enough one would break RSA and elliptic curves. It does not exist yet. The new algorithms that resist it are called **post-quantum**. The US standards body, NIST, published the first ones in 2024, such as **ML-KEM**. Many browsers already use it.

**AI.** In December 2026, the US government, OpenAI and Anthropic confirmed that AI found mathematical weaknesses in part of the cryptography in use. They did not say which algorithms. Until December 21, nobody had published a practical break. NIST asked organizations to move to post-quantum faster.

**What stays:** AES-256 and the SHA-2 hashes are still recommended.

**What to do:** list where you use cryptography, keep libraries updated, and build systems where changing the algorithm is easy.

This subject moves fast. Search before you repeat any of it.

*Checked in December 2026.*

## Do this

1. Search for news from NIST about post-quantum. Write what changed since this page.
2. List every place where your projects use cryptography: HTTPS, SSH, passwords, tokens, signatures.
3. For each one, write which algorithm it uses and who updates it.

## Paste this

```
Search the web for the current state of the move to post-quantum
cryptography and of the weaknesses that AI found in December 2026.
Use NIST, the makers' own pages and serious news. Separate three lists:
confirmed, not known, rumor. Give the link and the date for each item.
Then ask me 5 questions about what a small company should do first.
```

## Done when

You have the list of your projects, and one paragraph with what is confirmed today, with sources.

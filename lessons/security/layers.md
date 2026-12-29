# Protection in layers

> **Goal:** Protect something so that one mistake is not enough to lose it.
>
> **At work:** Someone clicks on a fake email. The computer blocks the file, the account has few permissions, and the alert rings. One click, and nothing was lost.

Every protection fails some day. So you put several, one behind the other. This is **defense in depth**.

Layers do 3 different jobs:

- **Prevent:** a lock, MFA, a **firewall**, which blocks connections.
- **Detect:** a camera, logs, alerts.
- **Recover:** a backup, a plan, a spare server.

**Zero trust** means that being inside the office network is not a reason to trust. Each access is checked.

People are a layer too. A person who can say "I clicked, help" without fear is worth a lot.

## Do this

1. Take the risk with the highest score in your table.
2. Write one protection of each kind: prevent, detect, recover.
3. Take one away. Ask what happens if the others fail too.

## Paste this

```
Let us play layers. You are an attacker described only in general terms,
and I protect a small online store. In each round, you say which layer failed
and what you reached. I answer with a protection and say if it prevents,
detects or recovers. Play 6 rounds, with no technical attack instructions.
At the end, tell me which kind I forgot most.
```

## Done when

You have a drawing with at least 2 protections of each kind.

# Keys that leak

> **Goal:** Keep passwords and keys out of the code, and react when one gets out.
>
> **At work:** A developer publishes a cloud key by mistake on Friday night. Robots read GitHub all the time. On Monday the bill is very high.

**First:** Git and GitHub · Who are you, and what can you do?

A **secret** is any key that opens something: password, token, API key.

Where they leak: in the code, in the Git history, in a screenshot, in a log, in an AI chat.

**The order, when one gets out**

1. **Cancel** the key. Do this first.
2. Create a new one.
3. Look in the records for who used it.
4. Clean the history.

Deleting the file does not solve it. Git remembers, and a copy may exist already.

In companies, secrets live in a **vault**, a program that hands each system only its own key and changes it from time to time.

## Do this

1. Run **gitleaks** on your projects. It searches the history too.
2. Move every key to environment variables. Put `.env` in the `.gitignore`.
3. Do a drill: put a fake key in a test project, find it with gitleaks and follow the 4 steps.
4. See if GitHub's secret protection is on in your repositories.

## Paste this

```
Run a drill with me: a key from my test project leaked on GitHub.
You tell the story in pieces and I decide what to do, in order.
Include one trap: someone asks me to delete the file and forget it.
At the end, help me write a half-page guide for my team.
Never ask me to paste a real key.
```

## Done when

gitleaks finds nothing in your projects, and the half-page guide is ready.

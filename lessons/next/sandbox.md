# A closed room for the agent

> **Goal:** Let an agent run commands where it cannot break anything important.
>
> **At work:** An agent ran a cleaning command in the wrong place. In a sandbox, the team throws the copy away and starts again in one minute.

**First:** Linux and logs · Claude Code, Codex, Copilot: AI that codes

A **sandbox** is an isolated copy: its own files, its own network, no real passwords. Coding agents are moving there, away from the systems that customers use.

Three layers of protection:
- **Isolation:** run it inside a container, with **Docker** for example.
- **Permission:** it reads everything it needs, and asks before deleting, sending or paying.
- **Secrets:** test keys only, with a low spending limit.

A useful question: if it does the worst thing possible, what do I lose?

*Checked in December 2026.*

## Do this

1. Install Docker and run your project inside a container.
2. Delete a file in the container. Check that the original is safe.
3. Make a list: what your agent can do alone, what needs your yes, what is forbidden.

## Paste this

```
Teach me Docker for one goal: running a coding agent safely on my project.
Explain image, container and volume with an everyday example.
Help me write a simple Dockerfile, one step at a time.
Then test me: describe 5 commands an agent wants to run, and I say
allow, ask or forbid, and why.
```

## Done when

You deleted the container, created another one and lost nothing.

# Run several agents at once

> **Goal:** Keep 3 coding agents working in parallel without losing track.
>
> **At work:** A developer starts the morning with 3 tasks: one agent fixes a bug, another writes tests, another updates the docs. The developer goes from one to the other, answering and reviewing.

**First:** Claude Code, Codex, Copilot: AI that codes · Git and GitHub

With one agent, you wait. With several, you manage. The new problem is knowing which one finished, which one is stuck and which one needs you.

- **herdr** is an open source program for this. It keeps the terminals running in the background after you close the window, and marks each agent as working, blocked or done. It works with Claude Code, Codex and others.
- **tmux** is the older tool that inspired it. It splits one terminal into many.
- **git worktree** gives each agent its own folder of the same project. They do not write over each other.

Start with 2. Each agent creates work for you to review.

*Checked in December 2026.*

## Do this

1. Read the install page at herdr.dev and install it on your computer.
2. Open 2 terminals in it, close the window and open it again. They are still there.
3. Create 2 worktrees of your project.
4. Give one small task to an agent in each one. Review both before joining them.

## Paste this

```
Teach me git worktree with a small example: what it is, how to create two,
how to join the work and how to delete them. One command at a time.
Then give me 2 small tasks for my project that do not touch the same files,
so two agents can work at the same time.
```

## Done when

Two agents finished two tasks, and you reviewed and merged both.

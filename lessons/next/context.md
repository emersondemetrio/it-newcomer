# Teach the agent your project

> **Goal:** Write the files that make an agent work your way.
>
> **At work:** Every new agent session made the same mistakes. The team wrote one page with the rules, and the mistakes stopped being repeated.

**First:** Claude Code, Codex, Copilot: AI that codes

An agent starts each session knowing nothing about you. This work is called **context engineering**: giving it what it needs, and only that.

- **AGENTS.md** is a file in the project with the rules that are always true: how to run, how to test, what never to touch. Many tools read it. Claude Code uses one called CLAUDE.md.
- **Skills** are folders with a `SKILL.md` file: instructions for one type of task, opened only when needed. The same skill works in several tools.

A skill from the internet can contain bad instructions. Read it before you install it, like you would read a contract.

*Checked in December 2026.*

## Do this

1. Write an AGENTS.md of up to 20 lines for your project.
2. Ask an agent for the same task with and without the file. Compare.
3. Create one skill for something you repeat, such as writing a README.

## Paste this

```
Interview me to write the AGENTS.md of my project. One question at a time:
what it does, how to run, how to test, my style, what is forbidden.
Then write a version of up to 20 lines. Cut every line that an agent
could discover by reading the code.
```

## Done when

The agent followed a rule that it broke before.

# Review code that AI wrote

> **Goal:** Find what is wrong in a change you did not write.
>
> **At work:** Agents open more changes than people can read. The person who reviews well decides how fast the team delivers.

**First:** Write better code · Code with AI

Writing became cheap. Checking became the bottleneck, and many 2027 predictions say the same.

Read a change in this order:
- **Does it do what was asked?** And only that?
- **Tests:** do they check the right thing, or do they pass with anything?
- **Data:** can it delete, leak or charge twice?
- **Invented things:** does this library, function or address exist?
- **Simplicity:** can you explain it in one sentence?

If you cannot explain it, do not approve it.

*Checked in December 2026.*

## Do this

1. Paste the message below.
2. Review the 5 changes and write a comment on each problem.
3. For each one, decide: approve, ask for changes or refuse.

## Paste this

```
Create 5 small Python code changes, as if an AI agent had written them.
Show each one as a diff, with a description that sounds confident.
Hide one problem in 4 of them: a useless test, a library that does not
exist, a value charged twice, something nobody asked for. One is good.
Send one at a time. I review. Then tell me what I missed.
```

## Done when

You found at least 3 of the 4 problems and approved the good one.

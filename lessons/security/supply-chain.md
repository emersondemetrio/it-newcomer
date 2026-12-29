# Code from other people

> **Goal:** Know what is inside your project and which part is dangerous.
>
> **At work:** A small package used by thousands of companies gets a bad version on a Tuesday. The teams that knew what they used took 10 minutes to check. The others took a week.

**First:** Git and GitHub · Tests and deploy by themselves

You install one package, and it brings 40. Each one was written by someone you do not know.

What goes wrong:

- A known hole in an old version. Known holes have a number, the **CVE**.
- The author's account is stolen, and a bad version goes out.
- A fake package with almost the same name.
- The AI suggests a package that does not exist, and someone creates it.

What protects: a **lock file** with exact versions, automatic warnings, few packages, and waiting some days before you install a version that just came out.

## Do this

1. Run `pip-audit` on a Python project and `npm audit` on a JavaScript one.
2. Turn on **Dependabot** on GitHub. Read one alert to the end.
3. List every package of one project, including the ones that came along. How many are there?
4. Remove one that you do not need.

## Paste this

```
I ran pip-audit and npm audit on my own projects. Help me read the result.
For each problem, ask me: does my code use that part, does it receive data
from strangers, is there a fixed version? Then I decide the order.
Give me a checklist of 6 questions to answer before I install a new package.
```

## Done when

The audit shows nothing serious, and you have the 6-question checklist.

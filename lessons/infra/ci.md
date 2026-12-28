# Tests and deploy by themselves

> **Goal:** Publish by pushing to GitHub, with tests before.
>
> **At work:** A team publishes 10 times a day without fear. Each change goes through the tests, and if one fails, it does not go out.

**First:** Git and GitHub · Write better code

**CI/CD** means: at each push, a robot runs the tests, and if everything passes, it publishes. **GitHub Actions** does this, with a free quota for public projects.

## Do this

1. Create an action that runs your tests on every push.
2. Break a test and see the red X on the pull request.
3. Make it publish your page when the tests pass.

## Paste this

```
Help me create a GitHub Actions file for my project. Explain each line
before we go to the next one: when it runs, where it runs, which steps.
Then ask me where a password should be saved and why never in this file.
```

## Done when

A change with an error was blocked, and a good one was published by itself.

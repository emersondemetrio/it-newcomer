# Measure the quality

> **Goal:** Know with a number if your AI got better or worse. This test is called an eval.
>
> **At work:** Someone changes the prompt to fix one answer and breaks ten others. The team runs the test questions before every change and sees it.

**First:** RAG: answers from your documents

## Do this

1. Write 20 questions about your PDF, with the right answer and page.
2. Paste the message below and write a script that runs the 20.
3. Change one thing: the prompt or the size of the pieces. Run it again and compare.

## Paste this

```
Help me write an eval for my PDF chat. I have a CSV file with
question, right answer and page.
The script asks each question, saves the answer, and gives points
for the right page and the right content. I check 5 by hand,
to see if the score is fair. I write the code, you review it.
```

## Done when

You have two scores, before and after, and know which version is better.

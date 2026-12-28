# Call a model from your code

> **Goal:** Send text to an AI from a Python program and use the answer.
>
> **At work:** A store gets 300 reviews a week. A script sends each one to a model and saves a one-line summary next to it.

**First:** Computer and Python basics

## Do this

1. Create a free Gemini API key in Google AI Studio. Leave billing off.
2. Save the key in the `GEMINI_API_KEY` environment variable. Keep it out of the code and out of GitHub.
3. Paste the message below and write a script that summarizes 10 texts.

On the free plan, Google may use what you send. Use made-up texts.

## Paste this

```
Teach me to call the Gemini API from Python with the google-genai
library. I am a beginner. Check the current official quickstart first,
because model names change.
Start with one request. Then help me read 10 texts from a file and save
a one-line summary of each. I write the code, you review it.
Show me what happens when the key is wrong and when the limit is reached.
```

## Done when

The script reads 10 texts and saves 10 summaries.

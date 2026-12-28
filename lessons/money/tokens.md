# Tokens

> **Goal:** Know what a token is and why it costs money.
>
> **At work:** The bill for an AI feature doubled. Someone found that every question was sending the whole 80-page manual again.

AI reads and writes in **tokens**: small pieces of text. In English, 100 tokens are about 75 words. Portuguese usually uses more tokens for the same text.

- **Input tokens:** what you send. Your question, the files and the whole conversation so far.
- **Output tokens:** what it writes. They usually cost more than input.
- **Reasoning tokens:** what some models "think" before the answer. You do not see them, but you pay for them.
- **Cached tokens:** repeated text, charged at a lower price.
- **Context window:** how many tokens fit in one request. Past the limit, the AI loses the beginning.

This is why a very long chat gets slow and confused. Start a new one when the subject changes.

## Do this

1. Search for "OpenAI tokenizer" and open the official page.
2. Paste a text in English and the same text in Portuguese. Compare the totals.
3. Paste your CV and write down how many tokens it has.

## Done when

You can explain to a friend why a long chat costs more than a short one.

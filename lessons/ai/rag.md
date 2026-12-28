# RAG: answers from your documents

> **Goal:** Build a chat that answers using a PDF, and shows where it found the answer. RAG means retrieval-augmented generation: search first, then answer.
>
> **At work:** HR gets the same vacation question 30 times a month. The rules go into an internal chat, and it answers with the page number.

**First:** Answers in a fixed format

## Do this

1. Choose a public PDF of 10 to 30 pages, such as a product manual.
2. Paste the message below and build it in 4 parts: read, split, search, answer.
3. Ask 5 questions that are in the PDF and 2 that are not.

## Paste this

```
Help me build a small RAG in Python, step by step:
1. read a PDF, 2. split the text into pieces and keep the page number,
3. find the 3 pieces closest to my question,
4. send only those pieces to the Gemini API and ask for an answer with the page.
If the answer is not in the pieces, it must say "I did not find it".
Explain embeddings with an everyday example. I write the code.
```

## Done when

It answers the 5 with the right page, and says "I did not find it" for the other 2.

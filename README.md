# IT Newcomer

A step-by-step path into IT, or back into it. One short lesson at a time, readable on a phone.

Every lesson has one idea, one thing to do, and one takeaway. The next lesson opens when the current one is done.

## Run it locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. There is no build step.

## Add a lesson

1. Create a Markdown file in the module's folder under `lessons/`.
2. Add its file name, without `.md`, to `curriculum.json`.

The first `##` heading in a lesson is shown as the highlighted task. Set a module's `lang` to `pt-BR` or `en` to choose the language of the buttons.

Add new lessons at the end of a module: progress is saved by position, in the reader's browser.

## Curriculum

| Module | Language | Status |
| --- | --- | --- |
| 0. Before you start | Portuguese | Ready |
| 1. What AI actually is | English | Planned |
| 2. What changed in 5 years | English | Planned |
| 3. Your computer, again | English | Planned |
| 4. How software works | English | Planned |
| 5. Thinking in steps | English | Planned |
| 6. Build something | English | Planned |
| 7. Pick a path | English | Planned |

## Publish

In the repository settings, open **Pages**, choose **Deploy from a branch**, then `main` and `/ (root)`.

## Credits

[marked](https://github.com/markedjs/marked) (MIT) and [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (OFL).

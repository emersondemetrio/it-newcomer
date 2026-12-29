# Back to IT

**Open the site: https://emerson.run/it-newcomer/**

A path back into IT, for people who studied it once and stopped. 196 days, 28 weeks, 7 months, one path.

| Month | What |
| --- | --- |
| 1 | Terminal, Python basics |
| 2 | Files, Git, spreadsheets, SQL, charts |
| 3 | APIs, Linux, support, automation, first applications |
| 4 | Tests, back-end, front-end, cloud |
| 5 | AI models, agents, one complete system |
| 6 | Security: concepts, cryptography, attacks, defense |
| 7 | 2027 topics, a real user, work abroad |

Every day has a task and an optional challenge 🚀. Every 7 days there is a test. The next day comes when the reader ticks the current one, so nobody is ever late.

Each mission has a goal, an example from work, a task and a message to paste into an AI assistant. The programming lessons open inside the site, in short screens. They come from the [Python course](https://emerson.run/python-course/) ([source](https://github.com/emersondemetrio/python-course)).

## Run it locally

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. There is no build step.

After a change in `assets/app.js` or `assets/style.css`, raise the `?v=` number in `index.html`, so browsers load the new file.

## Update the lessons

The files in `course/` are a copy. Edit the lessons in the Python course, then run:

```sh
python3 tools/sync_course.py ../python-course
```

## Add a mission

1. Create `name.md` (English) and `name.pt.md` (Portuguese) in the step's folder under `lessons/`.
2. Add it to `curriculum.json`, with a title in both languages. Use `course` to list the course modules it opens, such as `["05"]`.
3. Put it on a day in `plan.json`, in the `do` list, with a challenge (`rocket`) in both languages.

`plan.json` holds the months, weeks, days, tests and end-of-week messages. The site numbers the days by their order. Some texts mention day numbers (6, 20 and 192): check them if you move days.

The first `##` heading is shown as the highlighted task. A `##` section with a code block gets a copy button.

The reader marks each day as done with a checkbox, on the home page or inside the day. Progress is saved in the reader's browser by folder and file name, so renaming a file resets it for that mission.

## Add a video

Add a line to `videos` in `videos.json`: the task (`item`), the YouTube `id`, `lang`, `minutes`, the `channel` handle and the title. One video per task and language. `ptSubs` means it has Portuguese subtitles. A new channel also needs a line in `channels`.

## Keep it current

The AI tools, Money and 2027 topics, and four Security pages (what is allowed, cryptography is changing, a leak, jobs), name products and plans. They were checked in December 2026. Review them every few months.

## Credits

[marked](https://github.com/markedjs/marked) (MIT) and [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (OFL).

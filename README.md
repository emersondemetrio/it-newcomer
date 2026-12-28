# IT Newcomer

**Open the site: https://emerson.run/it-newcomer/**

A path back into IT, for people who studied it once and stopped.

| Step | Goal |
| --- | --- |
| 0. Before you start | Four short reads |
| 1. Come back | Python, Git and SQL basics |
| 2. Get in | APIs, Linux, security, a support lab and job applications |
| 3. Become a dev | Better code, a complete system, the web and a real user |
| 4. Go global | Spoken English and international jobs |
| Explore: AI | Prompts, code with AI, model API, RAG, agents, evals |
| Explore: Data | Spreadsheets, cleaning, SQL, pandas, charts, dashboard |
| Explore: Automation | n8n, webhooks, failures, AI in a flow, final project |
| Explore: AI tools | Chats, coding agents, app builders, design, media, local models, MCP |
| Explore: Money in tech | Tokens, plans, AI cost, payments, Stripe, subscriptions, hosting, pay |
| Explore: Front-end | CSS, JavaScript, TypeScript, React, accessibility, creative code |
| Explore: Back-end | FastAPI, login, PostgreSQL, queues, real time, system design |
| Explore: Infrastructure | Networks, CI/CD, cloud, monitoring, incidents |
| Explore: QA and testing | Test plans, bug reports, Playwright, load tests |
| Explore: Life at work | Scrum, asking for help, writing, interviews, freelance, open source |
| Explore: 2027 | Agent fleets, context, specs, sandboxes, security, voice, home lab, radar |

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

Set `"extra": true` in a module to show it under Explore, outside the main path.

The first `##` heading is shown as the highlighted task. A `##` section with a code block gets a copy button.

The reader marks each mission as done with a checkbox, on the map or inside the mission. Progress is saved in the reader's browser by folder and file name, so renaming a file resets it for that mission.

## Keep it current

The AI tools, Money and 2027 tracks name products and plans. They were checked in December 2026. Review them every few months.

## Credits

[marked](https://github.com/markedjs/marked) (MIT) and [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) (OFL).

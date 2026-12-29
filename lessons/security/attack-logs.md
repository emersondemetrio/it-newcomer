# Find the attack in the logs

> **Goal:** Read thousands of lines and find the ones that matter.
>
> **At work:** At 3 a.m., one account logs in from another country after 200 wrong passwords. The analyst sees the alert, blocks the account and opens the case.

**First:** Linux and logs · The map of attacks

This is the daily work of a **SOC**, the team that watches the systems.

What looks strange:

- Many errors and then one success.
- A login at an hour or place that is not normal for that person.
- One address asking for pages in order: `/user/1`, `/user/2`, `/user/3`.
- A lot of data going out.

To see the strange, you need to know the normal. Most alerts are nothing. The skill is deciding fast and writing down why.

A **SIEM** is the program that joins the logs of every system. Wazuh is a free one. Splunk is common in companies.

## Do this

1. Paste the message below and create the log file.
2. Find the attack with `grep`, `sort` and `uniq -c`, or with pandas.
3. Write the report: when it started, which account, what they reached, what you would do now.
4. Write one alert rule that would have warned you, with few false alarms.

## Paste this

```
Create a script in Python that makes a web server log with 3,000 made-up lines
of a normal day and one attack hidden in it. Use only reserved example IPs.
Do not tell me what the attack is. After I run it, ask what I found and which
command I used. Give hints only if I ask. Then act as my boss:
ask 4 hard questions about my report.
```

## Done when

Your report has the time, the account and the proof, and your rule caught the attack.

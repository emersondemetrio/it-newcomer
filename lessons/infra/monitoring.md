# Know before the customer

> **Goal:** Receive an alert when your site goes down.
>
> **At work:** The site goes down at 3 am. The alert wakes up the person on duty, and at 3:20 it is back. The customers were sleeping and saw nothing.

**First:** Your API in the cloud

Three things to watch:
- **Is it up?** A robot opens the page every few minutes.
- **Is it slow?** How long most people wait.
- **Is it failing?** How many errors for every 100 requests.

**UptimeRobot** and **Uptime Kuma** check if it is up. **Grafana** draws the charts. **Sentry** collects the errors in the code.

## Do this

1. Create a check for your site, with an alert on your phone.
2. Take the site down on purpose. Count how long the alert took.
3. Add Sentry and cause an error. Read what it shows.

## Paste this

```
Help me choose what to monitor in my small API. Suggest at most 4 alerts.
For each one, ask: who receives it, what does the person do, can it wait
until tomorrow. If nobody does anything with it, cut the alert.
```

## Done when

The alert arrived in less than 10 minutes, and you know what to do when it rings.

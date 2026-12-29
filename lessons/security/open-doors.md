# Open doors

> **Goal:** Find out what your computer shows to the network.
>
> **At work:** The company discovers a test database open to the internet for two years. Nobody remembered it. A scan of its own addresses found it in 5 minutes.

**First:** How the internet finds a site · What is allowed

A computer has 65,535 numbered doors, the **ports**. Each program that waits for connections opens one: 443 for HTTPS, 22 for SSH, 5432 for PostgreSQL.

- `127.0.0.1` means only this computer can enter.
- `0.0.0.0` means the whole network can.

A **firewall** decides which doors answer. A **VPN** creates a private corridor to the ones that should not be public.

**nmap** lists the open doors of a machine. Use it on your own computer, or on `scanme.nmap.org`, which its makers left open for practice.

## Do this

1. Run `nmap localhost`. For each door, find the program.
2. Close one that you do not need.
3. Start a server on `0.0.0.0` and open it from your phone. Change it to `127.0.0.1` and try again.
4. Open your router's page: new password, updated system, and "UPnP" off if you do not use it.

## Paste this

```
I ran nmap on my own computer. Help me understand the result.
For each open port, ask me what I think it is before you explain.
Then help me decide: does it need to be open, to whom, and how do I close it
on my system? Do not suggest scanning machines that are not mine.
```

## Done when

You can say what each open door is for, and closed at least one.

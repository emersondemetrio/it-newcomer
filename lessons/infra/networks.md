# How the internet finds a site

> **Goal:** Discover in which part of the path a connection fails.
>
> **At work:** "The site is down", says the customer. It opens for everyone else. Support asks for 2 tests and discovers that the problem is the company's network.

**First:** Linux and logs

- **IP:** the address of a computer.
- **DNS:** turns `emerson.run` into an IP, like a contact list.
- **Port:** the door inside the computer. 443 is the door for secure sites.
- **HTTPS:** the envelope is closed. Nobody in the middle reads it.
- **Firewall:** decides who enters and who leaves.

## Do this

1. Use `ping`, `nslookup` and `curl -v` with 3 sites.
2. Draw the path from your phone to one of them.
3. Paste the message below and solve the 5 cases.

## Paste this

```
Give me 5 cases of a site that does not open, one at a time: DNS, certificate,
closed port, no internet, server with an error. Show the result of ping,
nslookup and curl. I say where it broke and what I would do.
Give hints, not answers.
```

## Done when

You solved the 5 and can explain what happens when someone types an address.

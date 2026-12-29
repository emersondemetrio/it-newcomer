# The padlock in the browser

> **Goal:** Explain what happens before a page with HTTPS opens.
>
> **At work:** At 9 a.m. the store shows "your connection is not private". The certificate expired during the night. Nobody was attacked, and nobody can buy.

**First:** Two keys · The digital signature

Before the page opens, the browser and the site do this in a fraction of a second:

1. The site shows its **certificate**: "I am this domain", signed by a company the browser trusts.
2. The browser checks the signature, the domain and the date.
3. The two use pairs of keys to agree on one key.
4. Everything else is locked with that key.

This is **TLS**. HTTPS is HTTP inside TLS.

The padlock says that the conversation is private and that you are on that domain. **A fake site also has a padlock.** Read the address.

## Do this

1. Open the certificate of 3 sites in the browser. Write who signed it and when it expires.
2. Run `curl -v` on one of them and find the TLS lines.
3. Open expired.badssl.com, a site made for this test. Read the warning.
4. Run your own site through SSL Labs.

## Paste this

```
Explain TLS to me as a conversation between a browser and a site, with
certificate, signature and keys. Stop at each step and ask what would go
wrong without it. Then give me 5 support cases with certificates: expired,
wrong domain, wrong clock on the computer, and 2 others. I find the cause.
```

## Done when

You solved 4 of the 5 cases, and can explain why a fake site has a padlock.

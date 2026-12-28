# A lab at home

> **Goal:** Turn an old computer or a Raspberry Pi into your own server.
>
> **At work:** In the interview they ask about Linux and networks. You tell them about the server at home: what you installed, what broke, how you fixed it.

**First:** Linux and logs

A **home lab** is a computer at home for learning. An old notebook is enough. A **Raspberry Pi** is a computer the size of a card, which uses little energy.

What people run on it:
- **Home Assistant:** controls lights, sensors and plugs from many brands.
- **Immich:** your photos, with search, without paying a monthly fee.
- **Pi-hole:** blocks ads on the whole home network.
- a small AI, with Ollama
- their own projects

Keep it inside your home network. Opening it to the internet needs security that you will learn later. And keep a copy of your photos in another place.

*Checked in December 2026.*

## Do this

1. Get an old computer and install Linux on it. Copy the files first: the installation erases the disk.
2. Access it from your computer with `ssh`.
3. Install one service from the list, with Docker.
4. Restart the computer. Did everything come back?

## Paste this

```
Help me build a home lab with what I have: (describe your computer).
Start with a backup and installing Linux. One step at a time.
Then help me install one service with Docker and make it start by itself.
Explain IP, port and SSH when they appear. Warn me before any step
that erases data or opens my network to the internet.
```

## Done when

The service came back by itself after a restart, and you use it from your phone.

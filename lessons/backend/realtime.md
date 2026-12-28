# A chat in real time

> **Goal:** Make a message appear on another screen without reloading.
>
> **At work:** The driver moves, and the customer sees the car move on the map. The kitchen gets the order at the same second.

**First:** Build an API that others use · JavaScript: make the page react

Normally the page asks and the server answers. With a **WebSocket**, the line stays open and both can talk at any time.

## Do this

1. Create a chat with one room, using FastAPI and a simple page.
2. Open it on the computer and on the phone, on the same network.
3. Turn off the Wi-Fi for 10 seconds. Make it reconnect by itself.

## Paste this

```
Guide me to build a chat with WebSocket, FastAPI and plain JavaScript.
First, compare it with a phone call and with a letter.
I write the code. Then ask: what happens to messages sent while someone was
offline, who can enter the room, how to stop someone sending 1,000 messages.
```

## Done when

Two people talked, and one came back after losing the internet.

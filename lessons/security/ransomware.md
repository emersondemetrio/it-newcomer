# The day the files are locked

> **Goal:** Prepare a backup that survives an attack.
>
> **At work:** On Monday, every file in the office has a strange name and there is a note asking for money. The company had a copy outside the network. On Wednesday it is working again.

**First:** Protection in layers

**Ransomware** locks the files. Many groups also copy the data and threaten to publish it. Paying does not guarantee anything.

The **3-2-1 rule**:

- **3** copies of what matters
- in **2** different kinds of place
- with **1** of them outside, disconnected or impossible to change

A backup that is always connected gets locked too. Sync, like Google Drive or iCloud, copies the locked file over the good one, though many of them keep old versions for some days.

A backup that nobody has restored is only a hope.

Two numbers companies use: **RPO**, how much work you accept losing, and **RTO**, how long you accept being stopped.

## Do this

1. Make the 3-2-1 for your photos and documents.
2. Encrypt the copy that stays outside your home.
3. Restore one folder on another computer. Time it.
4. Write your own RPO and RTO.

## Paste this

```
I made a backup plan with the 3-2-1 rule for my files. Test it with 6 disasters,
one at a time: ransomware, stolen laptop, fire, my own mistake, a locked cloud
account, a broken disk. I say what I lose and how long it takes to come back.
Point out where the plan fails.
My plan:
```

## Done when

You restored a folder from the backup, and the plan survives the 6 disasters.

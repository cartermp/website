---
title: Post-quantum cryptography migration
source: "https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/"
tags: ai, cryptography
---

In a [previous note](/2026/Nov/30/cirg1/) I said it seemed we wouldn't need to do a Y2K-style mass migration just yet. The [US government's follow-up statement](https://www.nsa.gov/Press-Room/Press-Releases-Statements/Press-Release-View/Article/4687735/usg-follow-up-joint-statement-on-post-quantum-cryptography/) from yesterday sounds pretty bad.

They're now calling for immediate mitigation of DSA, some older Diffie-Hellman groups, and pairing-based cryptography. They're also calling out P-256 and Ed25519 as algorithms to migrate away from quickly. These last two are very widely used!

I suspect a lot of software infrastructure work in 2027 is going to be about migrating to post-quantum cryptography. [Anthropic and OpenAI's statement](https://www.anthropic.com/news/joint-statement-cryptography) about moving up their own migrations to the first half of 2027 wasn't all bluster after all.

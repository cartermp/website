---
title: Cryptography Incident Review Group Update 1
source: "https://cirg.org/statements/1/"
tags: ai, cryptography
---

It seems the [Cryptography Incident Review Group](https://cirg.org/) has their [first public statement](https://cirg.org/statements/1/). In a [previous post](/2026/Nov/29/cirg/) I suggested on potential outcome:

> A major theoretical breakthrough is found, but in all practicality this is just for the cryptographers to care about.

It seems this is the case, and confirmed [by Anthropic's own PR team](https://x.com/AnthropicAI/status/2127538548119339339):

> **The results do not have practical, real-world consequences for today’s security systems.** The main result from one paper is an algorithm that, in theory, solves some of the math problems behind two “post-quantum” standards (ML-KEM and ML-DSA) on quantum computers asymptotically faster than previously-known methods.

I'm not a cryptographer, so I don't actually understand what it all means, but their recommendation seems largely unchanged from before: adopt the latest NIST standards with the highest strength, and transition to post-quantum cryptography.

It seems we won't need to do Y2K-style mass migration just yet.
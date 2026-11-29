---
title: Cryptography Incident Review Group
source: "https://cirg.org/"
tags: ai, cryptography
---

The [Cryptography Incident Review Group](https://cirg.org/) was quietly dropped by an Anthropic cryptographer today. There's been rumors circulating that they've cracked [2048-bit RSA](https://en.wikipedia.org/wiki/RSA_cryptosystem), which would be enormous news.

I see a few potential outcomes:

1. A major theoretical breakthrough is found, but in all practicality this is just for the cryptographers to care about.
2. 2048-bit RSA is _not_ cracked, but there is a mathematical "rewrite the textbooks" moment that requires several cryptographic priors be revisisted from now on.
3. 2048-bit RSA is cracked, but it's computationally infeasible for all for a few actors (like Anthropic).
4. 2048-bit RSA is cracked, and it's possible to do it for cheap.

I don't know about (3), but if (4) is true, we're in for one of the largest computer system migration efforts in history. The long tail of often society-critical software infrastructure typically doesn't keep "up to date". 2048-bit RSA has largely been considered _good enough_ to last quite a long time.

We can only hope that elliptic curve cryptography is still out of reach for AI crackers.

In the interim, wouldn't it be funny if they proved that there _exists_ a polynomial-time algorithm, but they also _prove_ it to be computationally infeasible?
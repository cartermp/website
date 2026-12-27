---
title: "Software Engineering is Dead, Long Live Software Engineering"
description: "Coding is mostly done, but there may be more software engineering to do than before."
date: "2026-12-27"
tags: ai, engineering
---

I think coding is mostly done. People will still read code, and some will write it for fun, but typing it out as the main thing you do at work is going away.

## The code did matter

For years, people have loved to say that software development was never really about coding. The hard part was always something else:

- Talking to customers and figuring out what they actually need
- Nailing down requirements when they change every other week
- Getting three teams to agree on one approach
- Deciding what not to build
- Keeping a system running for years after the people who wrote it have left

All of that is hard, and I get the point. But it's always bugged me a little, because it usually makes me think the person hasn't spent much deep time with a legitimately brilliant coder. The really great ones can hold an absurd amount of a system in their head, and they'll throw out 2,000 lines for 200 because they found a better way to think about the problem. A lot of their best thinking happened while writing the code.

So I do think something important is going away, and I get why that's hard for people who spent decades getting great at it.

## There may be more to do now

Adding stuff to software has never been easier. But doing it in a way that improves the whole system, makes the people who maintain it happier, achieves a product goal long-term, and doesn't break a bunch of stuff if you remove it later? Maybe harder than ever.

I just shut down the last of my personal software. I'd accumulated a dozen or so sites and tools really quickly this year and last, and they were such a pain to maintain. Maybe it's easier for people who don't have a teething infant.

I'd put most software into one of two groups:

- Systems and infrastructure where architecture and craft are the bottleneck
- Systems where ideas and robust experimentation are the bottleneck

On X, most people like to talk about the second group. I think the first group is where a lot of existing skills matter more than they used to. Design and architecture are the obvious ones. The whole field of SRE is up there too, because more changes going out means more ways to break production. And you need people who understand how a system actually works, including the parts nobody wrote down.

Then there's debugging. Think of the best debugger you know (the person, not the tool). If they're who everyone calls when production is on fire and the dashboards all look fine, they just got a lot more valuable.

Some of the work is new, too. Building systems that can tell you if a change does what it should is turning into a big part of the job, and it's hard.

## It's going to take a while

This is all more gradual than you might think. Millions of people build software for a living, and most of them don't work somewhere that tries every new AI tool the week it comes out. They'll all need to change how they work, along with their managers and auditors, and that takes years.

A lot of software also gets built under rules that assume one person wrote the code and another person checked it:

- Avionics software has to be traced from requirements to code to tests before it's approved to fly
- Medical device companies have to document how their software was designed and tested, and some changes go back to the FDA for review
- Banks have to control who can change what, and the person who made a change usually can't be the one who approves it

If you work on web apps, this can look like a lot of overhead. I'm glad it exists, though. I'd like the code in a pacemaker to be held to a higher bar than the code for this blog.

Some of these processes will probably need a rethink. If an agent opens 200 PRs in a day, who signs off on them? And what exactly are they signing off on?

There's also a tension between going faster and keeping quality up that I don't think ever goes away. If you review every line by hand, you give up a lot of the speed. If you don't, you need something else that's really good at catching problems, and most teams are still working on that (mine included).

## Still unproven where it counts

Agents can write the code, but I haven't seen good proof yet that this works at scale on projects that count.

What I'm currently struggling with is this: agents can continuously work on a codebase to fix all its bugs, including the latent ones nobody knew about. So why is all the software from orgs with the biggest token budgets still buggy?

Last month I wrote about [the work that counts but doesn't count](/posts/bluster/#the-work-that-counts-but-doesnt-count), like porting a codebase to another language or climbing a benchmark. That stuff is impressive, but it usually comes with a clear way to tell if you're done. Most software doesn't.

I do think someone will pull it off with something new that people rely on every day. My bet is they'll have some very good software engineers.

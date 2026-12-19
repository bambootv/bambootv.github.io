---
title: 'Book summary: Clean Code'
description: 'Write code for other people to understand, not just for the machine to run.'
pubDate: '2026-01-17'
heroImage: '../../../../../assets/featured-pic-3.jpeg'
commentCount: 11
---

This book made me reread my own old code and feel embarrassed.

## Book information

- **Author:** Robert C. Martin
- **Year published:** 2008
- **Vietnamese edition:** (to fill in later)
- **When I read it:** (to fill in later)

## Summary in 3 sentences

1. Code is read more often than it is written, so readability comes first.
2. Clear names, small functions, each function doing one thing.
3. Clean code comes from tidying up continuously, not from writing it once and being done.

## Key ideas

### Names that reveal intent

Variable and function names should answer: what is it, and what is it for? If a name needs a comment to explain it, the name isn't good enough.

### Small functions that do one thing

A long function is a sign it is doing too much. Splitting it makes it easier to read and to test.

### The Boy Scout rule

Every time you touch the code, leave it a little cleaner than you found it.

## A line worth remembering

> Leave the campground cleaner than you found it.
>
> — Robert C. Martin (paraphrased, check against the book)

## How I apply it

- Rename variables like `data` and `tmp` in the project I'm working on
- Tidy up one more small thing in every pull request

## Should you read it?

Worth reading once you have been writing code for a few months. Some examples are dated and heavy on Java, so read it for the ideas.

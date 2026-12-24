---
title: 'Login and user authentication'
description: 'How to know who is using the app and what they are allowed to do.'
pubDate: '2026-08-21'
heroImage: '../../../../../assets/featured-pic-2.jpeg'
commentCount: 10
---

Login looks simple, but it is the easiest place to leak data. This post goes through the minimum you must get right.

## Authentication and authorisation

- Authentication: who you are
- Authorisation: what you are allowed to do

## Storing passwords

- Never store the original password
- Hash passwords with bcrypt or argon2

## Sessions or tokens

- Session cookies
- JWT, and what to be careful about
- Signing in with Google or GitHub (OAuth)

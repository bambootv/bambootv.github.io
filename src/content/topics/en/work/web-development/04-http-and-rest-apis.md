---
title: 'HTTP and REST APIs'
description: 'How the browser and the server talk to each other.'
pubDate: '2026-06-10'
heroImage: '../../../../../assets/blog-post-4.jpeg'
commentCount: 9
---

Every website revolves around one loop: send a request, get a response. Understand this loop and you understand half of the backend.

## HTTP on one page

- A request has a method, URL, headers and body
- A response has a status code, headers and body
- Common codes: 200, 201, 400, 401, 404, 500

## Designing a REST API

- Resources are nouns: `/posts`, `/posts/12`
- Methods are verbs: GET, POST, PUT, DELETE
- Return clear errors so the frontend can handle them

## Try it now

- Try calling an API with Postman or `curl`

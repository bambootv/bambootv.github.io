---
title: "React from a backend developer's view"
description: 'The React concepts I found strangest, coming from backend work.'
pubDate: '2026-09-06'
heroImage: '../../../../../assets/featured-pic-3.jpeg'
commentCount: 4
---

I had worked on the backend for a long time, so learning React felt backwards in many places. This post records those places.

## Thinking in components

- Split the interface into small pieces
- Props go down, events go up

## State and effects

- `useState` holds a component's data
- `useEffect` and its unnecessary runs

## Calling an API from the interface

- Loading, error and data states
- A helper library: TanStack Query (optional)

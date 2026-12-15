---
title: "Background processing"
description: "Background processing runs a single request asynchronously."
tier: situational
sidebar:
  order: 2
---

Background processing runs a single request asynchronously.

It suits requests that run for tens of minutes or hours, such as deep research. The platform keeps the request running on the server, independent of the client's connection, so long reasoning and tool use don't depend on one connection staying open. The client polls for the result or streams it, and after a dropped connection it resumes the stream from the last event it received.

## Considerations

- Check data retention requirements: the platform always keeps the response on the server.
- Cancel requests you no longer need; otherwise they run to completion.

## Specifics

- Anthropic has no background processing.
- OpenAI notifies completion through webhooks and offers discounted completion windows of a few hours.
- Google allows much longer outputs in the background than in the foreground.

## References

- [Background processing | OpenAI](https://developers.openai.com/api/docs/guides/background)
- [Background processing | Google](https://aistudio.google.com/docs/background-execution)

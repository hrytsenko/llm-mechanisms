---
title: "Code execution"
description: "Code execution lets the model perform computations."
tier: situational
sidebar:
  order: 3
---

Code execution lets the model perform computations.

As a server-side tool, it runs in the platform's sandbox, isolated from your own systems. Under the hood, the model writes and runs code, iterating on errors until it succeeds. Platforms let you upload files to the sandbox and get back what the code creates. A sandbox can be reused across requests to keep its files and state, within a limited lifetime.

## Considerations

- Prefer code execution for deterministic computations and data analysis — reasoning can't guarantee exact results.
- Upload the data the code needs — sandboxes have no network access to fetch it.

## Specifics

- Anthropic offers sandbox reuse and bills execution time per container-hour.
- OpenAI offers sandbox reuse and bills each container session by memory size.
- Google offers no sandbox reuse and charges nothing beyond tokens.

## References

- [Code execution | Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/code-execution-tool)
- [Code execution | OpenAI](https://developers.openai.com/api/docs/guides/tools-code-interpreter)
- [Code execution | Google](https://aistudio.google.com/docs/code-execution)

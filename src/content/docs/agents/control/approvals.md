---
title: "Approvals"
description: "Approvals are human decisions on the model's chosen actions."
tier: situational
sidebar:
  order: 3
---

Approvals are human decisions on the model's chosen actions.

Whether an action requires approval is decided per call, often from its arguments. When it does, the harness pauses and waits for a verdict — approving lets the action proceed, rejecting sends a reason back to the model, which can adapt. Because the approver is often out-of-band — a reviewer may respond hours later — the paused run must be serializable: persisted to storage and resumed later, rather than holding a process open.

## Considerations

- Reserve approvals for irreversible or costly actions — reviewers asked too often approve without reading.
- Build notification and timeout yourself — harnesses do nothing with a stale request.
- Re-check state on resume — what the approver saw may have changed while the run waited.

## Specifics

- Anthropic places approvals at the end of a layered permission pipeline (after hooks, rules, and permission mode), via a runtime callback.
- OpenAI marks tools that need approval and serializes the paused run, so approvals can span processes and long waits.
- Google pauses the loop via a tool-confirmation flag until the user responds.

## References

- [Approvals | Anthropic](https://code.claude.com/docs/en/agent-sdk/user-input)
- [Approvals | OpenAI](https://openai.github.io/openai-agents-python/human_in_the_loop/)
- [Approvals | Google](https://adk.dev/tools-custom/confirmation/)

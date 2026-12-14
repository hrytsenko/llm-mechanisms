---
title: "Guardrails"
description: "Guardrails are semantic checks on the model's input and output."
tier: situational
sidebar:
  order: 2
---

Guardrails are semantic checks on the model's input and output.

Unlike pattern rules, guardrails hold up when content is reworded. On user input, they catch off-topic requests, prompt injection, and jailbreak attempts. On user-facing output, they catch unacceptable responses. On tool calls, they keep sensitive data out of a tool's arguments and unsafe results out of the model's context. A failed check either halts the run or replaces the content with a refusal.

## Considerations

- Judge with a lightweight model — the check runs on every request, so its cost adds up.
- Expect misjudgments — a model judge errs both ways, and a false alarm blocks legitimate work.

## Specifics

- Anthropic has no dedicated guardrail primitive; you build guardrails from hooks.
- OpenAI makes guardrails first-class, with distinct input, output, and tool guardrails; in a multi-agent setup the input guardrail runs only on the first agent and the output guardrail only on the one that produces the final result.
- Google implements guardrails through callbacks and plugins around model and tool calling, and offers a "model as a judge" pattern that screens for injection and unsafe content.

## References

- [Mitigate jailbreaks | Anthropic](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks)
- [Guardrails | OpenAI](https://openai.github.io/openai-agents-python/guardrails/)
- [Guardrails | Google](https://adk.dev/safety/#guardrails-to-screen-inputs-and-outputs)

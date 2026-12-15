---
title: "Skills"
description: "A skill is packaged expertise to carry out a domain-specific task."
tier: situational
sidebar:
  order: 2
---

A skill is packaged expertise to carry out a domain-specific task.

The expertise comes in two forms that divide the work: instructions, which every skill has, and scripts, which are optional. Instructions are semantic: they steer the model through the parts of the task that need judgment, and the model interprets them in each case. Scripts are deterministic: they carry out the steps that need no judgment, and the model needs only their output, not their code.

## Considerations

- Split long instructions into separate files — the model loads only what the task needs.
- Review skills before installing them — the model follows their instructions and runs their scripts.

## Specifics

- Anthropic discovers skills from user and project skill directories on the filesystem.
- OpenAI materializes skills into the agent's sandbox from a local directory or a Git repository.
- Google loads skills programmatically and combines them into toolsets provided to the model as tools.

## References

- [Skills | Anthropic](https://code.claude.com/docs/en/agent-sdk/skills)
- [Sandbox concepts | OpenAI](https://openai.github.io/openai-agents-python/sandbox/guide/#capabilities)
- [Skills | Google](https://adk.dev/skills/)

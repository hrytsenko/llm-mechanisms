---
title: "Custom tools"
description: "Custom tools let the model ask the application to execute actions."
tier: situational
sidebar:
  order: 1
---

Custom tools let the model ask the application to execute actions.

The model receives the available tool definitions in the prompt. From there it decides when to call one and emits a tool call with arguments; the application runs the operation and returns the result or an error; and the model folds that into its answer. Tool search defers definitions until the model looks them up, which keeps the context small and improves selection among many tools. Programmatic tool calling lets the model call tools from code it writes, which keeps bulky intermediate results out of the context.

## Considerations

- Keep tool definitions specific, precise, and non-overlapping.
- Use strict schemas to guarantee valid arguments.

## Specifics

- OpenAI also supports custom tools that take free-form text, optionally constrained by a grammar.
- Google has no API-level support for programmatic tool calling.

## References

- [Custom tools | Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/define-tools)
- [Tool search | Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/tool-search-tool)
- [Programmatic tool calling | Anthropic](https://platform.claude.com/docs/en/agents-and-tools/tool-use/programmatic-tool-calling)
- [Custom tools | OpenAI](https://developers.openai.com/api/docs/guides/function-calling)
- [Tool search | OpenAI](https://developers.openai.com/api/docs/guides/tools-tool-search)
- [Programmatic tool calling | OpenAI](https://developers.openai.com/api/docs/guides/tools-programmatic-tool-calling)
- [Custom tools | Google](https://aistudio.google.com/docs/function-calling)
- [Tool search | Google](https://aistudio.google.com/docs/tool-retrieval)

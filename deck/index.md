---
marp: true
theme: mechanisms
lang: en
title: LLM Mechanisms
description: Fundamental mechanisms for building with models and agents, compared across Anthropic, OpenAI, and Google.
paginate: true
---

# LLM Mechanisms

Fundamental mechanisms for building with models and agents, compared across Anthropic, OpenAI, and Google.

Each mechanism meets two checks:

- **Importance**: it is widely recognized across the industry, not tied to one vendor.
- **Adoption**: vendors offer it as a first-class feature, or at least document how to build it.

---

# Models

Mechanisms you use to call a model directly over its HTTP API.

- **Prompting**: assembling model inputs.
- **Generation**: controlling the model's answers.
- **Grounding**: supplying external content.
- **Extension**: enabling additional capabilities.
- **Execution**: choosing execution modes.

---

<!-- _header: Models -->

# Prompting

Assembling model inputs.

- **Context window** limits the combined input and output tokens of a single request.
- **Conversation state** carries the previous turns of a conversation into the next request.
- **Prompt caching** reuses a precomputed prefix to make later requests cheaper and faster.
- **Token counting** measures a request's input tokens before it is sent.

---

<!-- _header: Models -->

# Generation

Controlling the model's answers.

- **System instructions** steer the model's behavior with high authority.
- **Internal reasoning** lets the model think in hidden tokens before it answers.
- **Structured outputs** constrain the model's response to a supplied schema.
- **Typed decisions** answer a closed question with a probability for each option.
- **Content moderation** screens the model's input and output for harmful content.

---

<!-- _header: Models -->

# Grounding

Supplying external content.

- **File input** lets the model process files or use them as grounding.
- **Multimodal input** lets the model reason over media content.
- **File search** lets the model retrieve from a body of documents and cite them.
- **Web search** lets the model ground its answer in live information.

---

<!-- _header: Models -->

# Extension

Enabling additional capabilities.

- **Custom tools** let the model ask the application to execute actions.
- **MCP connectors** let the model use tools from remote MCP servers.
- **Code execution** lets the model perform computations.

---

<!-- _header: Models -->

# Execution

Choosing execution modes.

- **Output streaming** exposes the model's output incrementally.
- **Background processing** runs a single request asynchronously.
- **Batch processing** runs a large set of requests asynchronously.

---

# Agents

Mechanisms you use to create autonomous agents.

- **Core**: wrapping the model into an agent.
- **State**: persisting history and knowledge across runs.
- **Capability**: giving the agent actions and expertise.
- **Control**: intercepting the agent's actions and content.
- **Runtime**: operating the agent and its environment.

---

<!-- _header: Agents -->

# Core

Wrapping the model into an agent.

- **Harness** wraps the model with everything that lets it complete tasks.
- **Loop** alternates model decisions and actions until the task is done.
- **Context** forms the model's input for deciding its next action.

---

<!-- _header: Agents -->

# State

Persisting history and knowledge across runs.

- **Sessions** record conversation history across runs.
- **Memory** carries knowledge across sessions.

---

<!-- _header: Agents -->

# Capability

Giving the agent actions and expertise.

- **Tools** are capabilities that let the model act.
- **Skills** are packaged expertise to carry out domain-specific tasks.
- **Subagents** are separate agents to handle focused subtasks.

---

<!-- _header: Agents -->

# Control

Intercepting the agent's actions and content.

- **Hooks** are deterministic callbacks on agent actions.
- **Guardrails** are semantic checks on the model's input and output.
- **Approvals** are human decisions on the model's chosen actions.

---

<!-- _header: Agents -->

# Runtime

Operating the agent and its environment.

- **Hosting** provides the infrastructure that runs the whole agent.
- **Sandboxing** isolates the code and commands the agent executes.
- **Telemetry** collects the traces, metrics, and logs the agent emits.

---

# Read on

Each mechanism page at [hrytsenko.github.io/llm-mechanisms](https://hrytsenko.github.io/llm-mechanisms/) gives:

- A brief explanation of the mechanism.
- **Considerations** on using the mechanism in practice.
- **Specifics** on how the vendors' implementations differ.
- **References** to each vendor's guide on the mechanism.

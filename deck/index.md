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

- **Prompting**: assembling model inputs and controlling their handling.
- **Generation**: steering the model's reasoning and constraining its output.
- **Grounding**: supplying specific content and accessing broad knowledge.
- **Extension**: adding specific and generic model capabilities.
- **Execution**: setting a runtime baseline and choosing execution modes.

---

<!-- _header: Models -->

# Prompting

Assembling model inputs and controlling their handling.

- **Context window**\
  The context window limits the combined input and output tokens of a single request.
- **Conversation state**\
  Conversation state carries the previous turns of a conversation into the next request.
- **Prompt caching**\
  Prompt caching reuses a precomputed prompt prefix to reduce latency and cost.
- **Token counting**\
  Token counting measures a request's input tokens before it is sent.

---

<!-- _header: Models -->

# Generation

Steering the model's reasoning and constraining its output.

- **System instructions**\
  System instructions are a high-authority channel for steering the model's reasoning.
- **Internal reasoning**\
  Internal reasoning lets the model think in hidden tokens before it answers.
- **Structured outputs**\
  Structured outputs constrain the model's response to a supplied schema.

---

<!-- _header: Models -->

# Grounding

Supplying specific content and accessing broad knowledge.

- **File input**\
  File input lets the model process files or use them as grounding.
- **Vision input**\
  Vision input lets the model reason over visual content such as images and PDFs.
- **File search**\
  File search lets the model retrieve from a body of documents and cite them.
- **Web search**\
  Web search lets the model ground its answer in live information.

---

<!-- _header: Models -->

# Extension

Adding specific and generic model capabilities.

- **Custom tools**\
  Custom tools let the model ask the application to execute actions.
- **MCP connectors**\
  MCP connectors let the model use tools from remote MCP servers.
- **Code execution**\
  Code execution lets the model perform deterministic computations.

---

<!-- _header: Models -->

# Execution

Setting a runtime baseline and choosing execution modes.

- **Error handling**\
  Error handling covers the edge cases where the model cannot or won't answer.
- **Output streaming**\
  Output streaming exposes the model's output incrementally as it's generated.
- **Batch processing**\
  Batch processing runs a large set of requests asynchronously.

---

# Agents

Mechanisms you use to create autonomous agents.

- **Core**: wrapping the model into an agent, driving its loop, and curating its context.
- **Capability**: giving the agent actions and expertise, and delegating focused subtasks.
- **State**: recording a session and carrying knowledge across sessions.
- **Control**: intercepting the agent's actions and validating its content.
- **Runtime**: hosting the agent process and isolating what it executes.
- **Insight**: observing the agent's runs and evaluating their quality.

---

<!-- _header: Agents -->

# Core

Wrapping the model into an agent, driving its loop, and curating its context.

- **Harness**\
  The agent harness is everything around the model that lets it complete tasks.
- **Loop**\
  The agent loop alternates model decisions and actions until the task is done.
- **Context**\
  The context is the instructions and state the model receives to decide its next action.

---

<!-- _header: Agents -->

# Capability

Giving the agent actions and expertise, and delegating focused subtasks.

- **Tools**\
  Tools are the capabilities the harness gives the model so it can act.
- **Skills**\
  A skill is a package of on-demand instructions to carry out a domain-specific task.
- **Subagents**\
  Subagents are separate agents that a parent agent spawns to handle a focused subtask.

---

<!-- _header: Agents -->

# State

Recording a session and carrying knowledge across sessions.

- **Sessions**\
  Sessions record the history of the agent loop: messages, tool calls, and their results.
- **Memory**\
  Memory lets an agent carry knowledge between sessions instead of starting fresh each run.

---

<!-- _header: Agents -->

# Control

Intercepting the agent's actions and validating its content.

- **Hooks**\
  Hooks are deterministic callbacks on agent actions such as tool calling and subagent spawning.
- **Approvals**\
  Approvals route a decision on a model's chosen action to a human.
- **Guardrails**\
  Guardrails validate the content the model consumes and produces.

---

<!-- _header: Agents -->

# Runtime

Hosting the agent process and isolating what it executes.

- **Deployment**\
  Deployment is the outer boundary around the whole agent, where its process runs.
- **Sandbox**\
  A sandbox is the inner boundary around the code and commands the agent executes.

---

<!-- _header: Agents -->

# Insight

Observing the agent's runs and evaluating their quality.

- **Telemetry**\
  Telemetry is the operational signal an agent emits as traces, metrics, and logs.
- **Trajectories**\
  A trajectory is the recorded path the agent took to produce its output.
- **Evaluations**\
  Evaluation grades an agent's runs against a definition of success.

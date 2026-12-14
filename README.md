# LLM Mechanisms

Fundamental mechanisms for building with models and agents, compared across Anthropic, OpenAI, and Google.

Published at [LLM Mechanisms](https://hrytsenko.github.io/llm-mechanisms/), with a [slide deck](https://hrytsenko.github.io/llm-mechanisms/deck/).

## Content

```text
src/content/docs/
  index.mdx             # home
  <catalog>/
    index.mdx           # catalog page
    <group>/
      <mechanism>.md    # mechanism page
  trends.mdx            # trends page
deck/
  index.md              # slides
```

- **Catalog:** Groups of mechanisms for building with either models or agents.
- **Mechanism:** A concise description of one mechanism and how vendors offer it.
- **Trends:** Industry trends that bring vendors closer together, listed by version.

## Develop

```sh
npm install
npm run site                # run site
npm run deck                # run deck
npm run build               # build site and deck
pre-commit install          # install hooks
pre-commit run --all-files  # run hooks
```

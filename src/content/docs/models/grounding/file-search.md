---
title: "File search"
description: "File search lets the model retrieve from a body of documents and cite them."
sidebar:
  order: 3
---

File search lets the model retrieve from a body of documents and cite them.

Documents are split into chunks, and an embedding model turns each chunk into a vector in an index; at query time, the query is embedded too, and only the closest chunks reach the context, so the corpus can far exceed the context window. The platform hosts this pipeline in a store, or your own retrieval system runs it, and the answer cites the documents behind its claims.

## Considerations

- With your own retrieval, embed queries with the same model and settings as the corpus, and re-embed the corpus when you change models.
- Hosted stores charge for some mix of indexing, storage, and searches; with your own retrieval, the cost is your infrastructure.
- For zero data retention, run your own retrieval instead of a hosted store.

## Specifics

- Anthropic offers no hosted store or embedding model; you pass back your own retrieval results and opt in to citations.
- OpenAI returns file citations by default, but not the retrieved chunk text unless you request it.
- Google can't combine file search with other grounding tools, such as Google Search, in one request.

## References

- [Search results | Anthropic](https://platform.claude.com/docs/en/build-with-claude/search-results)
- [Embeddings | Anthropic](https://platform.claude.com/docs/en/build-with-claude/embeddings)
- [File search | OpenAI](https://developers.openai.com/api/docs/guides/tools-file-search)
- [Embeddings | OpenAI](https://developers.openai.com/api/docs/guides/embeddings)
- [File search | Google](https://aistudio.google.com/docs/file-search)
- [Embeddings | Google](https://aistudio.google.com/docs/embeddings)

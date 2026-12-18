---
title: "Multimodal input"
description: "Multimodal input lets the model reason over media content."
sidebar:
  order: 2
---

Multimodal input lets the model reason over media content.

Under the hood, models use native vision on images (common formats include JPEG, PNG, and WebP), and a request can contain multiple images for cross-image reasoning. PDFs are handled by dual extraction: the model pulls the embedded text and also renders each page as an image, tokenizing the two independently. Audio is tokenized by duration, and video is processed as sampled frames and audio.

## Considerations

- Use the resolution lever to trade tokens for fidelity.
- Send documents as PDF when their layout or visuals matter.
- Requests are subject to limits on media count, size, and length.

## Specifics

- Anthropic accepts images and PDFs, with no lever to trade quality for cost.
- OpenAI accepts images and PDFs with quality controls, as well as audio and video, sampled on demand by a built-in tool.
- Google accepts images, PDFs, and Office documents with quality controls, as well as audio and video, sampled at a fixed rate in one pass or on demand.

## References

- [Vision | Anthropic](https://platform.claude.com/docs/en/build-with-claude/vision)
- [PDF support | Anthropic](https://platform.claude.com/docs/en/build-with-claude/pdf-support)
- [Vision | OpenAI](https://developers.openai.com/api/docs/guides/images-vision)
- [Audio | OpenAI](https://developers.openai.com/api/docs/guides/audio-understanding)
- [Video | OpenAI](https://developers.openai.com/api/docs/guides/tools-video-understanding)
- [Vision | Google](https://aistudio.google.com/docs/image-understanding)
- [Documents | Google](https://aistudio.google.com/docs/document-processing)
- [Audio | Google](https://aistudio.google.com/docs/audio)
- [Video | Google](https://aistudio.google.com/docs/video-understanding)

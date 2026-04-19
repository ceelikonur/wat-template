---
name: imagen
description: "Generate images using Google Imagen API"
category: creative-media
tokens_required: 200
tier: Enterprise
api_key: GOOGLE_IMAGEN_API_KEY
external_api: true
---

# Google Imagen Image Generation

Generate high-quality images from text prompts using the Google Imagen API. Requires a configured Google Cloud project with Imagen API access.

## Usage

Provide a text prompt describing the desired image. Optionally specify aspect ratio, style, and output format.

## Features

- Text-to-image generation with photorealistic output
- Style control: photographic, digital art, watercolor, sketch
- Configurable aspect ratios and resolutions
- Negative prompt support for exclusion control
- Batch generation (up to 4 variants per request)

## External API

This skill calls the **Google Imagen API**. Requires `GOOGLE_IMAGEN_API_KEY` in `.env.local`. Google Cloud billing applies in addition to WAT token cost.

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

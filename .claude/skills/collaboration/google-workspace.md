---
name: google-workspace
description: "Google Workspace integration for Docs, Sheets, and Drive"
category: collaboration
tokens_required: 100
tier: Pro
api_key: GOOGLE_SERVICE_ACCOUNT_KEY
---

# Google Workspace Integration

Create, read, and update Google Docs, Sheets, and Drive files. Supports structured content operations and file sharing management.

## Usage

Specify the service (Docs, Sheets, or Drive) and operation. Provide document IDs for existing files or content for new creations.

## Features

- Google Docs: create, read, append, and format documents
- Google Sheets: read/write cells, ranges, and structured data
- Google Drive: list, upload, download, and manage sharing permissions
- Batch operations across multiple files
- Template-based document generation

## Prerequisites

- Google Cloud project with Workspace APIs enabled
- Service account key stored in `GOOGLE_SERVICE_ACCOUNT_KEY` env var
- Domain-wide delegation configured for service account (if accessing user files)

## Token Cost

100 tokens per invocation. Requires Pro tier or higher.

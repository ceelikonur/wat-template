---
name: metadata-extraction
description: "Metadata extraction and analysis from files and documents"
category: security
tokens_required: 100
tier: Pro
api_key: WAT_API_KEY
---

# Metadata Extraction and Analysis

Extract and analyze metadata from files including documents, images, PDFs, and executables. Useful for OSINT, leak detection, and forensic investigation.

## Usage

Provide a file path or set of files. Specify extraction depth (summary, full, or comparative across multiple files). Supports batch processing.

## Features

- EXIF data extraction from images (GPS coordinates, camera model, timestamps)
- Document metadata (author, creation/modification dates, revision history, software version)
- PDF producer, creator, and embedded object metadata
- Executable PE/ELF header analysis (compile timestamps, imports, signing info)
- Email header parsing and origin tracing
- Batch extraction with comparative analysis across file sets
- Metadata stripping recommendations for privacy

## Security and Compliance

- GPS and PII data flagged automatically with privacy warnings
- Supports GDPR and privacy compliance checks for metadata leakage
- Read-only analysis; never modifies source files
- Output can be exported as structured JSON for integration with SIEM tools

## Token Cost

100 tokens per invocation. Requires Pro tier or higher.

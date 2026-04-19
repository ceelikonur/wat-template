---
name: computer-forensics
description: "Computer forensics analysis and digital investigation"
category: security
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Computer Forensics Analysis

Perform digital forensics investigations including disk image analysis, memory forensics, file system timeline reconstruction, and evidence preservation with chain-of-custody documentation.

## Usage

Provide a disk image, memory dump, or file system path for analysis. Specify the investigation scope (full analysis, targeted artifact recovery, timeline reconstruction, or malware triage).

## Features

- Disk image mounting and file system analysis (ext4, NTFS, APFS, FAT32)
- Memory dump analysis for running processes, network connections, and injected code
- File carving and deleted file recovery
- Timeline reconstruction across file system, registry, and log artifacts
- Hash verification (MD5, SHA-256) and evidence integrity validation
- Registry hive parsing and browser artifact extraction
- Chain-of-custody report generation

## Security and Compliance

- All analysis is performed read-only to preserve evidence integrity
- Outputs include SHA-256 hashes for reproducibility
- Follows NIST SP 800-86 guidelines for digital forensics
- Chain-of-custody metadata is logged for every operation
- Never modifies source evidence; works on verified copies only

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

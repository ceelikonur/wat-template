---
name: file-deletion
description: "Secure file deletion and data wiping"
category: security
tokens_required: 50
tier: Free
api_key: WAT_API_KEY
---

# Secure File Deletion

Securely delete files and wipe data to prevent recovery. Supports multiple overwrite standards and verification of successful destruction.

## Usage

Provide a file path, directory, or device path to securely delete. Specify the wiping standard (single-pass zero, DoD 5220.22-M, or Gutmann). Defaults to single-pass zero fill.

## Features

- Single-pass, 3-pass (DoD 5220.22-M), and 35-pass (Gutmann) overwrite methods
- Directory and recursive wiping
- Free space wiping on mounted volumes
- Verification pass to confirm overwrite success
- Deletion log with timestamps and method used

## Security and Compliance

- Confirms target path with user before execution to prevent accidental data loss
- Logs all deletion operations with timestamps for audit trails
- SSD/flash storage caveat: overwrite methods may not guarantee full erasure due to wear leveling; use manufacturer secure erase commands when available
- Follows NIST SP 800-88 media sanitization guidelines

## Token Cost

50 tokens per invocation. Available on Free tier.

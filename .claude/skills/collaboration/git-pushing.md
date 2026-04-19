---
name: git-pushing
description: "Git operations, commits, and pushing to remote repositories"
category: collaboration
tokens_required: 50
tier: Free
api_key: none
---

# Git Pushing and Operations

Stage, commit, and push changes to remote Git repositories. Handles branch management, commit message formatting, and conflict detection.

## Usage

Specify the operation: commit, push, branch, or a combined workflow. Provide commit messages or let the skill generate conventional commit messages from staged changes.

## Features

- Stage and commit with conventional commit messages
- Push to remote branches with upstream tracking
- Branch creation, switching, and cleanup
- Pre-push conflict detection and merge status checks
- Support for force-push safeguards and protected branch warnings

## Prerequisites

- Git installed and configured with remote origin
- SSH key or HTTPS credentials for remote access
- Repository initialized with at least one remote

## Token Cost

50 tokens per invocation. Available on Free tier.

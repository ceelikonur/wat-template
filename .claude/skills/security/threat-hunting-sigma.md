---
name: threat-hunting-sigma
description: "Threat hunting with Sigma rules detection and analysis"
category: security
tokens_required: 200
tier: Enterprise
api_key: WAT_API_KEY
---

# Threat Hunting with Sigma Rules

Detect threats using Sigma rules against log sources. Supports rule creation, conversion to SIEM-native formats, and bulk log analysis for indicators of compromise.

## Usage

Provide log files (JSON, CSV, EVTX, syslog) or a Sigma rule for conversion. Specify target SIEM backend (Splunk, Elasticsearch, Microsoft Sentinel, QRadar) for rule conversion. For hunting, provide logs and optional rule set to match against.

## Features

- Sigma rule parsing and validation
- Rule conversion to Splunk SPL, Elasticsearch DSL, Sentinel KQL, and QRadar AQL
- Log ingestion and pattern matching against Sigma rule sets
- MITRE ATT&CK technique mapping for matched detections
- Custom rule authoring with syntax validation
- False positive tuning and threshold recommendations
- Detection coverage gap analysis against ATT&CK matrix

## Security and Compliance

- Rules validated against the official Sigma specification
- MITRE ATT&CK mapping follows the latest framework version
- Log data processed locally; never transmitted externally
- Audit-ready output with detection rationale and confidence scores
- Supports SOC 2 and ISO 27001 detection requirements documentation

## Token Cost

200 tokens per invocation. Requires Enterprise tier.

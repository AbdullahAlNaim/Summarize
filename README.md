# summarize.js

This script parses a log file and prints a summary of events including counts by log level, customer activity, error codes (if applicable), and time range.

---

## How to Run

```bash
node summarize.js <filename>
```

## Assumptions

Each log line is expected in the format:

```bash
<timestamp> | customerName=<name> | level=<level> | errorCode=<code>
```

timestamp: any datetime string

customerName: a string value

level: can be info, warn, error, etc.

errorCode is only present if level is error

Malformed or blank lines are skipped.

Events are assumed to be in chronological order.

First valid timestamp is used as startTime.

Last valid timestamp is used as endTime.

## Example Output

```bash
Total events: 4
By level: info=1 warn=1 error=2
Top customers by event count: acme=3 beta=1
Top error codes (level=error only): E_AUTH=2
Time range: 2025-12-01T10:15:12Z → 2025-12-01T10:17:55Z
Skipped lines: 0
```
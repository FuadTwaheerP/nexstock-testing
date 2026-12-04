# Stage G - corrections

- Initial G01 hit the QA company guard after offline reload removed the workspace header. The corrected script establishes one narrow owned-POS write scope before going offline and keeps it through reload/reconnect. G01 and the dependent G03 must rerun after teardown; the timeout is an automation error, not a software ticket.

- Concurrency is explicitly bounded to two authenticated requests against owned records with zero automatic mutation retries. API requests, dispatch start/end offsets, unique business IDs and fresh stock/money reads are preserved. No broad parallel live suites run.

- 79 local safety/assessment checks passed. Raw auth, credentials, console logs/traces and private recovery ledgers are excluded; report pages are rendered/inspected and portable package links/hashes/secrets checked.

- The focused rerun also verifies the faster owned-only cleanup path: fresh zero-stock checks and the same status-only archive PUT as the native UI, identified in the deployed frontend asset. No cleanup validation or baseline differences remain.

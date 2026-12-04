# Stage G - limits

- G01 distinguishes a durably queued offline sale surviving a reload/reconnection from cold-start offline application bootstrap. The latter has no agreed support requirement and remains an observation rather than a confirmed software bug. The interception-based QA guard disables normal HTTP caching, so this is not proof of ordinary browser cold-start-offline behavior.

- Two-request probes record client dispatch overlap, result identity and fresh balances. They do not prove database lock contention, all interleavings, stress capacity or every concurrent refund/allocation/credit-limit policy.

- G08 measures ten sequential API reads with mandatory client pacing included. No approved latency/SLA, workload, volume or isolated load target is available; these observations cannot pass performance/capacity acceptance.

- G09 is blocked without a controlled webhook receiver/event log and worker access. After-commit delivery versus rollback suppression, retry and worker-fault recovery remain unverified.

- G10 is blocked without a separate disposable failure/load target and approved workload. Production server/process termination, DB/queue outages and sustained load were not attempted.

- No additional roles, second disposable tenant, physical devices or provider destinations were supplied. Physical checks remain skipped; no real bank/gateway charge or uncontrolled email/SMS/webhook dispatch was attempted.

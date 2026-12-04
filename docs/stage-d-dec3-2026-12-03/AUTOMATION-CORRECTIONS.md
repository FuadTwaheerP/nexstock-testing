# Automation review and corrections

- Zero-rated fixture corrected to the API canonical taxable=false value, then rerun successfully. Standard/non-taxable normalization remains an explicit unverified precondition rather than a confirmed defect.

- The first note-print attempt rendered before the asynchronous template query finished and produced default teal PDFs. Corrected the script to await that specific successful response and observe the applied #c026d3 DOM variables before invoking the native print action. All six outputs pass on rerun. RD3-SECONDARY-PRINT was reclassified as an automation timing issue and is excluded from developer bugs.

- No automatic mutation retries were used. Live execution was serial under the shared state lock with explicit write scopes, owned-record journals and independent arithmetic oracles. Corrected or superseded attempts remain historical evidence and do not count as final passes.

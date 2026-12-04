# Automation review and corrections

- Corrected recurring-control assumption: the run-2 creation response already had occurrencesGenerated=1, status ended and a generated draft. The script incorrectly waited for a manual-run button that correctly disappears on an ended schedule. The corrected control inspects creation history and runs sequential repeat verification; F02 reran from fresh owned records. No application bug is inferred from the timeout.

- Corrected generated-invoice cleanup payload: editing saved invoice items requires their persistent item IDs. The initial recovery got 422 items.0.id required. Recovery now reads the invoice and includes its line IDs; setup recovers interrupted fixtures before the next control and teardown verifies cancellation. This validation rejection is not an application bug.

- Live campaigns run serially under the shared lock, one worker and no automatic mutation retries. All 17 frozen cases must have reviewed outcomes, including all ten resource-blocked cases. Historical raw failures remain in the private archive; the final latest-case composite replaces superseded automation errors.

- 79 existing local safety/assessment tests passed; two offline Stage F dispatch guards reject missing authorization and alternate-stage configuration before any live execution. An initial typo in the one-off guard-check expression was corrected; the guard checks then passed.

- The PDF uses the established report style and PDF skill render-and-inspect workflow. Portable packaging allowlists reviewed JSON/screenshots, removes credentials/JWTs and excludes raw export content, auth states, traces, console logs and private recovery ledgers. Hashes, report links, results and final recovery are checked before delivery.

# Stage C - corrected automation and transport issues

These are not application bugs. Corrected checks were rerun; the execution index uses the latest completed execution of each exact case.

- C05 initially assumed native HTML email invalidity; its first correction still omitted the deployed field-level signal. Safe guest-page evidence shows "This field is required" with aria-invalid=true. The final assertion accepts native invalidity or visible/ARIA validation signals and separately requires zero dispatched invalid submissions. The focused rerun passed, including masked untouched change-password fields. These were automation-oracle errors, not application defects.
- The first focused selection used ^C05, but Playwright matches the combined project/file/test title. It collected no tests and made no live requests. The corrected C05 selection reruns the intended check with setup and recovery.
- Before live execution, the refresh-row oracle was scoped to observed old/new owned session IDs rather than the total shared session count, avoiding unrelated-session activity as a false failure. Dynamic generated credentials are redacted and excluded from delivery.

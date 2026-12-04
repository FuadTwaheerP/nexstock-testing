# Stage B - corrected automation and transport issues

These are not application bugs. Corrected checks were rerun; the execution index uses the latest completed execution of each exact case.

- B02 initially expected the Reports heading rather than the deployed Reports & Analytics heading. The locator was corrected and the rerun verifies each critical page's specific required API response, successful envelope and rendered heading.
- B04 initially asserted an optional branch_id in the POS request. The native payload legitimately omits it. The check now uses independently read physical stock in the owned branch and the invoice/movement oracle; no sale write was blindly retried.
- The strengthened B02 check encountered a punctuation-encoding mismatch in the POS placeholder. It now matches the observed stable placeholder wording without depending on the ellipsis glyph. This is a locator correction, not a page/data failure.
- Report-generation syntax and evidence-manifest redaction errors were corrected before delivery. Final document, portable-link, SHA-256 and ZIP-integrity checks validate the delivered artifacts; these were reporting-tool issues, not application failures.

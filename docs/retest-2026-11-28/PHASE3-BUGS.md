# NexStock - Remaining findings after production fix retest

Retest: **28 November 2026**, Indian/Mauritius. Production: https://nexstock.stylotech.mu/app; **Nexstock QA Company**.

Source: the three tickets in the 25-26 November report (docs/retest-2026-11-25/REMAINING-BUGS.md). **1 remaining finding(s)** are listed below. Known unpublished Help content is distinguished from software failures. Corrected automation, unverified CI and coverage limits are excluded from confirmed bug counts.

## P3-HELP-001 - 30 - Help Center

### Title

Video guide tab is implemented but no playable guides are published

### Environment

Production https://nexstock.stylotech.mu/app; Nexstock QA Company; Windows/Chromium/Playwright 1.62.1; 1920 x 1080; 28 November 2026. Requirements: F30-d.

### Priority

Medium

### Step-by-step

**Test performed:** NOV28 HELP-001 video guide support and actual playable content

1. Sign in to production and select Nexstock QA Company.
2. Open Help Center and select Video guides.
3. Wait for the catalogue loading indicator to disappear.
4. Inspect the settled catalogue for a playable guide; observe No video guides yet and the absence of a player or walkthrough link.

### Expected Result

At least one accessible playable video guide supports the video-guide requirement.

### Actual Result

**Retest: PARTIAL.** The tab displays No video guides yet and offers no video player or linked walkthrough.

### Attachment

- [Recorded screenshot](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-28/help-4/artifacts/help-nov28-retest.ui-NOV28-a87a6-and-actual-playable-content-phase3-help/P3-HELP-001.png)
- [Retest evidence](C:/Users/amiirah/Documents/Projects/nexstock-testing/blob-report/archive/retest-2026-11-28/help-4/artifacts/help-nov28-retest.ui-NOV28-a87a6-and-actual-playable-content-phase3-help/attachments/video-content-observation-13fbc506c4121af06812394eac706bd72467d4e3.json)

### Comment

Partially implemented: the tab and empty-state support exist. The developer explicitly states the videos are still to be recorded. This is an outstanding content dependency, not a regression in the new player support.

**Reviewed result:** The settled Video guides tab explicitly shows No video guides yet, with no playable media. This remains the acknowledged recording/publishing dependency, not a newly observed software regression. Playback cannot be accepted until content is supplied.

---


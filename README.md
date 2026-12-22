# Sherlock Holmes: The Speckled Band — The Baker Street Cases

**Status** · Five playable chapters. Classroom Mode is a local pilot for author review.

## Run

For reading and play, start the small built-in static server with `npm start` and open `http://127.0.0.1:4173`. Native browser modules require HTTP; opening `index.html` as a `file://` URL is no longer supported. The static site itself still needs no framework, runtime AI, or external service.

For development, install the locked test dependency with `npm ci`, then run the browser regression and architecture checks with `npm test`. Playwright needs a local browser: on Windows the runner uses Google Chrome; on other platforms install Chromium with `npx playwright install chromium`. To select a browser executable explicitly, set `BROWSER_EXECUTABLE` to its full path. `PLAYWRIGHT_MODULE` can point to a separately installed Playwright module. The game makes no external requests.

You can also deploy the contents of this folder as a static site on Netlify. Do not describe this prototype as deployed unless you actually deploy and check it.

## Reading and classroom use

The [book cover](docs/BOOK_COVER_V1_2.md) opens by default. Choose **Open the book** to enter Chapter I or **Continue the investigation** to resume. Select the title in the story header to return to the cover. **Start a new case** asks for confirmation before clearing personal reading progress. Saved school attempts stay separate. Teacher and classroom controls are available on the cover. Direct assignment and attempt links still open their own screens. Existing v3 chapters, notes, separate later saves and optional skips still work. You can revise a reading account even after seeing the ending. An older submission is only the latest known version. It cannot establish when the original idea was written.

1. **Teacher** · In Reading Mode, turn on **Teacher Mode** and open **Classroom Mode**. Give the assignment a title and select the required activities I–IV. The report in V is always required. Choose **Create assignment**. Keep the ID and list. **Copy assignment** includes the instructions and link for Teams. **Copy link** and **Save QR code** share the same student view. **Duplicate assignment** starts a copy with a new ID. Use a shared HTTPS site for other devices. Localhost is only for testing on this computer.
2. **Student** · Open the teacher's link, enter your code without your name and choose **Start assignment**. The assigned work is fixed. The same link and code reopen your latest attempt in this browser profile. With Teacher Mode off, **Classroom Mode** also offers **Independent practice** with all five activities and an optional code. Choose **Start a new school attempt** for practice. Each attempt has its own ID, chapter progress and notebook. Open reached tasks in the checklist or the story. Skipping does not complete assigned work. A student can read the transcript instead of listening.
3. At the door, complete the three choices and report. Include an idea or reason for doubt, two distinct sourced clues, a link, its explanation and an open question. The checks cover structure. Only a teacher evaluates the argument.
4. **Save my original account and open the door** saves the pre-reveal work once. A successful read-back is required before the ending loads. Compare **My original deduction** with **Holmes’s explanation**, then write **My reflection**. A new attempt keeps the old one and offers export first.
5. Use **Preview my PDF** and **Print / Save as PDF**, choose A4, disable browser headers and footers, then submit the file manually through Teams. **Export draft** works before the reveal. A teacher gives up to one point each for a source, a reasoned link, an alternative or counterexample, and a limit on what is known. A wrong hypothesis can earn all four.

Compare the assignment ID, title and required tasks in the PDF with the original Teams message. Anyone can switch on Teacher Mode. A link check catches copying errors but cannot verify authorship. Assignment titles are public. Keep personal details out of them. Older attempts retain their original tasks and show no teacher assignment. See [Teacher Assignment v1.1](docs/TEACHER_ASSIGNMENT_V1_1.md).

### Recovery and privacy

Reopen the same site, port and browser profile. Choose **Classroom Mode** and the saved code and ID. Use one tab per attempt. On a conflict, copy any unsaved text before reloading. If storage is unavailable or full, keep the tab open, export a draft if possible and retry after restoring browser access or freeing space. Do not clear the site's data. Exported PDFs cannot be imported to restore a game.

Use localhost or HTTPS in a current browser with local storage and Web Locks. School submission stops if the browser cannot safely lock and verify a save. Shared profiles expose saved work to other users. Use separate browser profiles on shared devices. There is no account, cloud sync, automatic Teams upload, analytics service or automatic grade. Local storage and PDFs cannot prove authorship or prevent deliberate changes. The story is a static site, so the reveal gate is for normal play.

## Playable book

- The chapter menu and bookmark restore reading progress. Chapter III opens after II, IV after III and V after IV.
- Chapter I opening: Watson's early-morning awakening at Baker Street.
- Two opening responses (limited flavour branching).
- Three individually collectible first impressions.
- Evidence-based deduction challenge with feedback and retry.
- Three dialogue choices to interview Helen Stoner.
- Chapter I cliffhanger with Julia's last words. No solution revealed.
- Complete six-scene Chapter II, with all Watson choices and three retryable deduction activities.
- Automatic, provenance-labelled Chapter II evidence and a read-only Chapter I recap on direct entry.
- Watson's chronological Case File and a separate Evidence Board tab, Teacher Mode, restart, local browser save, responsive layout, reduced-motion support.
- All on-screen learner text is English at approximately B1. Teacher notes are English, too.

- Chapters III–V include room investigations, the night watch, the deduction and reflection. Illustrations, spoken passages and sound effects support text-first play.

## Architecture and verification

The content, progression and presentation modules live under `src/content/`, `src/engine/` and `src/view/`. The case-specific checklist and evidence selection are in `src/content/classroom-case.js`. Attempt isolation and the write-once original are in `src/engine/classroom.js`. The trigger, checklist and A4 printing are in the classroom view modules. Chapter I–II saves keep their existing v3 format. The later chapters retain their own checkpoints.

Run `node --test --test-concurrency=3 "tests/*.test.*"` for the regression suite. On Windows with Chrome, `node tools/check-classroom.mjs` also runs four complete playthroughs and creates anonymous examples in `artifacts/classroom/`. The original game progression, the local pilot and the check results are described in [Classroom Mode review](docs/CLASSROOM_MODE_V1.md).

## Design integrity

The adaptation follows the original 1892 story's opening: Holmes wakes Watson; frightened Helen Stoner appears at Baker Street; a return train ticket and mud on her left sleeve help Holmes reconstruct part of her journey. Dialogue is newly adapted for B1 and does **not** quote the complete original.

Observation -> inference -> question -> testimony. Players are Watson; Holmes is the mentor, not a button that reveals every answer. Branches change information/order/emphasis but do not contradict Conan Doyle's canonical solution.

## Sources / rights

- Arthur Conan Doyle, *The Adventure of the Speckled Band*, *The Strand Magazine*, February 1892. Public-domain original.
- https://www.arthur-conan-doyle.com/wiki/The_Adventure_of_the_Speckled_Band
- https://sherlockholmes.stanford.edu/issue2.html

The existing artwork, voices and sound effects remain unchanged. Production and provenance notes are under `docs/`.

## Working with Codex

For the project workflow, read `AGENTS.md`, then the milestone-specific brief and report. Do not push, merge, or deploy without an explicit request.

See `docs/M01_AUDIT.md` for the M01 audit, changes, validation scope, known gaps, and M02 proposal.

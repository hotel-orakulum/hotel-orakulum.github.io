# Releasing Hotel Orákulum

## Development

Start a short-lived branch in the private development repository from its current main. Check the last public version and commit first. Push small commits as the work progresses. Keep voice production and its credentials in the separate private audio repository. Commit the final game recordings together with the matching index, offline packs and licence notes.

Open a pull request in the private repository. Record the base commit, proposed game version, changes and areas that could not be tested. The Hotel release QA check runs on the proposed merge. It checks the domain, all languages, the audio and a player moving from the old version to the new one on the same origin. On a documentation-only change it rehearses a worker replacement on loopback. A changed cached asset without a new worker version fails that check.

Use an access-controlled preview on a separate origin. Build it from the candidate's runtime files. Keep the public site's CNAME out of the preview host configuration. Never load a real player's data into a test profile. Check the sample and active scene audio on mobile and desktop. Confirm the preview's audience before sharing its URL with the owner. The preview and production do not share browser storage.

## Approval and promotion

Record the owner's approval for the scope of a release. Check both branch heads again. Review any changes since the approval and wait for the required tests. Merge the reviewed private pull request. Only the approved files may be made public. Do not copy private history, secrets, preview URLs, draft clips, test profiles or logs.

In the public game repository, create a release branch from the latest public main. Apply the approved changes and verify the resulting file tree against the reviewed candidate. Include only files intended for publication. Keep the public domain, existing save keys, identifiers and assets used by open copies of the game. If main has changed unexpectedly, reconcile and rerun the tests. Open a release pull request, record the previous commit for rollback and wait for Hotel release QA. Merge only the tested head. Never push directly to main or bypass protection.

## Live checks and recovery

Wait for the Pages deployment. Verify the served worker, scripts, guides, audio indexes, direct clips and pack hashes against the approved release. In disposable browser profiles test a new game, an upgrade, a saved answer, an offline reload and playback. From a clean checkout run python3 _checks/published.py to compare production with that release.

If a release breaks the game, prepare a revert on a fresh branch at current public main. Preserve audio URLs needed by active clients. Use a new worker version if stale caches could interfere. Test the reverse transition with progress from the failed version, then use the same release pull request and verification procedure. Never instruct players to clear site data. Record the recovery in the private development repository before starting the next version.

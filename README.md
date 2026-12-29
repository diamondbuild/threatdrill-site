# threatdrill.app

Landing page + privacy policy for ThreatDrill, hosted on GitHub Pages.
The app itself lives in a separate (private) repository.

## Website investigations

Write original stories for this site only. Keep the app, website and social
campaign separate. Exclude existing and planned stories from the other two
channels, including rewrites that just change the names. Before drafting,
compare the setting, incident, key evidence and decision sequence against
the current app roadmap and campaign register. Keep planning material private.

For each new browser case, use a stable slug in `cases.js`, include feedback
for every option and match the poster order in `index.html`. Add the expected
answers to `_checks/cases.cjs` and run `node _checks/cases.cjs`. Update the
versioned asset URLs together. Check the direct link `/?case=<slug>`, scoring,
replay and next case on narrow and wide screens. Scores stay in page memory.

## Academy and Shorts

Use the public summaries and website questions in `academy.js`. Keep the in-app
question bank private. Run `node _checks/academy.cjs` and `node _checks/cases.cjs`
before deployment. Keep the asset version strings in sync.

Link directly to the series introduction with `/?video=welcome#watch`.
The introduction has a transcript. Each lesson video also has a source
and an associated practice question. Release timestamps
are UTC. The date gate controls the playlist in the visitor’s browser. It does
not restrict access to public media URLs. Check the media delivery URLs when
preparing a new season and keep the original renders backed up.

Week one links with `utm_campaign=week1&utm_content=ep01` through `ep07`
select a released episode and connect the main quiz link to its question.
Test the link before and after the episode time, the transcript and the
billing toggle on a phone. Use the platform reports for viewing behavior
and Apple’s App Analytics web referrer reports for traffic from the domain.
Campaign query strings alone do not attribute an individual install.

## Academy videos

The public player at /academy/ opens the factory lesson by default. Use
/academy/?lesson=cloud-security for a particular case, and add &preview=1
for its vertical cut. The player uses same-origin MP4s and matching WebVTT
files. Each entry in academy/lessons.js links to the appropriate practice
path in academy.js. Keep review materials and production sources private.
Run node _checks/videos.cjs along with the other site checks.

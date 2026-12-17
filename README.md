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

// Original browser investigations. Keep the app library and social scripts separate.
// Each choice contains a label, supporting detail and feedback for that choice.
const webCases = [
  {
    "slug": "no-room-for-mars",
    "title": "No Room for Mars",
    "label": "Star chart",
    "art": "disk",
    "hook": "The planetarium doors open in ten minutes. The show drive has 82 GB free. Why can’t it save one tiny chart of Mars?",
    "takeaway": "Check both free space and file limits. Cap disposable files, then test that essential work still succeeds when the cap is reached.",
    "steps": [
      {
        "question": "What stopped the save?",
        "brief": "At Lantern Dome, the projector reads last night’s sky just fine. Tonight’s chart needs a new file. You check the show account.",
        "evidence": [
          ["Chart size", "12 KB · 82 GB available"],
          ["File count", "20,000 of 20,000 allowed"],
          ["Access", "Create and edit allowed"]
        ],
        "options": [
          ["The file limit", "Every slot is in use.",
            "Even a tiny chart needs a slot. The account has used all 20,000, so it can read old charts but can’t add one."],
          ["The chart size", "The chart needs more space.",
            "The drive has room for 12 KB. Shrinking the chart would still leave you one file over the limit."],
          ["The access rules", "The account can only read.",
            "The account already has permission to create files. Extra rights won’t free a slot."]
        ],
        "best": 0
      },
      {
        "question": "How do you make room safely?",
        "brief": "The operator can pause one job. Keep the original sky charts and the incident log. Only expired previews are cleared for removal.",
        "evidence": [
          ["Preview job", "Saves a new file every second"],
          ["Expired", "4,000 previews · safe to rebuild"],
          ["Sky charts", "One large atlas · required for playback"]
        ],
        "options": [
          ["Compress the atlas", "Keep it as one smaller file.",
            "A smaller atlas still takes one slot. It leaves the file count unchanged and the preview job running."],
          ["Pause previews only", "Stop the stream of new files.",
            "Pausing stops new attempts, but all 20,000 slots are still occupied. Clear expired previews too."],
          ["Pause and clear", "Stop previews and remove expired ones.",
            "Pausing the job keeps it from taking the slots back. Clearing just the expired previews frees 4,000 slots and preserves the charts and log."]
        ],
        "best": 2
      },
      {
        "question": "Which test proves the fix holds?",
        "brief": "Mars lights up the dome. Before tomorrow’s show, the team adds a limit to the preview folder. Test it in a copy of the show system.",
        "evidence": [
          ["New rule", "Keep the latest 500 previews"],
          ["Test start", "500 previews · oldest is #1"],
          ["Goal", "Keep new previews and save a fresh chart"]
        ],
        "options": [
          ["Run A", "501 previews · new chart saved",
            "The chart saved this time, but the folder grew past 500. More previews could fill the account again."],
          ["Run B", "Previews #2–501 · new chart saved",
            "The oldest preview rolled off as the new one arrived. The folder stayed at 500 and the projector saved a new chart."],
          ["Run C", "Previews #1–500 · new preview rejected",
            "Rejecting the next preview keeps the count down but leaves the operator with an old view. Run B keeps the latest 500 and saves a chart."]
        ],
        "best": 1
      }
    ]
  },
  {
    "slug": "inbox-echo",
    "title": "Inbox Echo",
    "label": "Box office",
    "art": "wire",
    "hook": "One fan writes to a theater. A minute later, the box office has 120 messages and the queue is still growing. What keeps it going?",
    "takeaway": "Trace which message triggered the next. Stop the automatic exchange, then check that real customers can still get help.",
    "steps": [
      {
        "question": "What explains the flood?",
        "brief": "Curtain rises in ten minutes. A fan emailed Tickets and Guest Services. Now the same senders appear over and over.",
        "evidence": [
          ["7:50:01", "Tickets · auto-reply #41 to Guest Services"],
          ["7:50:02", "Guest Services · auto-reply #42 to #41"],
          ["7:50:03", "Tickets · auto-reply #43 to #42"]
        ],
        "options": [
          ["One email keeps retrying", "The mail server is resending #41.",
            "Each entry has a new number and replies to the one before it. Two automated replies are triggering each other."],
          ["Fans are writing in", "A crowd is asking for tickets.",
            "The senders alternate between the two desks. Each new message is an automated answer to the previous one."],
          ["Two mailboxes are in a loop", "Each desk answers the other.",
            "The message numbers form a chain. Each automatic reply triggers the other desk’s next reply."]
        ],
        "best": 2
      },
      {
        "question": "How do you break the loop?",
        "brief": "You can change the ticket desk’s rules. Fans still need to reach staff about tonight’s show.",
        "evidence": [
          ["Ticket rule", "Send a receipt for every email"],
          ["Guest rule", "Reply to every incoming message"],
          ["Staff", "Two people can answer manually"]
        ],
        "options": [
          ["Pause automatic receipts", "Keep incoming mail open for staff.",
            "Stopping one automatic sender breaks the chain. Staff can still receive and answer real requests."],
          ["Mute the inbox alerts", "Let staff work without the noise.",
            "Muting the alerts hides the noise while new mail keeps piling up. Pause the automatic ticket replies."],
          ["Block the fan’s address", "Keep both desk rules active.",
            "The fan sent the first message. The two desks now keep the loop alive on their own. Pause one automatic sender."]
        ],
        "best": 0
      },
      {
        "question": "Which test passes?",
        "brief": "You’ve changed the ticket rule. It should send one receipt for a fan’s email and stay silent for an automatic reply. Both messages must reach staff.",
        "evidence": [
          ["Test A", "Both arrive · 0 receipts"],
          ["Test B", "Both arrive · only the fan gets a receipt"],
          ["Test C", "Both arrive · each gets a receipt"]
        ],
        "options": [
          ["Test A", "No receipts went out.",
            "The loop stopped, but the fan lost their receipt. Test B confirms that both parts of the rule work."],
          ["Test B", "Only the fan gets a receipt.",
            "Staff receive both messages. The fan gets a receipt, and the automatic message gets no answer to keep the loop going."],
          ["Test C", "Every message gets a receipt.",
            "Answering the automatic message could restart the loop. Only B keeps the useful receipt without replying to the other desk."]
        ],
        "best": 1
      }
    ]
  },
  {
    "slug": "the-third-key",
    "title": "The Third Key",
    "label": "Car keys",
    "art": "key",
    "hook": "The dealer handed over both keys to a used car. The previous owner calls to say they can still see where it’s parked. What did the dealer miss?",
    "takeaway": "Physical keys, paired phones and remote accounts can be managed separately. Verify the old access is gone and the new owner’s access works.",
    "steps": [
      {
        "question": "Which record explains the call?",
        "brief": "You’re at a dealership. The buyer has both key fobs and the dashboard has been wiped. Check the transfer report for this car.",
        "evidence": [
          ["Key fobs", "2 of 2 delivered"],
          ["Bluetooth", "No phones paired"],
          ["Car service", "Former owner · live location enabled"]
        ],
        "options": [
          ["The remote account", "The old owner still has map access.",
            "The car service still lists the former owner as a live location viewer. The dashboard reset only cleared local data."],
          ["The Bluetooth list", "The old phone must be nearby.",
            "There are no paired phones. The car service gives the former owner remote access to the map."],
          ["The second fob", "Someone may have kept a key.",
            "Both fobs are accounted for. The remote service still authorizes the former owner to see the car."]
        ],
        "best": 0
      },
      {
        "question": "What would end that access?",
        "brief": "The buyer has verified ownership and wants to keep the car’s connected features. The dealer has three options.",
        "evidence": [
          ["Dashboard", "Clears local contacts and trips"],
          ["Key desk", "Replaces physical fobs"],
          ["Owner desk", "Transfers service and revokes old access"]
        ],
        "options": [
          ["Reset the dashboard", "Erase the trip history again.",
            "The dashboard was already cleared. Only the owner desk can remove the former owner’s remote access here."],
          ["Transfer the service", "Have the owner desk revoke the old access.",
            "The owner desk can transfer the car to the verified buyer and remove the former owner’s remote permissions."],
          ["Issue new fobs", "Replace both physical keys.",
            "New fobs change physical access. The old account would still have the map until the owner desk revokes it."]
        ],
        "best": 1
      },
      {
        "question": "Which result closes the case?",
        "brief": "The dealer’s service runs an access check for this car. The buyer needs a working live map, and the old account must be denied.",
        "evidence": [
          ["Report A", "Buyer allowed · old account untested"],
          ["Report B", "Both requests timed out"],
          ["Report C", "Buyer allowed · old account denied"]
        ],
        "options": [
          ["Report A", "The new owner is connected.",
            "The new account works, but the former owner’s access is still untested. Report C checks both."],
          ["Report B", "The old account got no location.",
            "A timeout could be an outage. It leaves both permissions in doubt. Report C shows a definite denial and a working map."],
          ["Report C", "The service checked both accounts.",
            "The dealer’s test confirms that the buyer can use the map and the former account is denied for this car."]
        ],
        "best": 2
      }
    ]
  }
];

const videoLessons = [
  {
    "key": "Cloud-Security",
    "name": "Cloud security",
    "title": "Who can read payroll?",
    "desc": "Follow the shared link past its intended recipient.",
    "color": "#77dfff",
    "length": [
      "1:15",
      "0:24"
    ],
    "chapters": [
      [
        [
          0,
          "The payroll file"
        ],
        [
          6.426,
          "General access"
        ],
        [
          14.301,
          "Viewer permissions"
        ],
        [
          20.983,
          "Your call"
        ],
        [
          29.324,
          "Who gets in"
        ],
        [
          38.089,
          "Restrict access"
        ],
        [
          48.887,
          "Other permissions"
        ],
        [
          56.012,
          "Test the link again"
        ],
        [
          66.007,
          "Final checks"
        ]
      ],
      [
        [
          0,
          "The payroll file"
        ],
        [
          6.402,
          "Sharing settings"
        ],
        [
          11.537,
          "Who gets in"
        ],
        [
          13.987,
          "Restrict access"
        ]
      ]
    ],
    "source": "Google Drive Help • Share and manage access to files and folders",
    "url": "https://support.google.com/drive/answer/7166529?hl=en",
    "practice": "cloud-iam",
    "transcripts": [
      [
        "Maya sends Sam a link to the payroll file. Sam forwards it to Lee. Can Lee see everyone’s salary?",
        "Lee never got an invitation from Maya. But look at General access in Google Drive. It says, “Anyone with the link.”",
        "Right below that, Maya picked Viewer. A viewer can’t edit the numbers. What about reading them?",
        "Your call. A. Lee can read the file. Or B. Only Sam can. Pick one.",
        "The answer is A. Anyone with the link includes Lee. The audience decides who gets in. The role decides what they can do.",
        "Here’s how Maya narrows the audience. Open Share. Under General access, choose Restricted. Save the change. Then give Sam the access he needs.",
        "Check the list, too. Is Lee named directly? Could a group or a shared folder already give Lee access?",
        "One more test. Maya confirms Lee has no other access. Sam forwards the same link again. Can Lee open the original?",
        "No. Lee would need permission. Before you send a sensitive file, check two things. Who can open it? And what can they do?"
      ],
      [
        "Maya sends Sam a link to the payroll file. Sam forwards it to Lee. Can Lee see everyone’s salary?",
        "But look at General access in Google Drive. It says, “Anyone with the link.”",
        "Anyone with the link includes Lee.",
        "Open Share. Under General access, choose Restricted. Save the change. Then give Sam the access he needs."
      ]
    ]
  },
  {
    "key": "IS-Audit",
    "name": "IS audit",
    "title": "Was the account still active?",
    "desc": "Track one account across a support ticket and a change log.",
    "color": "#ff9b76",
    "length": [
      "1:16",
      "0:28"
    ],
    "chapters": [
      [
        [
          0,
          "The departure"
        ],
        [
          7.249,
          "The ticket"
        ],
        [
          14.925,
          "The account report"
        ],
        [
          22.876,
          "Choose a record"
        ],
        [
          30.942,
          "Read the log"
        ],
        [
          40.337,
          "Measure the delay"
        ],
        [
          49.161,
          "Check for use"
        ],
        [
          56.661,
          "Check all departures"
        ],
        [
          66.722,
          "Report the finding"
        ]
      ],
      [
        [
          0,
          "The departure"
        ],
        [
          4.154,
          "The ticket"
        ],
        [
          10.488,
          "The account report"
        ],
        [
          15.001,
          "The change log"
        ],
        [
          20.234,
          "Measure the delay"
        ]
      ]
    ],
    "source": "NIST SP 800-53A Rev. 5 • PS-04, Personnel Termination",
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53Ar5.pdf#page=416",
    "practice": "audit-process",
    "transcripts": [
      [
        "Jordan left the company at noon on Friday. Was the account still active? Maya has to prove when access ended.",
        "Here’s the first record. A ticket to disable Jordan’s account, closed at 11:59. Would you sign off on that?",
        "Look at the account report from 12:15. It still says enabled. The ticket and the system tell different stories.",
        "Which would you check next? A. The ticket subject. Or B. The account change log?",
        "B. Check the change log. Match Jordan’s account ID and the time zone. There’s the disable event, Friday at two in the afternoon.",
        "The company requires access to end at departure. Noon to two means the account stayed enabled for two hours beyond policy.",
        "Does that prove Jordan signed in? No. To check for activity during those two hours, Maya needs the sign-in records.",
        "Now try it across the team. Start with Friday’s departure list. Match each person to the account records. Flag missing or late changes.",
        "Report what the records show. The ticket closed early, and the account was disabled late. After the team fixes the process, test it again."
      ],
      [
        "Jordan left the company at noon on Friday. Was the account still active?",
        "A ticket to disable Jordan’s account, closed at 11:59. Would you sign off on that?",
        "Look at the account report from 12:15. It still says enabled.",
        "Check the change log. There’s the disable event, Friday at two in the afternoon.",
        "Noon to two means the account stayed enabled for two hours beyond policy."
      ]
    ]
  },
  {
    "key": "OT-Security",
    "name": "OT security",
    "title": "Would you restart this computer?",
    "desc": "Follow the signal from a running packaging line to its operator’s screen.",
    "color": "#ffce49",
    "length": [
      "1:13",
      "0:26"
    ],
    "chapters": [
      [
        [
          0,
          "The restart prompt"
        ],
        [
          7.125,
          "Follow the signal"
        ],
        [
          15.325,
          "The maintenance window"
        ],
        [
          22.885,
          "Make the call"
        ],
        [
          31.365,
          "Check with operations"
        ],
        [
          40.515,
          "Cover the alarms"
        ],
        [
          47.085,
          "Plan the update"
        ],
        [
          55.205,
          "Read the display"
        ],
        [
          63.445,
          "Verify the readings"
        ]
      ],
      [
        [
          0,
          "The restart prompt"
        ],
        [
          7.1,
          "The alarm"
        ],
        [
          10.156,
          "Make the call"
        ],
        [
          18.806,
          "The answer"
        ]
      ]
    ],
    "source": "NIST SP 800-82 Rev. 3 • Guide to Operational Technology (OT) Security",
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-82r3.pdf#page=94",
    "practice": "ot-incident-response",
    "transcripts": [
      [
        "Would you restart this computer? Maya sees an update prompt. Across the room, a packaging line is still running.",
        "Trace the connection. This screen shows the operator what’s happening on the line. During a restart, an alarm could go unseen.",
        "The update is due today. The line is running normally, there’s no emergency, and nobody has approved a maintenance window.",
        "What should Maya do? A. Restart on her own. Or B. Call operations first?",
        "B. Call the operator on duty. Follow the site’s change procedure. The team needs to check the safety impact before anyone restarts.",
        "Here’s the question to ask. While this screen is down, how will the operator see live readings and alarms?",
        "The site team tests the update, agrees on a recovery plan, and arranges an approved time for qualified staff to do the work.",
        "After the authorized restart, the screen lights up. But the readings are frozen. Would you close the job?",
        "No. The operator needs to confirm the readings are live and accurate. If a check fails, escalate it under the site’s safety procedure."
      ],
      [
        "Would you restart this computer? Maya sees an update prompt. Across the room, a packaging line is still running.",
        "During a restart, an alarm could go unseen.",
        "What should Maya do? A. Restart on her own. Or B. Call operations first?",
        "B. Call the operator on duty. Follow the site’s change procedure."
      ]
    ]
  },
  {
    "key": "Risk-Governance",
    "name": "Risk governance",
    "title": "Is the $50,000 fix worth it?",
    "desc": "Compare the cost of a safeguard with the expected cost of a loss.",
    "color": "#83e4bb",
    "length": [
      "1:18",
      "0:29"
    ],
    "chapters": [
      [
        [
          0,
          "The proposed fix"
        ],
        [
          8.395,
          "Estimate the chance"
        ],
        [
          15.505,
          "Expected loss"
        ],
        [
          24.275,
          "Interpret the number"
        ],
        [
          32.955,
          "Two outcomes"
        ],
        [
          41.895,
          "After the fix"
        ],
        [
          50.755,
          "Compare costs"
        ],
        [
          59.025,
          "Test the assumptions"
        ],
        [
          68.075,
          "Make a decision"
        ]
      ],
      [
        [
          0,
          "The proposed fix"
        ],
        [
          5.36,
          "The loss estimate"
        ],
        [
          11.354,
          "After the fix"
        ],
        [
          18.224,
          "Compare costs"
        ]
      ]
    ],
    "source": "NIST IR 8286B-upd1 • Prioritizing Cybersecurity Risk for Enterprise Risk Management",
    "url": "https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8286B-upd1.pdf#page=34",
    "practice": "grc-third-party-compliance",
    "transcripts": [
      [
        "Would you spend $50,000 to prevent a possible million-dollar loss? Maya wants one more number before she decides.",
        "How likely is that loss over the next year? Let’s assume it can happen once, and the fix lasts one year.",
        "Say the chance is 10%. Multiply that by a million dollars. The expected loss for the year is $100,000.",
        "What does that number mean? A. A guaranteed bill. Or B. A long-run average?",
        "B. It’s an average. In this example, most years cost nothing. In a loss year, the company takes the full million-dollar hit.",
        "Suppose the fix lowers the chance to 2%. The possible loss stays the same. Now the expected loss is $20,000.",
        "Add the $50,000 for the fix. That’s $70,000 in total expected cost, $30,000 less than doing nothing.",
        "Would you approve it? Check how reliable those estimates are. Could the business survive a million-dollar loss if it still happened?",
        "On these assumptions, the fix looks worthwhile. Write down the assumptions, name the risk owner, and get the decision from someone with authority."
      ],
      [
        "Would you spend $50,000 to prevent a possible million-dollar loss?",
        "Say the chance is 10%. The expected loss for the year is $100,000.",
        "Suppose the fix lowers the chance to 2%. Now the expected loss is $20,000.",
        "Add the $50,000 for the fix. That’s $70,000 in total expected cost, $30,000 less than doing nothing."
      ]
    ]
  },
  {
    "key": "Security-Leadership",
    "name": "Security leadership",
    "title": "Checkout is down. Is it a breach?",
    "desc": "Compare the outage with a security alert and decide what customers should hear.",
    "color": "#c9b5ff",
    "length": [
      "1:17",
      "0:23"
    ],
    "chapters": [
      [
        [
          0,
          "Two events"
        ],
        [
          7.053,
          "Competing claims"
        ],
        [
          15.406,
          "The incident lead"
        ],
        [
          22.847,
          "Your first move"
        ],
        [
          31.57,
          "Assign roles"
        ],
        [
          40.484,
          "Sort the evidence"
        ],
        [
          49.376,
          "The first notice"
        ],
        [
          59.023,
          "The deadline"
        ],
        [
          66.599,
          "Send an update"
        ]
      ],
      [
        [
          0,
          "Two events"
        ],
        [
          7.01,
          "Sort the evidence"
        ],
        [
          15.79,
          "Customer update"
        ]
      ]
    ],
    "source": "NIST SP 800-61 Rev. 3 • RS.CO-02, Incident Reporting and Communication",
    "url": "https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf#page=38",
    "practice": "cissp-asset-security",
    "transcripts": [
      [
        "Checkout just went down. A security alert arrived at the same time. Would you tell customers there’s been a breach?",
        "Support says it’s an outage. Sales is calling it a breach. Maya knows customers can’t pay. She doesn’t yet know why.",
        "The response plan names Alex as incident lead, with Jo as backup. Alex is on duty and answers the call.",
        "What should Maya do first? A. Announce a breach. Or B. Activate the response plan?",
        "B. Activate the plan. Alex brings the team together and assigns roles. Maya records each decision, who made it, and when.",
        "Separate facts from guesses. Checkout is down. The cause is unknown. The security team investigates whether the alert is connected.",
        "Give support one approved message. “Checkout is unavailable. We’re investigating. We’ll update you at 3:15.” Send it through the approved channel.",
        "It’s 3:15. There’s still no confirmed cause. Do you wait for an answer, or send an update?",
        "Keep the promise. Confirm what’s still affected, share what you know, and set the next update time. You can be clear even when the cause is uncertain."
      ],
      [
        "Checkout just went down. A security alert arrived at the same time. Would you tell customers there’s been a breach?",
        "Separate facts from guesses. Checkout is down. The cause is unknown. The security team investigates whether the alert is connected.",
        "“Checkout is unavailable. We’re investigating. We’ll update you at 3:15.”"
      ]
    ]
  }
];

// Short browser previews of three fictional ThreatDrill investigations.
const previews = [
  {
    title: "The Last Good Backup", art: "disk",
    takeaway: "A recent backup is useful only if you can read it and account for what changed.",
    steps: [
      {
        question: "Which backup would you trust?",
        brief: "A ferry boards in 20 minutes, but its booking system is down. You need a backup that passed a lookup test. The crew has time to check 12 later receipts.",
        options: [
          ["Yesterday · 6 PM", "Lookup passed. 112 later receipts."],
          ["Today · 6 AM", "Lookup passed. 8 later receipts."],
          ["Today · 7 AM", "Copy complete. Lookup pending. 1 later receipt."]
        ],
        best: 1,
        feedback: "The 6 AM copy passed the lookup test and leaves only eight receipts to check. The latest copy hasn’t passed that test yet."
      },
      {
        question: "How many bookings should you add?",
        brief: "The 6 AM ledger ends at receipt 450. The cashier gives you the next eight receipts.",
        evidence: [["Receipts", "451 through 458"], ["Journal", "454 voided before payment"]],
        options: [["Eight bookings", "Enter every receipt in sequence."], ["Seven bookings", "Keep the void in the journal and skip 454."]],
        best: 1,
        feedback: "Receipt 454 was voided. Counting it would assign a seat to a booking that never went through."
      },
      {
        question: "Can the desk reopen sales?",
        brief: "All seven bookings now match. Reopening requires a successful test booking and a signed release from dispatch.",
        evidence: [["Test booking", "Found at the gate"], ["Dispatch", "Awaiting signature"]],
        options: [["Wait for dispatch", "Keep manual service until dispatch signs."], ["Reopen now", "The lookup worked and the count matches."]],
        best: 0,
        feedback: "The test proves the ledger works. Dispatch still has to sign off before the desk can resume sales."
      }
    ]
  },
  {
    title: "The Friday Wire", art: "wire",
    takeaway: "Check the sender letter by letter. Verify payment changes using contact information already on file.",
    steps: [
      {
        question: "Which field looks off?",
        brief: "It’s 4:42 on Friday. A supplier emails new bank details. Compare the message with the supplier’s usual domain.",
        evidence: [["On file", "northline.example"]],
        options: [["From", "billing@northlane.example"], ["Reply to", "office@northline.example"], ["Subject", "New payment details"]],
        best: 0,
        feedback: "The From address uses northlane with an “a”. The supplier uses northline with an “i”. That one letter changes who controls the domain."
      },
      {
        question: "What can you prove?",
        brief: "Finance shares two events from its payment system. Which update can you support?",
        evidence: [["16:38", "Supplier change requested"], ["16:47", "Review pending. No transfer status."]],
        options: [["Payment went through", "A request means funds moved."], ["Review is pending", "There’s no confirmation of payment."]],
        best: 1,
        feedback: "The log confirms a change request. Finance needs a transaction record to establish whether any money moved."
      },
      {
        question: "What goes in your handoff?",
        brief: "The sender differs from the supplier on file. Finance is reviewing the request and payment status is still unknown.",
        options: [["Flag a pending change", "Have Finance check transfers and call the supplier using the number on file."], ["Report a confirmed loss", "Begin recovery because the sender looks suspicious."]],
        best: 0,
        feedback: "The next team needs the mismatch, the unanswered question, and a safe way to verify it. A confirmed loss would overstate the evidence."
      }
    ]
  },
  {
    title: "After Hours", art: "key",
    takeaway: "Permission to enter, an open door, and proof of who entered are three different things.",
    steps: [
      {
        question: "When did the door open?",
        brief: "A late-night alert comes in from the archive. The badge reader logs permission. A separate sensor records the door moving.",
        options: [["21:12 · Badge", "Access requested"], ["21:13 · Badge", "Access granted"], ["21:14 · Sensor", "Archive door opened"]],
        best: 2,
        feedback: "The door sensor confirms movement at 21:14. A badge can be approved even if the door stays closed."
      },
      {
        question: "Who went inside?",
        brief: "A cleaner was scheduled to work in the archive that night. You have two more records.",
        evidence: [["Roster", "A. Kim, 21:00 to 22:00"], ["Badge desk", "Temporary pass, holder unknown"]],
        options: [["Identity is unconfirmed", "No record connects the pass to a person."], ["A. Kim entered", "The cleaner was scheduled to work."]],
        best: 0,
        feedback: "The roster shows who was scheduled. To identify the pass holder, check the sign-out register."
      },
      {
        question: "What should the morning team do?",
        brief: "The archive holds sensitive files. The door opened, but nobody has checked the inventory yet.",
        options: [["Report a theft", "Say the scheduled cleaner removed files."], ["Request two checks", "Ask Facilities to check the pass holder and Records to count the files."]],
        best: 1,
        feedback: "An open door doesn’t establish who went in or whether files are missing. Give each question to the team that can answer it."
      }
    ]
  }
];

// Original browser investigations. Keep the app library and social scripts separate.
// Each choice contains a label, supporting detail and feedback for that choice.
const webCases = [
  {
    "slug": "off-the-map",
    "title": "Off the Map",
    "label": "Nest photo",
    "art": "disk",
    "hook": "A wildlife team hands you a drive of eagle photos. One picture could lead strangers straight to the nest. Can you spot the giveaway?",
    "takeaway": "Check both the picture and the data inside the file. Then open the public download to see exactly what a visitor gets.",
    "steps": [
      {
        "question": "Where is the map pin coming from?",
        "brief": "You’re editing a rescue center newsletter. You removed the place name, but the draft still puts a map pin beside the nest.",
        "evidence": [
          ["Caption", "An eaglet takes its first flight"],
          ["File details", "GPS coordinates recorded"],
          ["Filename", "flight-17.jpg"]
        ],
        "options": [
          ["The filename", "The number might mark a trail.",
            "A sequence number alone can’t place the pin. The file details contain the GPS coordinates for that spot."],
          ["The file details", "The camera saved a location.",
            "The camera stored coordinates inside the photo. Changing the caption leaves that location data in place."],
          ["The caption", "The bird species might give it away.",
            "The text mentions a bird, but the file itself contains an exact location. That’s enough to place the pin."]
        ],
        "best": 1
      },
      {
        "question": "Which photo can go in the draft?",
        "brief": "The editor needs a photo with no coordinates and no visible clue to the trail. Keep the original in the private archive.",
        "evidence": [
          ["Copy A", "GPS removed · trail sign visible"],
          ["Copy B", "GPS saved · close crop"],
          ["Copy C", "GPS removed · close crop, sky only behind the bird"]
        ],
        "options": [
          ["Copy A", "The map pin is gone.",
            "The sign still identifies the trail. Copy C removes the coordinates and leaves only sky behind the bird."],
          ["Copy B", "The sign is out of frame.",
            "The crop hides the sign, but B still contains the GPS data. C passes both checks."],
          ["Copy C", "Both location clues are gone.",
            "C has no coordinates or recognizable landmark. The private original can still serve the research team."]
        ],
        "best": 2
      },
      {
        "question": "Is it safe to publish?",
        "brief": "Copy C looks perfect on the page. A final check of the draft turns up two different files.",
        "evidence": [
          ["Page image", "Copy C · no GPS"],
          ["Download", "Original · GPS present"]
        ],
        "options": [
          ["Fix the download first", "Point it to C and test as a visitor.",
            "A visitor could download the original and read its coordinates. Test the actual download after switching it to C."],
          ["Publish the page", "The photo on screen passed.",
            "The download still exposes the nest. Point it to C and inspect the file a visitor receives."],
          ["Rename the original", "Remove its archive number.",
            "A new filename leaves GPS data intact. Serve C for both the page and the download, then verify both."]
        ],
        "best": 0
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

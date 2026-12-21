// Public course summaries and original practice questions. No app answer bank.
const courseGuide = {
  "paths": [
    {
      "path": "Security Fundamentals",
      "id": "auth-mfa",
      "q": "Which sign-in uses two different factors?",
      "choices": [
        "A password and a PIN",
        "A password and a physical security key"
      ],
      "answer": 1,
      "why": [
        "A password and a PIN both come from memory. A physical key adds a second kind of proof, something you have.",
        "The password proves knowledge. The key proves possession. Two prompts alone don’t guarantee two factors."
      ]
    },
    {
      "path": "SOC Analyst Foundations",
      "id": "logs-detection",
      "q": "A laptop and a server disagree about when a file was opened. What should you check first?",
      "choices": [
        "Time zones and clock accuracy",
        "Which record was collected last"
      ],
      "answer": 0,
      "why": [
        "Put both timestamps on the same clock before you decide what happened first. Preserve the original records.",
        "Collection order can differ from event order. Compare clock settings and normalize the timestamps first."
      ]
    },
    {
      "path": "Network & Infrastructure Security",
      "id": "net-architecture",
      "q": "A firewall allows replies to connections you start. Can a fake shop still load?",
      "choices": [
        "Yes, the reply can match an open connection",
        "No, the firewall approves every store"
      ],
      "answer": 0,
      "why": [
        "A matching response tells you about the connection. You still need to verify the store.",
        "A firewall rule can allow the response even if the shop is dishonest. Check the destination before you pay."
      ]
    },
    {
      "path": "Cloud Security Foundations",
      "id": "cloud-iam",
      "q": "A reporting tool needs to read one folder. Which grant fits the job?",
      "choices": [
        "Editor access to the whole drive",
        "Read access to that folder"
      ],
      "answer": 1,
      "why": [
        "Editing the whole drive exposes unrelated files and allows changes. Narrow the permission to the folder and task.",
        "Read-only access to the relevant folder covers the task and limits the damage if the account is misused."
      ]
    },
    {
      "path": "Web & Application Security",
      "id": "appsec-injection-access",
      "q": "The app hides a private report from its menu. Where should the permission check happen?",
      "choices": [
        "Only when the menu opens",
        "On the server for every report request"
      ],
      "answer": 1,
      "why": [
        "Hiding a link changes the menu. The server must still check the requester’s access to that report.",
        "The server can check both the signed-in user and the specific report before returning private data."
      ]
    },
    {
      "path": "Security Governance & Risk",
      "id": "grc-third-party-compliance",
      "q": "A vendor will store employee records. Which evidence helps you assess risk?",
      "choices": [
        "An audit covering the service you’ll use",
        "A security badge on the home page"
      ],
      "answer": 0,
      "why": [
        "Read the scope, dates and exceptions. A report is useful only when it covers the service that will hold your data.",
        "A badge leaves out scope and exceptions. Ask for current evidence that covers the specific service."
      ]
    },
    {
      "path": "Industrial / OT Security",
      "id": "ot-incident-response",
      "q": "A warning appears on a live production line. What comes first?",
      "choices": [
        "Restart the controller immediately",
        "Coordinate with the operator under the safety plan"
      ],
      "answer": 1,
      "why": [
        "An unplanned restart can affect the physical process. Start with the site’s safety procedure and the person responsible for the line.",
        "The operator knows the current process state. Follow the site’s safety plan before taking an action that could affect equipment."
      ]
    },
    {
      "path": "AI & LLM Security",
      "id": "ai-assistants-at-work",
      "q": "You need a summary of a confidential client note. What is the safer starting point?",
      "choices": [
        "Paste the full record into any private chat",
        "Use an approved tool and minimize sensitive details"
      ],
      "answer": 1,
      "why": [
        "A private window does not determine a service’s data rules. Use an approved workflow and remove unnecessary details.",
        "Check the rules for this data and this tool. Include only information the summary needs."
      ]
    },
    {
      "path": "Security Leadership & Architecture",
      "id": "cissp-asset-security",
      "q": "A project has ended. Who should decide how long its records are kept?",
      "choices": [
        "The data owner using the retention policy",
        "The technician with the most storage"
      ],
      "answer": 0,
      "why": [
        "The owner can apply retention requirements and check for a legal hold before approving disposal.",
        "Storage capacity cannot determine retention. The owner follows policy, legal requirements and any preservation orders."
      ]
    },
    {
      "path": "IS Audit & Assurance",
      "id": "audit-process",
      "q": "How would you test whether quarterly access reviews actually happened?",
      "choices": [
        "Sample dated decisions and follow-up actions",
        "Read the policy that requires a review"
      ],
      "answer": 0,
      "why": [
        "Dated decisions and follow-up records show whether the control operated during the period you are testing.",
        "A policy describes the intended control. Inspect a sample of dated decisions to see whether staff carried it out."
      ]
    }
  ],
  "lessons": [
    {
      "id": "auth-mfa",
      "title": "Authentication & MFA",
      "level": "Beginner",
      "minutes": 14,
      "path": "Security Fundamentals",
      "goal": "Separate proof of identity from permission to act. Recognize when two login steps use the same factor."
    },
    {
      "id": "threat-landscape",
      "title": "The threat landscape",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Compare criminal, insider and state-backed threats by motive, access and likely impact."
    },
    {
      "id": "passwords-credentials",
      "title": "Passwords & credential security",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Explain why password reuse puts other accounts at risk and choose a safer sign-in routine."
    },
    {
      "id": "encryption-basics",
      "title": "Encryption basics",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Follow a message from plaintext to ciphertext and explain which key restores it."
    },
    {
      "id": "social-engineering",
      "title": "Social engineering",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Spot the pressure in an unexpected request and verify it through a trusted contact."
    },
    {
      "id": "ot-purdue",
      "title": "The Purdue Model & shop-floor networks",
      "level": "Intermediate",
      "minutes": 18,
      "path": "Industrial / OT Security",
      "goal": "Place workstations, controllers and business systems in the right network zones."
    },
    {
      "id": "threat-hunting-intro",
      "title": "Threat hunting fundamentals",
      "level": "Intermediate",
      "minutes": 20,
      "path": "SOC Analyst Foundations",
      "goal": "Turn a suspicion into a testable hypothesis and decide what evidence would disprove it."
    },
    {
      "id": "soc-operations",
      "title": "Inside the SOC",
      "level": "Intermediate",
      "minutes": 13,
      "path": "SOC Analyst Foundations",
      "goal": "Follow an alert from the queue to a documented decision to close or escalate it."
    },
    {
      "id": "logs-detection",
      "title": "Logs, telemetry & detections",
      "level": "Intermediate",
      "minutes": 14,
      "path": "SOC Analyst Foundations",
      "goal": "Build a timeline from sign-in and device records, then identify gaps in the evidence."
    },
    {
      "id": "incident-response",
      "title": "Incident response lifecycle",
      "level": "Intermediate",
      "minutes": 15,
      "path": "SOC Analyst Foundations",
      "goal": "Decide what to contain first, how to preserve evidence and when to restore service."
    },
    {
      "id": "ics-components",
      "title": "ICS building blocks: PLC, HMI & SCADA",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Industrial / OT Security",
      "goal": "Trace what happens between a sensor, a controller and the operator’s display."
    },
    {
      "id": "ot-segmentation",
      "title": "Defending OT: segmentation & access",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Industrial / OT Security",
      "goal": "Decide how to separate plant equipment from business systems and constrain remote access."
    },
    {
      "id": "ot-incident-response",
      "title": "OT incident response & safety",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Industrial / OT Security",
      "goal": "Coordinate with plant operators before acting on an alert that could affect physical safety."
    },
    {
      "id": "cloud-shared-responsibility",
      "title": "Cloud security & the shared responsibility model",
      "level": "Intermediate",
      "minutes": 12,
      "path": "Cloud Security Foundations",
      "goal": "Assign update and access responsibilities to the right team for each cloud service model."
    },
    {
      "id": "cloud-iam",
      "title": "Identity & access in the cloud (IAM)",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Cloud Security Foundations",
      "goal": "Reduce an overpowered role to the permissions its task actually needs."
    },
    {
      "id": "cloud-data-protection",
      "title": "Protecting cloud data & storage",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Cloud Security Foundations",
      "goal": "Identify unintended access to a storage bucket and choose safeguards for sensitive files."
    },
    {
      "id": "cloud-posture-monitoring",
      "title": "Misconfiguration, posture & monitoring",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Cloud Security Foundations",
      "goal": "Use a configuration change and an audit record to explain a new exposure."
    },
    {
      "id": "appsec-intro",
      "title": "How web apps get attacked",
      "level": "Intermediate",
      "minutes": 12,
      "path": "Web & Application Security",
      "goal": "Trace a request from browser to server and identify where the application must check trust."
    },
    {
      "id": "appsec-injection-access",
      "title": "Injection & broken access control",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Web & Application Security",
      "goal": "Recognize a missing ownership check and distinguish it from unsafe input handling."
    },
    {
      "id": "appsec-auth-crypto",
      "title": "Authentication, session & cryptographic failures",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Web & Application Security",
      "goal": "Evaluate a session’s lifetime and how an app protects data in transit and at rest."
    },
    {
      "id": "appsec-misconfig-components",
      "title": "Security misconfiguration, vulnerable components & SSRF",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Web & Application Security",
      "goal": "Prioritize risky default settings, outdated components and untrusted requests from a server."
    },
    {
      "id": "grc-governance",
      "title": "Governance: policies, standards & change",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Security Governance & Risk",
      "goal": "Match a policy to an enforceable standard and decide who should approve an exception."
    },
    {
      "id": "grc-risk-management",
      "title": "Risk: assessment, analysis & appetite",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Security Governance & Risk",
      "goal": "Compare the likelihood and impact of two risks and recommend a response."
    },
    {
      "id": "grc-third-party-compliance",
      "title": "Third-party risk, compliance & privacy",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Security Governance & Risk",
      "goal": "Decide what evidence to request before trusting a vendor with sensitive data."
    },
    {
      "id": "grc-audits-testing",
      "title": "Audits, assessments & awareness",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Security Governance & Risk",
      "goal": "Choose evidence that shows whether a control actually worked during the review period."
    },
    {
      "id": "net-architecture",
      "title": "Network security architecture",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Network & Infrastructure Security",
      "goal": "Follow a network connection through a firewall and explain what a VPN protects."
    },
    {
      "id": "net-hardening-baselines",
      "title": "Hardening & secure baselines",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Network & Infrastructure Security",
      "goal": "Compare a device with an approved baseline and identify changes worth investigating."
    },
    {
      "id": "net-enterprise-stack",
      "title": "The enterprise security stack",
      "level": "Intermediate",
      "minutes": 14,
      "path": "Network & Infrastructure Security",
      "goal": "Decide which security tool could answer a specific question about a suspicious connection."
    },
    {
      "id": "net-resilience-recovery",
      "title": "Resilience & recovery",
      "level": "Intermediate",
      "minutes": 13,
      "path": "Network & Infrastructure Security",
      "goal": "Choose recovery targets and verify that a backup can restore a working service."
    },
    {
      "id": "sec-controls-zero-trust",
      "title": "Security controls & zero trust",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Identify preventive, detective and corrective controls and decide when to recheck access."
    },
    {
      "id": "pki-certificates",
      "title": "PKI & certificates in practice",
      "level": "Beginner",
      "minutes": 13,
      "path": "Security Fundamentals",
      "goal": "Explain how a certificate connects a public key to an identity and why trust can fail."
    },
    {
      "id": "vulnerability-management",
      "title": "Vulnerability management",
      "level": "Intermediate",
      "minutes": 14,
      "path": "SOC Analyst Foundations",
      "goal": "Prioritize fixes by exposure and impact, then verify that the affected version is gone."
    },
    {
      "id": "malware-iocs",
      "title": "Malware & indicators of compromise",
      "level": "Intermediate",
      "minutes": 13,
      "path": "SOC Analyst Foundations",
      "goal": "Recognize common malware behavior and decide how much confidence to place in a single indicator."
    },
    {
      "id": "cissp-risk-management",
      "title": "Security & risk management",
      "level": "Expert",
      "minutes": 20,
      "path": "Security Leadership & Architecture",
      "goal": "Weigh business impact, policy and risk tolerance before recommending a security investment."
    },
    {
      "id": "cissp-asset-security",
      "title": "Asset security & the data lifecycle",
      "level": "Expert",
      "minutes": 18,
      "path": "Security Leadership & Architecture",
      "goal": "Assign ownership and handling rules as data moves from collection to disposal."
    },
    {
      "id": "cissp-architecture-engineering",
      "title": "Security architecture & engineering",
      "level": "Expert",
      "minutes": 20,
      "path": "Security Leadership & Architecture",
      "goal": "Compare trust boundaries and failure modes before selecting a security design."
    },
    {
      "id": "cissp-network-security",
      "title": "Communication & network security",
      "level": "Expert",
      "minutes": 19,
      "path": "Security Leadership & Architecture",
      "goal": "Choose network boundaries and secure communication methods for a distributed organization."
    },
    {
      "id": "cissp-iam",
      "title": "Identity & access management",
      "level": "Expert",
      "minutes": 19,
      "path": "Security Leadership & Architecture",
      "goal": "Review access through hiring, role changes and departure, including elevated privileges."
    },
    {
      "id": "cissp-assessment-testing",
      "title": "Security assessment & testing",
      "level": "Expert",
      "minutes": 18,
      "path": "Security Leadership & Architecture",
      "goal": "Choose a test that supports the assurance claim a team wants to make."
    },
    {
      "id": "cissp-security-operations",
      "title": "Security operations & resilience",
      "level": "Expert",
      "minutes": 20,
      "path": "Security Leadership & Architecture",
      "goal": "Connect operational decisions to response, recovery and continuity obligations."
    },
    {
      "id": "cissp-software-security",
      "title": "Software development security",
      "level": "Expert",
      "minutes": 18,
      "path": "Security Leadership & Architecture",
      "goal": "Match security checks to the stages of design, development and release."
    },
    {
      "id": "audit-process",
      "title": "The IS audit process",
      "level": "Expert",
      "minutes": 19,
      "path": "IS Audit & Assurance",
      "goal": "Define an audit objective, select a sample and decide whether the evidence supports a finding."
    },
    {
      "id": "audit-it-governance",
      "title": "Governance & management of IT",
      "level": "Expert",
      "minutes": 19,
      "path": "IS Audit & Assurance",
      "goal": "Compare management’s responsibilities with the oversight expected from leadership."
    },
    {
      "id": "audit-acquisition-development",
      "title": "IS acquisition, development & implementation",
      "level": "Expert",
      "minutes": 19,
      "path": "IS Audit & Assurance",
      "goal": "Identify the approval and testing records needed to assess a system change."
    },
    {
      "id": "audit-operations-resilience",
      "title": "IS operations & business resilience",
      "level": "Expert",
      "minutes": 20,
      "path": "IS Audit & Assurance",
      "goal": "Test whether a recovery exercise demonstrates that a service can meet its stated objectives."
    },
    {
      "id": "audit-protect-assets-1",
      "title": "Protecting information assets I: frameworks, access & data",
      "level": "Expert",
      "minutes": 20,
      "path": "IS Audit & Assurance",
      "goal": "Assess whether access controls protect information according to its classification."
    },
    {
      "id": "audit-protect-assets-2",
      "title": "Protecting information assets II: monitoring, response & evidence",
      "level": "Expert",
      "minutes": 19,
      "path": "IS Audit & Assurance",
      "goal": "Assess whether monitoring and response records support an incident timeline."
    },
    {
      "id": "ai-how-llms-work",
      "title": "How LLMs actually work",
      "level": "Beginner",
      "minutes": 13,
      "path": "AI & LLM Security",
      "goal": "Explain how a language model produces an answer and why confident wording can be misleading."
    },
    {
      "id": "ai-prompt-engineering",
      "title": "Prompt engineering basics",
      "level": "Beginner",
      "minutes": 13,
      "path": "AI & LLM Security",
      "goal": "Write a clear task with boundaries, examples and a way to check the result."
    },
    {
      "id": "ai-assistants-at-work",
      "title": "AI assistants at work",
      "level": "Beginner",
      "minutes": 12,
      "path": "AI & LLM Security",
      "goal": "Decide what information belongs in an approved assistant and what needs to be removed."
    },
    {
      "id": "ai-prompt-injection",
      "title": "Prompt injection & jailbreaks",
      "level": "Intermediate",
      "minutes": 14,
      "path": "AI & LLM Security",
      "goal": "Recognize when a document contains instructions that conflict with the user’s task."
    },
    {
      "id": "ai-attackers",
      "title": "AI in the attacker’s hands",
      "level": "Intermediate",
      "minutes": 13,
      "path": "AI & LLM Security",
      "goal": "Evaluate a convincing voice or message using independent evidence of identity."
    },
    {
      "id": "ai-securing-systems",
      "title": "Securing AI systems",
      "level": "Intermediate",
      "minutes": 14,
      "path": "AI & LLM Security",
      "goal": "Choose access limits and human checks before connecting an assistant to sensitive tools."
    }
  ],
  "episodes": [
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/297996d2-ee9d-4760-9798-c477b519feaa.mp4",
      "title": "Season 1 trailer",
      "time": 53,
      "words": "Two packets reach your laptop. Why does only one get through? Your meter has a payment sticker. One corner is peeling off. You bought a surprise gift in an Incognito window. You downloaded the receipt, then closed every private window. Is the surprise safe? A caller pretends to be your bank and asks for your login code. Which term fits best? Smishing or vishing? A caller says someone is draining Nell’s savings. A new employer sends you a check before your first day. Tickets go on sale. Suddenly the whole site stops answering. Is that proof of an attack? No.",
      "release": null,
      "lesson": null,
      "source": null
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/00f38ce0-ffcf-442e-9429-df0d55b21b30.mp4",
      "title": "What exactly is a firewall?",
      "time": 37,
      "words": "Two packets reach your laptop. Why does only one get through? Your firewall checks traffic against a set of rules. When you open a website, a stateful firewall remembers that connection. The reply matches, so it gets through. A stranger tries to start a new connection. No rule allows it, so this firewall blocks it. A fake store can still load in your browser. Keep your firewall on, and check the site before you pay.",
      "release": "2026-12-21T16:30:00Z",
      "lesson": "net-architecture",
      "source": "https://csrc.nist.gov/glossary/term/stateful_inspection"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/4646e001-c0cc-477f-918a-cea84fd9990f.mp4",
      "title": "Clicked a phishing link?",
      "time": 33,
      "words": "You clicked a suspicious link. Which matters more, the click or what you did next? A fake login page can collect whatever you type. Entered your password? Open the real app and change it. Change it anywhere you reused it, too. If something downloaded, update your security software and run a scan. On a work device, report the click right away.",
      "release": "2026-12-22T16:30:00Z",
      "lesson": "social-engineering",
      "source": "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/130fa482-4282-4a13-a6a5-d00542255a3c.mp4",
      "title": "Can a fake site use HTTPS?",
      "time": 31,
      "words": "Two stores. Both use HTTPS. One sells real shoes. The other takes your money and disappears. So what does the S actually tell you? The connection to that site is encrypted. A scammer can have an encrypted connection, too. Before paying, open the store from a bookmark you trust. Then check the address, letter by letter.",
      "release": "2026-12-23T16:30:00Z",
      "lesson": "pki-certificates",
      "source": "https://consumer.ftc.gov/consumer-alerts/2020/12/hawking-winter-wonderland"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/a13c02f5-ba2f-466a-827b-4f850ab143e6.mp4",
      "title": "Two steps or two factors?",
      "time": 34,
      "words": "Your login takes two steps. Is that enough for multifactor authentication? Which pair counts? A password and a PIN, or a password and a security key? Take a second. The security key wins. A password and a PIN are both things you know. A physical security key is something you have. Count the different kinds of proof, not the number of screens.",
      "release": "2026-12-24T16:30:00Z",
      "lesson": "auth-mfa",
      "source": "https://csrc.nist.gov/glossary/term/multi_factor_authentication"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/3600cee1-9364-44d9-9942-d8949f2adad6.mp4",
      "title": "The number on the warning",
      "time": 29,
      "words": "The screen freezes. A warning says, call support now. Jules reaches for the phone. Then she spots a detail. The number is inside a browser tab. She closes the tab and opens her security app herself. Real security alerts won’t ask you to call a phone number. If you need help, find support on the company’s official site.",
      "release": "2026-12-25T16:30:00Z",
      "lesson": "social-engineering",
      "source": "https://consumer.ftc.gov/articles/how-spot-avoid-and-report-tech-support-scams"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/829a9339-f897-4a61-a21f-3edb773b6ffe.mp4",
      "title": "How ransomware locks your files",
      "time": 30,
      "words": "Yesterday these were family photos. Today, none of them open. Ransomware can encrypt files and demand money for the key. Paying gives you no guarantee of getting them back. What if a backup drive is always connected? The ransomware may reach that copy too. Keep a separate, offline backup and practice restoring a file before you need it.",
      "release": "2026-12-26T16:30:00Z",
      "lesson": "malware-iocs",
      "source": "https://www.cisa.gov/sites/default/files/2023-06/stopransomware_guide_508c.pdf#page=20"
    },
    {
      "url": "https://d2ol7oe51mr4n9.cloudfront.net/user_3NU880Up7PFcqjhmPUR1tRNjSIY/85a93758-73d0-476b-a3d0-78dc0a05848f.mp4",
      "title": "The work-from-home check scam",
      "time": 35,
      "words": "A new employer sends you a check before your first day. Sounds generous. Then they tell you where to buy your office equipment. In December 2026, the FTC warned about this work from home scam. Your bank may show the money before it discovers the check is fake. The payment you sent to the supposed supplier is real. Verify the job with the company before you deposit anything.",
      "release": "2026-12-27T16:30:00Z",
      "lesson": "social-engineering",
      "source": "https://consumer.ftc.gov/consumer-alerts/2026/12/avoiding-work-home-scams-holiday-season"
    }
  ],
  "followUps": [
    {
      "episode": 2,
      "id": "social-engineering",
      "q": "You entered your email password on a fake sign-in page. What should you do first?",
      "choices": [
        "Wait for a message confirming a new login",
        "Open your real email app and change the password"
      ],
      "answer": 1,
      "why": [
        "Someone could reuse the password before an alert arrives. Change it through the real service and anywhere else you reused it.",
        "Start at the real service. Change reused passwords, sign out other sessions and check recovery details for changes."
      ]
    },
    {
      "episode": 3,
      "id": "pki-certificates",
      "q": "Both ticket sellers use HTTPS. How can you check which one is the official seller?",
      "choices": [
        "Follow the ticket link from the venue’s own website",
        "Pick the one with the longer security certificate"
      ],
      "answer": 0,
      "why": [
        "The venue can identify its ticket partner. HTTPS protects the connection to the site you visit, even if that site is a fake.",
        "Certificate lifetime tells you little about a seller. Start at the venue’s known address and check its ticket partner."
      ]
    },
    {
      "episode": 5,
      "id": "social-engineering",
      "q": "A browser warning gives you a support number and starts a countdown. What’s your next move?",
      "choices": [
        "Call now and ask the agent to prove their identity",
        "Close the page and open your security app directly"
      ],
      "answer": 1,
      "why": [
        "The person who posted the warning may also answer the phone. Use your security app or a support contact you find independently.",
        "You’ve separated the warning from the source you trust. If you need help, find support through the vendor’s official site."
      ]
    },
    {
      "episode": 6,
      "id": "malware-iocs",
      "q": "Ransomware hits a computer that can write to both backup folders. Which copy is better protected?",
      "choices": [
        "A tested offline copy on a disconnected drive",
        "A second folder on the same shared drive"
      ],
      "answer": 0,
      "why": [
        "The disconnected drive is out of reach of that computer. Regular restore tests tell you whether the files are usable.",
        "A second folder can be encrypted too. Keep a separate offline backup and practice restoring from it."
      ]
    },
    {
      "episode": 7,
      "id": "social-engineering",
      "q": "Your new employer sends a check and tells you to buy equipment from a particular vendor. The funds appear in your account. What now?",
      "choices": [
        "Pause, contact your bank and verify the employer independently",
        "Pay the vendor now that the funds are visible"
      ],
      "answer": 0,
      "why": [
        "Banks can make funds available before detecting a fake check. Stop before sending money and use contact details you find independently.",
        "A balance can include a check that later bounces. Contact your bank and verify the job independently before sending money."
      ]
    }
  ]
};

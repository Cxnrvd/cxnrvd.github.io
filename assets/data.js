/* ─────────────────────────────────────────────
   EDIT CONTENT HERE
   This is the only file you ever need to touch to publish a new post,
   update a stat, or add an affiliation. All pages read from this.
   ───────────────────────────────────────────── */

const DATA = {
  posts: [
    {
      id: "operation-black-wing",
      title: "Operation Black Wing",
      subtitle: "A Qilin Ransomware Affiliate Engagement Against an East African Logistics Provider",
      date: "2026-04-28",
      tags: ["Ransomware", "Qilin", "DFIR", "East Africa"],
      excerpt: "An incident retrospective from a Qilin ransomware affiliate engagement against an East African logistics provider — initial access path, lateral movement, the deployment chain, and the operational response that constrained impact. Reconstructed from an eleven-week dwell-time intrusion using Cyber Triage collection across fifteen hosts, the writeup walks through the full kill chain in detail: the SharePoint exploitation path, the Run-key persistence on the domain controller, and the detection gaps that let the operator move for months without tripping a single alert.",
      highlights: [
        { label: "Initial access", value: "CVE-2025-53770 SharePoint ToolShell RCE" },
        { label: "Dwell time", value: "88 days before encryption began" },
        { label: "Detection", value: "Zero alerts across the full intrusion" }
      ],
      featuredHighlights: [
        { label: "Persistence", value: "Service-mode AnyDesk + Qilin Run-key on the DC" },
        { label: "Encryption spread", value: "12 of 14 hosts in under 5 hours" },
        { label: "Backup exposure", value: "svc_backup encrypted within 75 seconds" },
        { label: "Exfil tooling", value: "MEGAcmd and rclone staged pre-encryption" },
        { label: "Credential reuse", value: "Cached domain admin creds found on 16 hosts" },
        { label: "Lateral rollout", value: "PsExec waves — three hosts at a time" }
      ],
      pullQuote: "Eighty-eight days. One alert. Post-impact.",
      url: "https://cxnrvd.hashnode.dev/operation-black-wing-a-qilin-ransomware-affiliate-engagement-against-an-east-african-logistics-provider",
      img: "assets/blog-previews/operation-black-wing.jpg",
      type: "blog",
      platform: null,
      featured: true
    },
    {
      id: "mallox-mssql-cryptomining",
      title: "Dissecting Mallox Ransomware",
      subtitle: "Deployment via MS-SQL Exploitation and Cryptomining",
      date: "2025-02-11",
      tags: ["Ransomware", "Mallox", "MS-SQL", "Malware Analysis"],
      excerpt: "Technical breakdown of a Mallox ransomware deployment that pivoted from MS-SQL exploitation into cryptomining persistence before encryption — TTP mapping, IOCs, and detection seams that catch the chain early.",
      url: "https://cxnrvd.hashnode.dev/technical-blog-dissecting-mallox-ransomware-deployment-via-ms-sql-exploitation-and-cryptomining",
      img: "assets/blog-previews/mallox-mssql.jpg",
      type: "blog",
      platform: null,
      featured: true
    },
    {
      id: "alfa-shell-v4-1",
      title: "Decoding ALFA TEAM's Web Exploits",
      subtitle: "Investigating the ALFA Shell v4.1 Updated ZIP",
      date: "2023-10-28",
      tags: ["Web Shell", "ALFA TEAM", "Malware Analysis", "Forensics"],
      excerpt: "Reverse-engineering the ALFA Shell v4.1 ZIP — a file-by-file walkthrough of ALFA TEAM's web exploitation kit, the functions it ships with, and the artefacts to hunt for on compromised hosts.",
      url: "https://medium.com/@cxnrvd327/decoding-alfa-teams-web-exploits-investigating-the-alfa-shell-v4-1-updated-zip-b6f011c8fb57",
      img: "assets/blog-previews/alfa-shell.jpg",
      type: "blog",
      platform: null,
      featured: true
    }
  ],

  stats: [
    { label: "CVEs Tracked",         value: "140+" },
    { label: "Labs Completed",       value: "80+"  },
    { label: "Advisories Published", value: "30+"  },
    { label: "MDAs Trained",         value: "12+"  }
  ],

  affiliations: [
    "NITA-U", "CERT.UG/CC", "UEL", "Hashnode", "GitHub"
  ],

  capabilities: [
    {
      icon: "01",
      title: "DFIR & Incident Response",
      blurb: "Live-response triage, memory and disk forensics, and post-incident reconstruction for government and enterprise environments — coordinated through CERT.UG/CC.",
      tags: ["Volatility", "Velociraptor", "TheHive"]
    },
    {
      icon: "02",
      title: "Offensive Security",
      blurb: "Vulnerability assessment & penetration testing across government portals and MDAs. Active Directory attack-path mapping, web app testing, and red-team simulations.",
      tags: ["BloodHound", "Burp Suite", "Cobalt Strike"]
    },
    {
      icon: "03",
      title: "Threat Intelligence",
      blurb: "Tracking adversary infrastructure, malware families, and TTPs relevant to the East African threat landscape. Publishing actionable advisories for national constituents.",
      tags: ["MISP", "MITRE ATT&CK", "JARM"]
    }
  ],

  links: {
    hashnode: "https://cxnrvd.hashnode.dev",
    medium:   "https://medium.com/@cxnrvd327",
    github:   "https://github.com/Cxnrvd",
    linkedin: "https://www.linkedin.com/in/mabira-conrad-william-aa75781b3/",
    /* Update with your actual Twitter / X handle URL if different. */
    twitter:  "https://x.com/cxsnrd",
    cert:     "https://www.cert.ug"
  },

  /* ─── "NOW" PANEL — what you're doing this week ───
     Powers the hero side panel on the home page. Update freely. */
  currently: {
    writing:     "Forensic timeline of Operation Black Wing",
    researching: "ADCS template misconfigs · ESC1 → ESC8",
    building:    "ADCS-Attack-Range · LabForge — visual cyber range designer"
  },

  /* ─── TALKS / TRAINING / WORKSHOPS ───
     type: "talk" | "workshop" | "training" | "podcast"
     status: "delivered" | "upcoming" | "tbd"
     Resource links are optional — leave null if none. */
  talks: [
    {
      id: "ransomware-raas-deep-dive",
      title: "Ransomware & Ransomware-as-a-Service (RaaS)",
      event: "Deep-dive Session",
      location: "Kampala, Uganda",
      date: "2025-10",
      type: "talk",
      audience: "Security practitioners",
      abstract: "A deep-dive session unpacking how cybercrime has been industrialised — the brutal business model that fuels the global ransomware epidemic, the affiliate economy, and the operational sequencing of a modern RaaS engagement.",
      slides: null,
      video: "https://www.youtube.com/live/kt12NcpX240?si=uLp3cqKdxP4_Cxo0",
      img: "assets/talk-previews/ransomware-raas.jpg",
      linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7384952893415612416/",
      status: "delivered"
    },
    {
      id: "financial-sector-uibfs",
      title: "Cybersecurity & Data Governance in the Financial Sector",
      event: "Uganda Institute of Banking & Financial Services — Data Governance Forum",
      location: "Kampala, Uganda",
      date: "2024-10",
      type: "talk",
      audience: "Financial sector practitioners",
      abstract: "Facilitated session on cybersecurity in the financial sector — data governance and risk management, regulatory requirements, and mitigating data-related risk for banking and financial institutions.",
      slides: null,
      video: null,
      linkedin: null,
      status: "delivered"
    },
    {
      id: "awareness-renu-makerere-ucu",
      title: "Cybersecurity Awareness Sessions",
      event: "RENU, Makerere University & Uganda Christian University",
      location: "Kampala, Uganda",
      date: "2024",
      type: "training",
      audience: "Students & research/education network staff",
      abstract: "Cybersecurity awareness training delivered to Uganda's research and education community — covering phishing resilience, safe computing practice, and threat landscape fundamentals for students and staff.",
      slides: null,
      video: null,
      linkedin: null,
      status: "delivered"
    },
    {
      id: "threat-actor-comms-isc2",
      title: "Threat Actor Communications — Hiding in Plain Sight",
      event: "ISC2 Uganda Chapter",
      location: "Kampala, Uganda",
      date: "2025-04",
      type: "talk",
      audience: "ISC2 members",
      abstract: "How adversaries use platforms like Telegram, WhatsApp, Cloudflare, and X for covert C2 — followed by a deep dive into Fast Flux networks and ORBs (Operational Relay Boxes) as the infrastructure layer of modern adversary tradecraft.",
      slides: null,
      video: null,
      linkedin: "https://www.linkedin.com/feed/update/urn:li:activity:7318215337785618432/",
      status: "delivered"
    }
  ],

  /* ─── LIVE TRAINING & DEMONSTRATIONS ───
     Hands-on sessions built around a running lab rather than a static deck. */
  liveTraining: [
    {
      title: "LabForge Cyber Range Sessions",
      blurb: "Hands-on labs run on LabForge, the open-source visual cyber range platform I built. Currently developing a dedicated incident-response & forensics workshop on it.",
      link: "https://github.com/Cxnrvd/LabForge",
      linkLabel: "LabForge ↗"
    },
    {
      title: "Ransomware & RaaS Investigation",
      blurb: "How affiliate operations run, how an intrusion unfolds, and how to investigate and respond — walked through live.",
      link: "https://www.youtube.com/live/kt12NcpX240?si=uLp3cqKdxP4_Cxo0",
      img: "assets/talk-previews/ransomware-raas.jpg",
      linkLabel: "Watch the recording ↗"
    },
    {
      title: "Wi-Fi Penetration Testing Masterclass",
      blurb: "Run live on a Wi-Fi range built in LabForge — from recon to full network compromise.",
      link: "https://youtu.be/8tlFJoq4dgs?si=eCtSWaCjMecDGHX6",
      img: "assets/talk-previews/wifi-masterclass.jpg",
      linkLabel: "Watch the recording ↗"
    }
  ],

  /* Speaking topics Conrad is bookable on. Edit freely. */
  speakingTopics: [
    {
      title: "Ransomware & RaaS Economics",
      blurb: "How the affiliate model industrialised cybercrime — engagement sequencing, RaaS operator/affiliate splits, and what the kill chain actually looks like in regional incidents."
    },
    {
      title: "Adversary Communications & C2",
      blurb: "Hiding in plain sight on Telegram, WhatsApp, Cloudflare, and X. Fast Flux networks, ORBs, and the detection seams that surface covert C2."
    },
    {
      title: "Active Directory Attack Paths",
      blurb: "ADCS misconfigurations (ESC1–ESC8), Kerberoasting, ACL abuse, and BloodHound-driven prioritisation — for red, blue, and mixed audiences."
    },
    {
      title: "Phishing & Adversary-in-the-Middle (AiTM)",
      blurb: "Past the \"MFA isn't enough\" headline. Evilginx-style AiTM kits, real session-token theft, the TLS proxy mechanics that make it work, and the detection seams that catch it. Built for audiences past the awareness-poster stage."
    },
    {
      title: "DFIR & Ransomware Recovery in Resource-Constrained Environments",
      blurb: "How to actually run incident response when there's no mature SOC, no unlimited budget, and no large team. Triage prioritisation, salvage-first mindsets, low-cost tooling, and what a usable playbook looks like for African government and enterprise environments."
    },
    {
      title: "Threat Intelligence for the East African Threat Landscape",
      blurb: "The threat landscape regional defenders actually face — adversary TTPs, infrastructure patterns, and campaign telemetry that maps to East African targets. Grounded in the advisories I publish through CERT.UG/CC, not generic Western threat-intel feeds."
    },
    {
      title: "Malware Analysis — From Sample to Indicator",
      blurb: "End-to-end methodology from a raw sample to a deployable IOC: static triage, dynamic sandbox, IDA/Ghidra deep-dive, IOC extraction, and detection-rule development — drawn from public dissections of Mallox, Qilin, and the ALFA Shell kit."
    }
  ],

  /* ─── TOOLS / OPEN-SOURCE ───
     status: "active" | "wip" | "archived"
     category: "offensive" | "dfir" | "threat-intel" | "automation" */
  tools: [
    {
      id: "labforge",
      name: "LabForge",
      lang: "TypeScript",
      description: "Diagram-driven virtual lab builder for cybersecurity professionals. Draw a network on a canvas, attach roles (Splunk, Wazuh, Kali, OpenPLC…), and generate a ready-to-run lab across VirtualBox and VMware environments. Bundles seven pre-configured templates — Active Directory, Log4Shell, DFIR, ICS/OT, and more — plus NVD integration for CVE-tagged nodes. AI integration planned, alongside a dedicated hands-on incident-response & forensics workshop built on the platform.",
      stack: ["TypeScript", "Python", "Next.js", "FastAPI", "VirtualBox", "VMware"],
      url: "https://github.com/Cxnrvd/LabForge",
      preview: "assets/tools-preview/labforge-monitor.jpg",
      status: "wip",
      category: "automation"
    },
    {
      id: "adcs-attack-range",
      name: "ADCS-Attack-Range",
      lang: "PowerShell",
      description: "A purpose-built Active Directory Certificate Services attack range for safely practicing ESC1–ESC8 exploitation paths. Automated lab build with vulnerable certificate templates, ready for red and blue team exercises.",
      stack: ["ADCS", "Active Directory", "Lab"],
      url: "https://github.com/Cxnrvd/ADCS-Attack-Range",
      preview: "assets/tools-preview/adcs-banner.jpg",
      status: "active",
      category: "offensive"
    }
  ],

  /* ─── CERTIFICATIONS & TRAINING ───
     Ordered newest → oldest. Set issuer to null if attendance-only / no formal issuer. */
  certifications: [
    { name: "Advanced Training in Strategic Digital Trust & Cryptographic Infrastructure", issuer: "Ascertia", img: "assets/certs/ascertia.jpg" },
    { name: "eLearnSecurity Mobile Application Penetration Tester (eMAPT)",          issuer: "INE/eLearnSecurity", img: "assets/certs/emapt.jpg" },
    { name: "Hack The Box Certified Penetration Testing Specialist (HTB CPTS)",      issuer: "Hack The Box", img: "assets/certs/htb-cpts.jpg" },
    { name: "Certified Active Directory Red Team Specialist (AD-RTS)",               issuer: "CyberWarFare Labs", img: "assets/certs/ad-rts.jpg" },
    { name: "Arbor Sightline / TMS — DDoS Detection & Mitigation (User · Admin · Sys Admin)", issuer: "NETSCOUT", img: "assets/certs/arbor-sightline.jpg" },
    { name: "Oxygen Forensic Boot Camp Certification (OFBC)",                        issuer: "Oxygen Forensics", img: "assets/certs/oxygen-forensics.jpg" },
    { name: "Certified Process Injection Analyst",                                   issuer: "CyberWarFare Labs", img: "assets/certs/cpia.jpg" },
    { name: "Certified Red Team Infra Developer (CRT-ID)",                           issuer: "CyberWarFare Labs", img: "assets/certs/crt-id.jpg" },
    { name: "Certified Red Team Analyst (CRTA)",                                     issuer: "CyberWarFare Labs", img: "assets/certs/crta.jpg" },
    { name: "Multi-Cloud Red Team Analyst (MCRTA)",                                  issuer: "CyberWarFare Labs", img: "assets/certs/mcrta.jpg" },
    { name: "Facilitator — Cyber Crime in the Financial Sector",                     issuer: "Uganda Institute of Banking & Financial Services", img: "assets/certs/uibfs-data-governance.jpg" },
    { name: "CompTIA Security+ CE",                                                  issuer: "CompTIA", img: "assets/certs/comptia-security-plus.jpg" },
    { name: "Microsoft Azure Fundamentals: Cloud Concepts",                          issuer: "Microsoft" },
    { name: "IGNITE Program — Cybersecurity Course",                                 issuer: "Scratch and Script Limited" },
    { name: "META Back End Developer",                                               issuer: "Meta" },
    { name: "Enterprise DFIR Investigation Scenario (w/ Markus Schober)",            issuer: "Antisyphon Training" },
    { name: "Delving Into Africa's Threat Landscape — Cybersecurity Training",       issuer: "Traverse Security" },
    { name: "Cyber Threat Hunting — Level 1",                                        issuer: "Active Countermeasures" },
    { name: "Exploring PowerShell Logging with TellTail",                            issuer: "Antisyphon Training" },
    { name: "AV/EDR Bypass — 1 Hour Training",                                       issuer: "Antisyphon Training" },
    { name: "Tales of AV/EDR Bypass",                                                issuer: "Antisyphon Training" },
    { name: "Offensive Wireless for Red Teams",                                      issuer: "Antisyphon Training" },
    { name: "Web App Pentesting",                                                    issuer: "Antisyphon Training" },
    { name: "External Attack Surface for Initial Access in Microsoft Azure Cloud",   issuer: "CyberWarFare Labs" },
    { name: "Exploring Various Windows Persistence Techniques",                      issuer: "CyberWarFare Labs" },
    { name: "DevOps for Red Team Initial Access Operations",                         issuer: "Black Hills Information Security" },
    { name: "Incident Case Study for SMB Response Teams",                            issuer: null },
    { name: "API Security Fundamentals",                                             issuer: "APIsec University" },
    { name: "Introduction to Critical Infrastructure Protection (ICIP)",             issuer: "OPSWAT" },
    { name: "Cybersecurity Essentials",                                              issuer: "Cisco" },
    { name: "CCNA: Introduction to Networks",                                        issuer: "Cisco" },
    { name: "Array Certified AVX Professional",                                      issuer: "Array Networks" },
    { name: "Array Certified ASF Professional",                                      issuer: "Array Networks" },
    { name: "Array Certified APV Professional",                                      issuer: "Array Networks" }
  ]
};

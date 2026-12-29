/**
 * HYP 8.0 — Central Event Configuration
 * -------------------------------------
 * Edit this file to update dates, venue, registration links, domains,
 * schedule, prizes, crew members, sponsors, and FAQs without touching
 * component files.
 *
 * Items tagged with `isPlaceholder: true` or `sourceRef: 'HYP 7.0'`
 * reflect unconfirmed HYP 8.0 values carried over strictly as editable
 * references from https://hyp-7-0.vercel.app/.
 */

export const eventConfig = {
  // Brand & Event Identity
  edition: '8.0',
  shortName: 'HYP 8.0',
  fullName: 'Hack Your Path',
  organizer: 'HITAM Hackathon Club',
  organizerShort: 'HHC',
  presentedBy: 'HITAM Hackathon Club presents',
  heroHeadingLines: ['HACK.', 'YOUR.', 'PATH.'],
  tagline:
    'A 24-hour flagship hackathon where internal and external student teams build working software, hardware, and real-world prototypes from scratch.',

  // Key Event Metadata (Update once HYP 8.0 schedule is locked)
  // NOTE: Set `eventDateIso` to your confirmed kickoff date/time in ISO-8601 format.
  eventDateIso: '2027-01-22T09:00:00+05:30',
  eventDateConfirmed: false,
  eventDateLabel: '22-01-2027 TO 23-01-2027',
  registrationDeadlineLabel: 'TBA — Update in eventData.js',
  durationHours: 24,
  durationLabel: '24 Hours',
  expectedParticipants: '~200',
  teamSizeLabel: '2–4 Members',
  participationLabel: 'Internal & External Teams',
  themeLabel: 'GenAI, Open Theme',
  modeLabel: 'Offline · On-Campus',

  // Venue (HYP 7.0 reference — confirm exact block/date for HYP 8.0)
  venue: {
    short: 'HITAM Campus',
    block: 'Activity Block ',
    institution: 'Hyderabad Institute of Technology and Management (HITAM)',
    address: 'Gowdavelly, Near Kompally, Medchal, Hyderabad, Telangana 501401',
    confirmed: true,
  },

  // Registration (Update `url` when the HYP 8.0 registration page goes live)
  registration: {
    platform: 'Unstop',
    url: 'https://unstop.com/hackathons/hack-your-path-80-hyderabad-institute-of-technology-and-management-hitm-hyderabad-1899191',
    isPreviousEditionLink: true,
    statusLabel: 'Registration Link ',
    ctaLabel: 'Register Now',
    instructions: [
      {
        step: '01',
        title: 'Form Your Squad',
        detail:
          'Assemble a team of 2–4 college students (confirm exact internal/external team rules once HYP 8.0 guidelines are finalized).',
      },
      {
        step: '02',
        title: 'Submit Team Entry',
        detail:
          'Register through the official registration portal (Unstop link below currently points to HYP 7.0 reference — update before launch).',
      },
      {
        step: '03',
        title: 'Check In On Campus',
        detail:
          'Bring your valid college ID cards, laptops, chargers, and any hardware kits you plan to build with.',
      },
    ],
    feesNote:
      '₹1,200/team (HITAM) and ₹1,800/team (other colleges). ',
    rules: [
      'Internal (HITAM) and external college teams welcome',
      '24-hour continuous on-campus build sprint',
      'Valid college ID card required for check-in verification',
      'Original code built during the hackathon window',
      'Editable fee & team eligibility — update in src/data/eventData.js',
    ],
  },

  // Contact & Official Social Channels (verified from HYP 7.0)
  contact: {
    email: 'hitamhackathonclub@hitam.org',
    locationShort: 'HITAM, Gowdavelly, Hyderabad',
    socials: [
      {
        label: 'Instagram',
        handle: '@hitam_hackathon_club',
        url: 'https://www.instagram.com/hitam_hackathon_club/',
      },
      {
        label: 'LinkedIn',
        handle: 'HITAM Hackathon Club',
        url: 'https://www.linkedin.com/company/hitam-hackathon-club/',
      },
    ],
    // Add confirmed HYP 8.0 student coordinators here when ready:
    // { name: 'Name', role: 'Lead', phone: '+91 ...' }
    coordinators: [],
  },

  // Resources (HYP 7.0 included a pitch PPT template)
  resources: [
    {
      title: 'Project Presentation Template',
      subtitle: 'Access the official HYP 8.0 project presentation deck.',
      href: 'https://docs.google.com/presentation/d/1IZV9UgndppPR2p2XTjKErYQXpQ2LgaEG/edit?usp=sharing&ouid=116110546115660164947&rtpof=true&sd=true',
      statusLabel: 'Available',
    },
  ],

};

// Navigation items mapped to section IDs
export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'domains', label: 'Domains' },
  { id: 'challenge', label: '24H Sprint' },
  { id: 'schedule', label: 'Schedule' },
  { id: 'prizes', label: 'Prizes' },
  { id: 'crew', label: 'Crew' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'faq', label: 'FAQ' },
];

// Section 2: About Benefits
export const aboutBenefits = [
  {
    code: '01',
    title: 'Build & Ship',
    description:
      'Turn an ambitious concept into a working prototype across 24 uninterrupted hours of focused engineering.',
    icon: 'Code2',
  },
  {
    code: '02',
    title: 'Mentor Reviews',
    description:
      'Get direct architectural, product, and pitch feedback from technical mentors during scheduled checkpoints.',
    icon: 'Cpu',
  },
  {
    code: '03',
    title: 'Builder Network',
    description:
      'Collaborate alongside ~200 developers, designers, and hardware makers from HITAM and visiting colleges.',
    icon: 'Users',
  },
  {
    code: '04',
    title: 'Recognition & Awards',
    description:
      'Compete for cash prizes, winner trophies, certificates for participants, and spotlight on campus.',
    icon: 'Trophy',
  },
];

// Section 3: Domains (exact confirmed domains from HYP 7.0 — no invented tracks)
export const domains = [
  {
    id: 'GEN-AI',
    code: 'TRK-01',
    name: 'GEN-AI',
    accent: 'orange',
    icon: 'Sparkles',
    tagline: 'Imagine more. Create beyond limits.',
    themeOverview:
      'Explore how Generative AI can create content, simplify complex tasks, support decision-making, and solve everyday challenges through intelligent applications.',
  },
  {
    id: 'civic-disaster',
    code: 'TRK-02',
    name: 'Civic Tech & Disaster Management',
    accent: 'cyan',
    icon: 'ShieldAlert',
    tagline: 'Technology that protects, connects and empowers.',
    themeOverview:
      'Explore how technology can strengthen public services, improve urban infrastructure, support disaster preparedness, and make communities safer and more resilient.',
  },
  {
    id: 'open-innovation',
    code: 'TRK-03',
    name: 'Open Innovation (SDG-Aligned)',
    accent: 'violet',
    icon: 'Globe2',
    tagline: 'No boundaries. Just possibilities.',
    themeOverview:
      'An opportunity to think beyond predefined categories and develop innovative solutions to real-world challenges. Participants can explore ideas across different fields, technologies, and areas of social impact.',
  },
  {
    id: 'Agentic AI',
    code: 'TRK-04',
    name: 'Agentic AI',
    accent: 'pink',
    icon: 'Bot',
    tagline: 'From intelligent thinking to independent action.',
    themeOverview:
      'Explore AI systems that can independently plan tasks, make decisions, interact with tools, and complete multi-step activities. Focus on building intelligent systems that can take action with appropriate human oversight.',
  },
];

// Section 4: The 24-Hour Challenge Sprint Phases
export const sprintStats = [
  { label: 'Duration', value: '24 HRS', sub: 'Non-stop build window' },
  { label: 'Participants', value: '~200', sub: 'Expected builders' },
  { label: 'Teams', value: '2–4', sub: 'Internal & external' },
  { label: 'Theme', value: 'OPEN', sub: 'Real-world impact' },
];

export const sprintPhases = [
  {
    hour: '00H',
    title: 'Check-In & Kickoff',
    summary:
      'College ID verification, opening briefing, track alignment, and final squad setup before the clock starts.',
    checkpoint: 'Opening Ceremony',
  },
  {
    hour: '06H',
    title: 'Architecture & Scoping',
    summary:
      'Lock down your core MVP, assign repo roles, wire APIs or hardware modules, and sync with roaming mentors.',
    checkpoint: 'Mentor Check 01',
  },
  {
    hour: '14H',
    title: 'Overnight Build Sprint',
    summary:
      'Deep implementation through the night—debugging, integrating systems, testing edge cases, fueled by refreshments.',
    checkpoint: 'Mid-Sprint Review',
  },
  {
    hour: '20H',
    title: 'Polish & Pitch Deck',
    summary:
      'Stabilize the live demo, prepare deployment backups, and tighten your presentation deck around problem, solution, and impact.',
    checkpoint: 'Demo Freeze Prep',
  },
  {
    hour: '24H',
    title: 'Final Demos & Awards',
    summary:
      'Present your working build to the judging panel, answer technical Q&A, followed by lunch and prize distribution.',
    checkpoint: 'Jury Showcase',
  },
];

// Section 5: Event Schedule (Chronological HYP 7.0 reference — editable for HYP 8.0)
export const scheduleMeta = {
  isReference: true,
  note: 'Reference schedule carried from HYP 7.0 (Feb 20–21, 2026). Update confirmed HYP 8.0 dates and timings in src/data/eventData.js.',
};

export const scheduleItems = [
  {
    day: 'Day 1',
    time: '09:00AM',
    title: 'On-Site Registration Opens',
    description:
      'Check-in begins at the venue. Bring your college ID cards for team verification.',
    tag: 'CHECK-IN',
  },
  {
    day: 'Day 1',
    time: '09:30-10:15 AM',
    title: 'Inauguration Ceremony & Hackathon Briefing',
    description:
      'Officially inaugurating HYP 8.0 and briefing participants on the hackathon guidelines, rules, and schedule.',
    tag: 'KICKOFF',
  },
  {
    day: 'Day 1',
    time: '10:15-10:30 AM',
    title: 'Development & Mentoring Sessions',
    description:
      'Teams build their prototypes with feedback from mentors. Tea and snacks provided at regular intervals.',
    tag: 'MENTORSHIP',
  },
  {
    day: 'Day 1',
    time: '10:30-01:30 PM',
    title: 'Hacking Phase Begins',
    description:
      'Teams begin developing their solutions, working on ideas, coding, and project implementation.',
    tag: 'BUILD',
  },
  {
    day: 'Day 1',
    time: '01:30-02:30 PM',
    title: 'Lunch',
    description:
      'Participants take a break for lunch and refreshments.',
    tag: 'Lunch',
  },
  {
    day: 'Day 1',
    time: '02:30-04:30 PM',
    title: 'Evaluation Phase-1',
    description:
      'Judges evaluate teams based on their problem understanding, innovative ideas, and proposed solution approaches.',
    tag: 'ASSESSMENT',
  },
  {
    day: 'Day 1',
    time: '4:30-6:30 PM',
    title: 'Hacking Continues',
    description:
      'Teams continue developing and refining their projects based on their progress.',
    tag: 'DEVELOPMENT',
  },
  {
    day: 'Day 1',
    time: '06:00-06:30 PM',
    title: 'Tea & Snacks Break',
    description:
      '	A short refreshment break for participants to relax and recharge.',
    tag: 'Break',
  },
  {
    day: 'Day 1',
    time: '06:30-08:30 AM',
    title: 'Hacking Continues',
    description:
      'Teams resume development, focusing on coding, implementation, and improving their solutions.',
    tag: 'EXECUTION',
  },
  {
    day: 'Day 1',
    time: '08:30-10:00 PM',
    title: 'Dinner Break',
    description:
      'Participants take a dinner break before continuing the overnight hackathon.',
    tag: 'MEAL',
  },
  {
    day: 'Day 1',
    time: '10:00PPM-12:00 AM',
    title: 'Hacking Continues',
    description:
      'Teams continue working on their projects, completing major development tasks and preparing for the next phase.',
    tag: 'OVERDRIVE',
  },
  {
    day: 'Day 2',
    time: '00:00-01:00 AM',
    title: 'Fun Activites & Engagement Sessions',
    description:
      'Interactive activities and engagement sessions to refresh participants and encourage networking.',
    tag: 'ENGAGEMENT',
  },
  {
    day: 'Day 2',
    time: '01:00-07:00 AM',
    title: 'Hacking Continues Overnight',
    description:
      'Teams continue working through the night to complete and enhance their solutions.',
    tag: 'PERSISTENCE',
  },
  {
    day: 'Day 2',
    time: '07:00-08:30 AM',
    title: 'Breakfast',
    description:
      'Participants take a breakfast break to refresh themselves for the final development phase',
    tag: 'MEAL',
  },
  {
    day: 'Day 2',
    time: '08:30-10:30 AM',
    title: 'Hacking Continues(Final touches)',
    description:
      'Teams make final improvements, fix bugs, and prepare their projects for evaluation.',
    tag: 'POLISHING',
  },
  {
    day: 'Day 2',
    time: '10:30AM-12:00 PM',
    title: 'Evaluation Phase-2',
    description:
      'Judges conduct an in-depth assessment of project functionality, implementation, innovation, and presentation.',
    tag: 'REVIEW',
  },
  {
    day: 'Day 2',
    time: '12:00-01:00 PM',
    title: 'Lunch',
    description:
      'Participants take a lunch break before the final evaluation.',
    tag: 'MEAL',
  },
  {
    day: 'Day 2',
    time: '01:00-02:30 PM',
    title: 'Final Evaluation- Top 12 Teams',
    description:
      'The shortlisted top 12 teams present their solutions for the final round of judging.',
    tag: 'SHOWCASE',
  },
  {
    day: 'Day 2',
    time: '03:00-04:00 PM',
    title: 'Winner Annoncement & Closing Ceremony',
    description:
      'Winners are announced, prizes are distributed, and the event concludes with a formal closing ceremony.',
    tag: 'AWARDS',
  },
];

// Section 6: Prizes & Rewards (NO fabricated HYP 8.0 amounts!)
export const prizesMeta = {
  totalLabel: '₹53,000 +',
  isPlaceholder: false,
};
export const prizeTiers = [
  {
    rank: '02',
    label: 'First Runner-Up',
    amount: 'TBA',
    prevRef: '₹15,000/-',
    accent: 'violet',
    featured: false,
  },
  {
    rank: '01',
    label: 'Winner — Champion',
    amount: 'TBA',
    prevRef: '₹25,000/-',
    accent: 'orange',
    featured: true,
  },
  {
    rank: '03',
    label: 'Second Runner-Up',
    amount: 'TBA',
    prevRef: '₹10,000/-',
    accent: 'cyan',
    featured: false,
  },
];

export const extraRewards = [
  {
    title: 'Certificates for All Participants',
    detail: 'Participation and stage-completion certificates issued to competing teams.',
  },
  {
    title: 'Special Category Awards',
    detail: 'Editable slot — add Best Hardware, Best UI, or Track Winner awards once confirmed.',
  },
  {
    title: 'Swag & Partner Perks',
    detail: 'Editable slot — update with confirmed HYP 8.0 goodies, credits, or partner perks.',
  },
];

// Section 7: Our Crew (Real names, roles & socials from HYP 7.0 — clearly marked as editable reference)
// Drop local image imports or verified URLs into `photo` to replace monogram tiles.
export const crewMeta = {
  isReference: true,
};

export const crewMembers = [

  {
    name: 'Ananya Dixit',
    role: 'Lead',
    bio: 'Oversees club activities, plans initiatives, and coordinates the team during the odd semester.',
    initials: 'AD',
    photo: '/team/Ananya.jpeg',
    accent: 'violet',
    socials: {
      linkedin: 'https://www.linkedin.com/in/ananya-dixit-797141392?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/ananyadixit2x7?igsh=MWY0d2ZhOW1sNnF2Ng==',
      github: 'https://github.com/ananyadixit-14'
    },
  },
  {
    name: 'R. Charvitha',
    role: 'Supporting Lead',
    bio: 'Leads club operations, manages activities, and ensures smooth execution during the even semester.',
    initials: 'RC',
    photo: '/team/Charvitha.jpeg',
    accent: 'cyan',
    socials: {
      linkedin: 'https://www.linkedin.com/in/charvitha-reddy',
      instagram: 'https://www.instagram.com/charvitha_20?igsh=MXh4cDczeXhsaXUzcg==',
      github: 'https://github.com/Charvitha07',
    },
  },
  {
    name: 'Purav Asher',
    role: 'Co-Lead',
    bio: 'Supports the Lead in decision-making, team management, and overall club operations.',
    initials: 'PA',
    photo: '/team/Purav.jpeg',
    accent: 'violet',
    socials: {
      linkedin: 'https://www.linkedin.com/in/purav-m-asher-8807b9325?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/purav_asher?lqvp=a3lpYTM3ZDJ0bTc5',
      github: 'https://github.com/PURAV1415',
    },
  },
  {
    name: 'Aruri Srivalli',
    role: 'Treasurer & Admin',
    bio: 'Manages club finances, maintains records, and handles administrative responsibilities.',
    initials: 'AS',
    photo: '/team/Srivalli.jpeg',
    accent: 'violet',
    socials: {
      linkedin: 'https://www.linkedin.com/in/srivalli-aruri-43083b3a8?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app',
      instagram: 'https://www.instagram.com/srivalliaruri?igsh=aDRxbTF6YXFoZmMw',
      github: 'https://github.com/arurisrivalli',
    },
  },
  {
    name: 'Vasanth S',
    role: 'Tech Lead',
    bio: 'Guides technical activities, manages technical resources, and supports hackathon development.',
    initials: 'VS',
    photo: '/team/Vasant.jpeg',
    accent: 'cyan',
    socials: {
      linkedin: 'https://www.linkedin.com/in/vasanthsangishetty?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/vasanth.sangishetty?lqvp=dHQxN2t0MDh1NW51',
      github: 'https://github.com/Pi857',
    },
  },
  {
    name: 'D. Meher Niketha',
    role: 'Co-Tech Lead',
    bio: 'Assists the Tech Lead in managing technical activities and resolving technical challenges.',
    initials: 'DMN',
    photo: '/team/Niketha.jpeg',
    accent: 'cyan',
    socials: {
      linkedin: 'https://www.linkedin.com/in/meher-niketha-dangeti-4b41a13b7?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/nikkioninsta7?cnvx=dDlnbHpuN2djcjc5',
      github: 'https://github.com/dmeherniketha',
    },
  },
  {
    name: 'Thanuj',
    role: 'PR',
    bio: "Leads promotional strategies, external communication, and the club's public presence.",
    initials: 'T',
    photo: '/team/Thanuj.png',
    accent: 'orange',
    socials: {
      linkedin: 'https://www.linkedin.com/in/thanuj-reddy-97b9b532b?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/_itz_ktr?fqnt=OWowc2Y2YWtqOW02',
      github: 'https://github.com/thanujreddy2007-maker'
    },
  },
  {
    name: 'D. Jwalitha',
    role: 'PR',
    bio: 'Supports public relations, outreach, and communication with participants and external contacts.',
    initials: 'DJ',
    photo: '/team/Jwalitha.jpeg',
    accent: 'orange',
    socials: {
      linkedin: 'https://www.linkedin.com/in/jwalitha-dandyala-baa115354?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/jwalitha.15?fqnt=bXdneW43cjl2ZWNv',
      github: 'https://github.com/jwalith2683-bot',
    },
  },
  {
    name: 'Praneel',
    role: 'Logistics',
    bio: 'Oversees resource management, venue arrangements, and operational planning for events.',
    initials: 'P',
    photo: '/team/Praneel.jpeg',
    accent: 'violet',
    socials: {
      linkedin: 'https://www.linkedin.com/in/praneel-balla?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/praneeeel_7?evlk=cDE4aTM1MmRiejY5',
      github: 'https://github.com/praneelballa'
    },
  },
  {
    name: 'G.Manitej Reddy',
    role: 'Logistics',
    bio: 'Coordinates event resources, arrangements, and on-ground operations..',
    initials: 'GMR',
    photo: '/team/manitej.png',
    accent: 'violet',
    socials: {
      linkedin: 'https://www.linkedin.com/in/gudimanitej?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/manitej_reddy_?knvt=MTR5c2Y0ZWhnZXRpMQ==',
      github: 'https://github.com/gudimanitej',
    },
  },
  {
    name: 'P. Lahari',
    role: 'HR',
    bio: 'Manages team coordination, member engagement, and internal communication.',
    initials: 'PL',
    photo: '/team/lahari.png',
    accent: 'magenta',
    socials: {
      linkedin: 'https://www.linkedin.com/in/laharipamuluru?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/laharii.20?jplx=MWdobG9oODlvNnQxdQ==',
      github: 'https://github.com/pamulurulahari12-del'
    },
  },
  {
    name: 'Shamsmitha',
    role: 'R&D Lead',
    bio: 'Explores new ideas, researches emerging technologies, and drives innovation within the club.',
    initials: 'S',
    photo: '/team/Shamsmitha.jpeg',
    accent: 'cyan',
    socials: {
      linkedin: 'https://www.linkedin.com/in/shamsmitha?utm_source=share_via&utm_content=profile&utm_medium=member_android',
      instagram: 'https://www.instagram.com/shamsmitha.y_31?fqnt=bjNjMmR6NzU5N3Z1',
      github: 'https://github.com/Smitha-1202'
    },
  },
];

// Section 8: Sponsors & Partners (NO fabricated sponsors or fake logos!)
export const sponsorSlots = [
  {
    tier: 'Title Sponsor',
    code: 'TIER-01',
    status: 'Open Slot',
    description: 'Flagship brand visibility across event stage, badges, web hero, and closing awards.',
  },
  {
    tier: 'Gold Partner',
    code: 'TIER-02',
    status: 'Open Slot',
    description: 'Dedicated mentor presence, domain problem statement option, and booth space.',
  },
  {
    tier: 'Community / Tech Partner',
    code: 'TIER-03',
    status: 'Open Slot',
    description: 'Developer credits, hardware kits, API access, workshops, or food & swag support.',
  },
];

export const previousPartnersRef = [
  {
    name: 'Unstop',
    role: 'Registration Platform (HYP 7.0 Ref)',
  },
  {
    name: 'HITAM',
    role: 'Venue Host — Gowdavelly, Hyderabad',
  },
];

// Section 9: FAQ (Retains all 7 HYP 7.0 questions, updated clearly where HYP 8.0 is TBA)
export const faqs = [
  {
    question: 'Who can participate in HYP 8.0?',
    answer:
      'HYP 8.0 welcomes both internal (HITAM) and external college students, with around 200 expected participants. In HYP 7.0, all members of a team had to belong to the same college—confirm exact HYP 8.0 cross-college eligibility before registrations close.',
  },
  {
    question: 'How many people can be on a team?',
    answer:
      'Teams can typically include 2 to 4 members (based on the HYP 7.0 rulebook). Edit src/data/eventData.js if the team size changes for HYP 8.0.',
  },
  {
    question: 'What is the registration fee?',
    answer:
      'Registration fees for HYP 8.0 are currently TBA. As a reference, HYP 7.0 charged ₹1,000 per team for HITAM students and ₹1,200 per team for external college teams. Update once confirmed.',
  },
  {
    question: 'When is the registration deadline?',
    answer:
      'The HYP 8.0 registration deadline will be announced shortly and updated in the central event configuration. For reference, HYP 7.0 closed registrations on Feb 11, 2026 ahead of the Feb 20–21 event.',
  },
  {
    question: 'How do I register for the hackathon?',
    answer:
      'Registration will open via the official platform linked in the Registration section (HYP 7.0 used Unstop). Ensure the active HYP 8.0 registration link is updated before sharing publicly.',
  },
  {
    question: 'Where will the hackathon be held?',
    answer:
      'HYP 7.0 took place offline at the Activity Block, HITAM (Hyderabad Institute of Technology and Management), Gowdavelly, Near Kompally, Medchal, Hyderabad. Confirm the exact HYP 8.0 hall/block once scheduled.',
  },
  {
    question: 'What should I bring to the hackathon?',
    answer:
      'Bring your laptop, charger, valid college student ID card, extension board if helpful, and any hardware or prototyping components you plan to use. Hacking space, power, and event facilities are arranged by HHC.',
  },
];

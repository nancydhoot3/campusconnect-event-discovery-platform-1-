export type Category = "Technology" | "Cultural" | "Design" | "Sports" | "Workshops";

export type EventStatus =
  | "Registration Open"
  | "Filling Fast"
  | "Coming Soon"
  | "Registration Closed";

export interface CampusEvent {
  id: string;
  title: string;
  category: Category;
  short: string;
  description: string;
  dateLabel: string;
  timeLabel: string;
  ts: number;
  venue: string;
  club: string;
  clubId: string;
  interested: number;
  status: EventStatus;
  image: string;
  imageAlt: string;
  badge?: "Trending" | "Featured" | "Coming Soon" | "Freshers' Favourite";
  featured?: boolean;
  eligibility: string;
  seats: string;
  highlights: string[];
  tags: string[];
}

export interface Club {
  id: string;
  name: string;
  category: Category;
  tagline: string;
  description: string;
  members: number;
  image: string;
  imageAlt: string;
  activities: string[];
  meets: string;
  accent: string;
  accentSoft: string;
}

const img = (id: number) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200`;

export const EVENTS: CampusEvent[] = [
  {
    id: "tech-fest",
    title: "Tech Fest 2027: Innovate & Inspire",
    category: "Technology",
    short:
      "Our flagship 3-day tech celebration — robotics demos, AI talks, gaming arena and 40+ stalls from student startups.",
    description:
      "Tech Fest is the biggest week on the college calendar. Expect a packed line-up of keynote talks by alumni working at top tech companies, live robotics demonstrations, an esports arena, a student startup expo and hands-on experience zones. Whether you code every day or have never written a line, there is a corner of Tech Fest made for you. Freshers get a guided tour on Day 1 so you can find your people fast.",
    dateLabel: "Sat, 16 Jan 2027",
    timeLabel: "9:00 AM – 6:00 PM",
    ts: new Date("2027-01-16T09:00:00").getTime(),
    venue: "Main Auditorium & Innovation Block",
    club: "Coding Club",
    clubId: "coding-club",
    interested: 2847,
    status: "Registration Open",
    image: img(5380607),
    imageAlt: "Students working on computers in a dark tech lab during a college fest",
    badge: "Trending",
    featured: true,
    eligibility: "Open to all students — all years and branches",
    seats: "Free entry · 3,000 expected",
    highlights: [
      "Keynotes by alumni at leading tech companies",
      "Robotics & drone demonstration arena",
      "Student startup expo with 40+ stalls",
      "Esports gaming zone and retro arcade",
      "Fresher-friendly guided tours on Day 1",
    ],
    tags: ["tech fest", "robotics", "ai", "gaming", "startup expo", "keynote"],
  },
  {
    id: "cultural-night",
    title: "Cultural Night: Rhythm of Campus",
    category: "Cultural",
    short:
      "One magical evening of dance, music and theatre under the stars — the night the whole campus comes together.",
    description:
      "Cultural Night is where the campus truly comes alive. From high-energy dance crews and live bands to soulful solo performances and a surprise DJ set, this is the evening everyone talks about all semester. First-years are especially welcome — no experience needed, just bring your energy. The open-air amphitheatre, food trucks and fairy lights make it the most photographed night of the year.",
    dateLabel: "Fri, 22 Jan 2027",
    timeLabel: "5:30 PM onwards",
    ts: new Date("2027-01-22T17:30:00").getTime(),
    venue: "Open-Air Amphitheatre",
    club: "Dance Club",
    clubId: "dance-club",
    interested: 3120,
    status: "Filling Fast",
    image: img(4218027),
    imageAlt: "Energetic live concert with performers on a vibrant stage and a large crowd",
    badge: "Featured",
    featured: true,
    eligibility: "Open to all students · Entry wristband required",
    seats: "Limited seats · Wristbands at club desk",
    highlights: [
      "Inter-department dance & music battles",
      "Live band performances and DJ night",
      "Food truck street with 12 stalls",
      "Fairy-light amphitheatre setup",
      "Surprise celebrity guest performance",
    ],
    tags: ["concert", "dance", "music", "dj", "night", "performance"],
  },
  {
    id: "design-week",
    title: "Design Week: Craft & Create",
    category: "Design",
    short:
      "A week of portfolio reviews, poster walls, live sketching and talks with working designers from the industry.",
    description:
      "Design Week is a celebration of everything visual. Browse a student poster wall with 200+ artworks, sit in on live sketching sessions, get your portfolio reviewed by professional designers, and attend talks on UI/UX, illustration and brand design. You do not need to be a design student — if you have ever doodled in a notebook margin, this week is for you. Materials for all hands-on sessions are provided free.",
    dateLabel: "Mon, 25 Jan 2027",
    timeLabel: "10:00 AM – 5:00 PM",
    ts: new Date("2027-01-25T10:00:00").getTime(),
    venue: "Design Studio Block",
    club: "Art & Design Club",
    clubId: "art-design-club",
    interested: 1450,
    status: "Registration Open",
    image: img(5104713),
    imageAlt: "Students working on creative art projects in a bright design studio",
    badge: "Featured",
    featured: true,
    eligibility: "Open to all students · No prior experience needed",
    seats: "Free · Materials provided",
    highlights: [
      "Student poster wall with 200+ artworks",
      "Live sketching and illustration sessions",
      "Portfolio reviews by industry designers",
      "UI/UX and brand design talks",
      "Free materials for all hands-on sessions",
    ],
    tags: ["design", "art", "poster", "sketching", "ui ux", "portfolio"],
  },
  {
    id: "sports-mania",
    title: "Sports Mania: Inter-Department Games",
    category: "Sports",
    short:
      "Cricket, football, basketball and athletics — every department battles for the Sports Mania trophy.",
    description:
      "Sports Mania turns the entire campus into one giant stadium. Inter-department cricket and football leagues, a 100m sprint championship, basketball showdowns and a fun-run for beginners. You can play, cheer from the stands, or volunteer with the organising team — every role matters. House colours, chants and a closing ceremony with medals make it an unforgettable week.",
    dateLabel: "Sat, 6 Feb 2027",
    timeLabel: "7:00 AM onwards",
    ts: new Date("2027-02-06T07:00:00").getTime(),
    venue: "College Sports Complex",
    club: "Sports Club",
    clubId: "sports-club",
    interested: 1980,
    status: "Registration Open",
    image: img(36293965),
    imageAlt: "Cricket match in progress at a college sports field with spectators",
    badge: "Trending",
    featured: true,
    eligibility: "All students · Team trials open to freshers",
    seats: "Free entry for spectators",
    highlights: [
      "Inter-department cricket & football leagues",
      "100m sprint and athletics championship",
      "Beginner-friendly fun-run",
      "House colours, chants and closing ceremony",
      "Medals and the Sports Mania trophy",
    ],
    tags: ["sports", "cricket", "football", "basketball", "athletics", "tournament"],
  },
  {
    id: "hackathon",
    title: "Code Sprint: 36-Hour Hackathon",
    category: "Technology",
    short:
      "Build something real in 36 hours with a team, mentors from industry and ₹1,00,000 in prizes up for grabs.",
    description:
      "Code Sprint is the most intense and rewarding weekend of the year. Form a team of 2–4, pick a problem statement (health, education, environment, campus life and more), and build a working prototype in 36 hours with mentors from industry on call. Never hacked before? Join the beginner track — senior hackers will pair with first-year teams. Winners take home ₹1,00,000 in prizes plus internship interviews.",
    dateLabel: "Sat, 30 Jan 2027",
    timeLabel: "10:00 AM – Sun, 10:00 PM",
    ts: new Date("2027-01-30T10:00:00").getTime(),
    venue: "Innovation Lab, Block C",
    club: "Coding Club",
    clubId: "coding-club",
    interested: 2210,
    status: "Coming Soon",
    image: img(1181260),
    imageAlt: "Three students collaborating on laptops during a hackathon",
    badge: "Coming Soon",
    featured: true,
    eligibility: "Teams of 2–4 · Beginner track for first-years",
    seats: "256 hackers · Food & swag included",
    highlights: [
      "₹1,00,000 prize pool",
      "Industry mentors on call all night",
      "Beginner track with senior buddies",
      "Free food, coffee and hackathon swag",
      "Internship interviews for finalists",
    ],
    tags: ["hackathon", "coding", "competition", "prizes", "team"],
  },
  {
    id: "ai-workshop",
    title: "AI & Machine Learning Workshop",
    category: "Workshops",
    short:
      "A hands-on afternoon where you train your first ML model — no maths degree required, just curiosity.",
    description:
      "Ever wondered how apps recommend videos or detect faces? In this friendly 3-hour workshop you will build and train your very first machine learning model using Python and free cloud tools. The session is designed for absolute beginners — we start from zero, explain everything in plain language, and you leave with a working project you can show off. Laptops are provided if you do not have one.",
    dateLabel: "Tue, 19 Jan 2027",
    timeLabel: "2:00 PM – 5:00 PM",
    ts: new Date("2027-01-19T14:00:00").getTime(),
    venue: "Seminar Hall B",
    club: "Coding Club",
    clubId: "coding-club",
    interested: 1340,
    status: "Registration Open",
    image: img(6424590),
    imageAlt: "Close-up of a laptop screen displaying programming code",
    badge: "Freshers' Favourite",
    eligibility: "Open to all · Basic laptop skills enough",
    seats: "80 seats · Certificate included",
    highlights: [
      "Train your first ML model from scratch",
      "Beginner-friendly, plain-language teaching",
      "Free cloud tools — no setup needed",
      "Take-home project and certificate",
      "Laptops available on request",
    ],
    tags: ["workshop", "ai", "machine learning", "python", "beginner"],
  },
  {
    id: "uiux-bootcamp",
    title: "UI/UX Design Bootcamp",
    category: "Workshops",
    short:
      "Two days of designing real app screens in Figma with a working designer — leave with a portfolio piece.",
    description:
      "This two-day bootcamp takes you from a blank screen to a complete app design in Figma. Day 1 covers design thinking, colour, typography and layout. Day 2 is a guided build-along where you design a full mobile app flow with feedback from a professional product designer. Perfect if you are curious about design but have never opened Figma — we will set everything up together.",
    dateLabel: "Thu, 21 Jan 2027",
    timeLabel: "11:00 AM – 4:00 PM",
    ts: new Date("2027-01-21T11:00:00").getTime(),
    venue: "Design Studio 2",
    club: "Art & Design Club",
    clubId: "art-design-club",
    interested: 980,
    status: "Filling Fast",
    image: img(36731344),
    imageAlt: "Designers presenting sketches in a creative studio",
    eligibility: "Open to all · No design experience needed",
    seats: "60 seats · Certificate included",
    highlights: [
      "Complete app design in Figma",
      "Feedback from a professional designer",
      "Design thinking, colour & typography",
      "Portfolio-ready project",
      "Certificate of completion",
    ],
    tags: ["workshop", "ui ux", "figma", "design", "bootcamp"],
  },
  {
    id: "robotics-showcase",
    title: "Robotics Showcase & Line-Follower Race",
    category: "Technology",
    short:
      "Watch student-built robots race, wrestle and navigate mazes — then try the simulators yourself.",
    description:
      "The Robotics Club opens its lab doors for a day of live demos: line-follower racers, a robot wrestling ring, a maze-solving bot and a robotic arm you can control. Between demos, try the club's simulators and talk to the builders about how they made it all work. If you have ever wanted to build a robot, this is the perfect first step — the club runs a beginner build series every semester.",
    dateLabel: "Wed, 27 Jan 2027",
    timeLabel: "9:30 AM – 3:00 PM",
    ts: new Date("2027-01-27T09:30:00").getTime(),
    venue: "Innovation Block, Ground Floor",
    club: "Robotics Club",
    clubId: "robotics-club",
    interested: 1120,
    status: "Registration Open",
    image: img(9242834),
    imageAlt: "Students assembling a robotics project in an educational lab",
    eligibility: "Open to all students",
    seats: "Free entry · 400 expected",
    highlights: [
      "Line-follower robot racing",
      "Robot wrestling ring demos",
      "Try the simulators yourself",
      "Meet the builders and ask anything",
      "Info on the beginner build series",
    ],
    tags: ["robotics", "race", "demo", "engineering", "showcase"],
  },
  {
    id: "photo-walk",
    title: "Campus Photo Walk: Golden Hour Edition",
    category: "Design",
    short:
      "A guided golden-hour walk across campus with the Photography Club — phones welcome, DSLRs loved.",
    description:
      "Grab your phone or camera and join the Photography Club for a golden-hour walk across the most photogenic corners of campus — the old banyan tree, the library steps, the lake at sunset. Club members will share tips on composition and light as you shoot. The best 20 photos get printed for the end-of-semester exhibition in the main lobby. No experience needed; the walk is as much about making friends as making photos.",
    dateLabel: "Sun, 24 Jan 2027",
    timeLabel: "4:00 PM – 6:30 PM",
    ts: new Date("2027-01-24T16:00:00").getTime(),
    venue: "Main Gate → Central Library",
    club: "Photography Club",
    clubId: "photography-club",
    interested: 760,
    status: "Registration Open",
    image: img(12802245),
    imageAlt: "Young photographer taking pictures outdoors with a DSLR camera",
    badge: "Freshers' Favourite",
    eligibility: "Open to all · Phone cameras welcome",
    seats: "50 walkers · Exhibition entry included",
    highlights: [
      "Golden-hour shooting spots across campus",
      "Composition & lighting tips from club pros",
      "Best photos printed for the lobby exhibition",
      "Great way to meet the Photography Club",
      "Free — just bring your camera or phone",
    ],
    tags: ["photography", "photo walk", "camera", "campus", "golden hour"],
  },
  {
    id: "cricket-league",
    title: "Inter-College Cricket League",
    category: "Sports",
    short:
      "Eight colleges, one trophy. Our home team defends the title — come fill the stands and make some noise.",
    description:
      "The Inter-College Cricket League returns with eight colleges competing across two weekends. Our home team is defending champions, and the home crowd is our biggest advantage. Expect day-night matches, a live commentary booth run by the media club, and food stalls along the boundary. Trials for the college team are open to first-years — if you play cricket, this is your moment.",
    dateLabel: "Sat, 13 Feb 2027",
    timeLabel: "8:00 AM onwards",
    ts: new Date("2027-02-13T08:00:00").getTime(),
    venue: "College Cricket Ground",
    club: "Sports Club",
    clubId: "sports-club",
    interested: 2540,
    status: "Filling Fast",
    image: img(36293966),
    imageAlt: "Daytime cricket match on a large sports field with floodlights",
    badge: "Trending",
    eligibility: "Spectators: all welcome · Players: team trials",
    seats: "Free entry · Stands for 2,000",
    highlights: [
      "8 colleges, 2 weekends of cricket",
      "Home team defends the title",
      "Live commentary and media booth",
      "Food stalls along the boundary",
      "Team trials open to first-years",
    ],
    tags: ["cricket", "sports", "tournament", "league", "match"],
  },
  {
    id: "battle-of-bands",
    title: "Battle of Bands: Unplugged & Loud",
    category: "Cultural",
    short:
      "Twelve college bands, one stage, zero mercy. Vote for your favourite and crown the campus champions.",
    description:
      "Twelve college bands. One stage. A crowd that decides everything. Battle of Bands mixes unplugged acoustic sets with full-throttle electric rounds, and the audience vote counts for 50% of the score — so bring your loudest cheers. Between rounds, the Music Club's open jam session lets anyone grab an instrument. The winning band gets to open Cultural Night.",
    dateLabel: "Fri, 29 Jan 2027",
    timeLabel: "6:00 PM – 10:00 PM",
    ts: new Date("2027-01-29T18:00:00").getTime(),
    venue: "Open-Air Amphitheatre",
    club: "Music Club",
    clubId: "music-club",
    interested: 1890,
    status: "Registration Open",
    image: img(2091374),
    imageAlt: "Energetic live performance featuring guitarists on stage with vibrant lighting",
    eligibility: "Open to all · Band entries via Music Club",
    seats: "Free entry · 1,500 expected",
    highlights: [
      "12 college bands, acoustic + electric rounds",
      "Audience vote decides 50% of the score",
      "Open jam session between rounds",
      "Winners open Cultural Night",
      "Free entry for everyone",
    ],
    tags: ["music", "band", "concert", "battle", "live"],
  },
  {
    id: "poetry-slam",
    title: "Poetry Slam & Open Mic Night",
    category: "Cultural",
    short:
      "A cosy evening of poems, stories and songs in the library courtyard — bring your words or just listen.",
    description:
      "The Literary Club hosts a warm, low-key evening in the library courtyard. Poets, storytellers and singer-songwriters share 3-minute pieces, and the open mic slots are first-come-first-served — yes, first-years can perform too. Chai and snacks are on the house. If performing feels like too much, come as an audience member; some of the best friendships on campus start at this event.",
    dateLabel: "Thu, 28 Jan 2027",
    timeLabel: "5:00 PM – 8:00 PM",
    ts: new Date("2027-01-28T17:00:00").getTime(),
    venue: "Central Library Courtyard",
    club: "Literary Club",
    clubId: "literary-club",
    interested: 640,
    status: "Registration Open",
    image: img(9489775),
    imageAlt: "Two students reading books together in a cosy library setting",
    eligibility: "Open to all · Open mic slots for performers",
    seats: "120 seats · Chai on the house",
    highlights: [
      "Poetry, stories and acoustic songs",
      "Open mic slots — first-years welcome",
      "Cosy library courtyard setting",
      "Free chai and snacks",
      "Low-pressure, friendly audience",
    ],
    tags: ["poetry", "open mic", "literature", "stories", "music"],
  },
  {
    id: "pitch-day",
    title: "Startup Pitch Day: Demo Day",
    category: "Workshops",
    short:
      "Student founders pitch to real investors and mentors — watch ideas turn into companies, live.",
    description:
      "Demo Day is where student startups pitch their ideas to a panel of real investors, founders and mentors from the incubation centre. Even if you are not pitching, attending is a masterclass in how ideas become companies — and a great way to meet the Entrepreneurship Club and find teammates for your own idea. The best pitches win incubation support, seed micro-grants and a spot in the summer accelerator.",
    dateLabel: "Wed, 3 Feb 2027",
    timeLabel: "10:00 AM – 4:00 PM",
    ts: new Date("2027-02-03T10:00:00").getTime(),
    venue: "Incubation Centre, Block A",
    club: "Entrepreneurship Club",
    clubId: "entrepreneurship-club",
    interested: 870,
    status: "Coming Soon",
    image: img(7413913),
    imageAlt: "A student presenting business growth charts during a startup pitch",
    badge: "Coming Soon",
    eligibility: "Open to all · Pitch entries via club",
    seats: "200 seats · Networking lunch included",
    highlights: [
      "Real investors and founder mentors",
      "Learn how ideas become companies",
      "Meet the Entrepreneurship Club",
      "Seed micro-grants for winners",
      "Networking lunch with founders",
    ],
    tags: ["startup", "pitch", "entrepreneurship", "business", "demo day"],
  },
  {
    id: "dance-fusion",
    title: "Dance Fusion: Inter-College Battle",
    category: "Cultural",
    short:
      "Sixteen crews battle across classical, hip-hop and fusion rounds. Registration for teams is now closed.",
    description:
      "Dance Fusion is the most competitive dance event of the year — sixteen crews from across colleges battle through classical, hip-hop and fusion rounds for the Fusion Trophy. Team registrations have closed for this edition, but the audience experience is unmissable: full-stage productions, live judging and a crowd that never sits down. Mark it Interested so you get the reminder, and come early for good seats.",
    dateLabel: "Sat, 23 Jan 2027",
    timeLabel: "4:00 PM – 9:00 PM",
    ts: new Date("2027-01-23T16:00:00").getTime(),
    venue: "Main Auditorium",
    club: "Dance Club",
    clubId: "dance-club",
    interested: 2760,
    status: "Registration Closed",
    image: img(12442276),
    imageAlt: "Contemporary dancers performing a synchronized routine on stage",
    eligibility: "Audience: all welcome · Team entries closed",
    seats: "Auditorium · 900 seats",
    highlights: [
      "16 crews across 3 dance styles",
      "Classical, hip-hop & fusion rounds",
      "Live judging and audience energy",
      "Fusion Trophy for the winners",
      "Come early — seats fill fast",
    ],
    tags: ["dance", "battle", "competition", "performance", "fusion"],
  },
  {
    id: "poster-contest",
    title: "Poster Design Contest: Campus Vibes",
    category: "Design",
    short:
      "Design the official poster for Tech Fest 2027 and see your art on every notice board on campus.",
    description:
      "Design the official poster for Tech Fest 2027 and see your artwork on every notice board, bus stop and Instagram story on campus. Open to all students — the only rule is that your poster must capture what campus life feels like. Winners get their poster printed across the college, a cash prize and a feature in the annual yearbook. Submit online or drop your design at the Design Studio desk.",
    dateLabel: "Fri, 15 Jan 2027",
    timeLabel: "Submissions close 5:00 PM",
    ts: new Date("2027-01-15T17:00:00").getTime(),
    venue: "Online + Design Studio Desk",
    club: "Art & Design Club",
    clubId: "art-design-club",
    interested: 520,
    status: "Registration Open",
    image: img(262034),
    imageAlt: "Paintbrushes in front of an abstract canvas reflecting creativity",
    eligibility: "Open to all students · Solo or team of 2",
    seats: "Free entry · ₹15,000 prize pool",
    highlights: [
      "Winner's poster printed across campus",
      "₹15,000 prize pool",
      "Featured in the annual yearbook",
      "Open to all — no experience needed",
      "Online or in-person submission",
    ],
    tags: ["poster", "design contest", "art", "competition", "prizes"],
  },
];

export const CLUBS: Club[] = [
  {
    id: "coding-club",
    name: "Coding Club",
    category: "Technology",
    tagline: "Where first lines of code become lifelong skills.",
    description:
      "The Coding Club is the friendliest place to start programming on campus. Weekly beginner sessions, hackathon prep, project showcases and a seniors-who-actually-help culture. Whether your goal is your first 'Hello World' or your first internship, someone here has done it before and will walk you through it.",
    members: 1240,
    image: img(41691718),
    imageAlt: "Close-up of colourful programming code on a computer screen",
    activities: [
      "Weekly beginner-friendly coding sessions",
      "Hackathon teams & prep workshops",
      "Monthly project showcase nights",
      "Interview & internship prep circles",
      "Open-source contribution drives",
    ],
    meets: "Every Wednesday · 4:00 PM · Innovation Lab",
    accent: "bg-violet-600",
    accentSoft: "bg-violet-100 text-violet-700",
  },
  {
    id: "robotics-club",
    name: "Robotics Club",
    category: "Technology",
    tagline: "Build it. Break it. Build it better.",
    description:
      "From line-follower bots to a full robot wrestling ring, the Robotics Club builds things that move. The club runs a beginner build series each semester where you assemble your first robot from scratch — no experience, no kit fees, just curiosity and a screwdriver.",
    members: 860,
    image: img(8439008),
    imageAlt: "Two students in lab coats analysing a robotic arm in a laboratory",
    activities: [
      "Beginner robot build series",
      "Line-follower & maze-bot races",
      "Robot wrestling ring events",
      "Electronics & PCB workshops",
      "National robotics competition teams",
    ],
    meets: "Every Tuesday · 5:00 PM · Innovation Block",
    accent: "bg-indigo-600",
    accentSoft: "bg-indigo-100 text-indigo-700",
  },
  {
    id: "photography-club",
    name: "Photography Club",
    category: "Design",
    tagline: "See the campus the way it deserves to be seen.",
    description:
      "The Photography Club shoots everything — fests, sports, portraits and quiet corners of campus. Members run photo walks, editing workshops and the end-of-semester exhibition. Cameras are optional; phones are welcome. If you love capturing moments, you belong here.",
    members: 720,
    image: img(36363423),
    imageAlt: "A group of photographers capturing moments at an event",
    activities: [
      "Golden-hour campus photo walks",
      "Editing & composition workshops",
      "Official coverage of college fests",
      "End-of-semester photo exhibition",
      "Portrait & street photography meets",
    ],
    meets: "Every Friday · 4:30 PM · Central Library Steps",
    accent: "bg-pink-500",
    accentSoft: "bg-pink-100 text-pink-700",
  },
  {
    id: "dance-club",
    name: "Dance Club",
    category: "Cultural",
    tagline: "No experience needed. Just bring your energy.",
    description:
      "The Dance Club is the heartbeat of every cultural night on campus. From classical to hip-hop to fusion, crews rehearse all semester for the big battles. Auditions are friendly and beginners are always welcome — many of our current leads started as first-years who had never danced before.",
    members: 980,
    image: img(12442275),
    imageAlt: "A group of contemporary dancers performing a synchronized routine on stage",
    activities: [
      "Weekly practice sessions for all levels",
      "Cultural Night & Dance Fusion crews",
      "Choreography workshops",
      "Flash mobs & surprise performances",
      "Inter-college battle teams",
    ],
    meets: "Mon, Wed, Sat · 5:30 PM · Amphitheatre",
    accent: "bg-rose-500",
    accentSoft: "bg-rose-100 text-rose-700",
  },
  {
    id: "music-club",
    name: "Music Club",
    category: "Cultural",
    tagline: "Amplify your sound — solo, band or bedroom producer.",
    description:
      "Guitarists, vocalists, drummers, producers — the Music Club is home to every sound on campus. Weekly jams, Battle of Bands, open mics and a recording corner in the media lab. You do not need to be 'good'; you just need to show up with your instrument or your voice.",
    members: 1150,
    image: img(8186275),
    imageAlt: "A musician performing with a guitar on stage near a microphone",
    activities: [
      "Weekly open jam sessions",
      "Battle of Bands & open mics",
      "Music production workshops",
      "Recording corner in the media lab",
      "Cultural Night live acts",
    ],
    meets: "Every Thursday · 6:00 PM · Media Lab",
    accent: "bg-amber-500",
    accentSoft: "bg-amber-100 text-amber-700",
  },
  {
    id: "literary-club",
    name: "Literary Club",
    category: "Cultural",
    tagline: "For everyone who has ever underlined a line in a book.",
    description:
      "The Literary Club is a cosy corner for readers, writers and storytellers. Book discussions, poetry slams, writing workshops and the annual literary fest. Whether you write poetry in your notes app or just love a good book discussion over chai, you will feel at home here.",
    members: 540,
    image: img(9572692),
    imageAlt: "Aerial view of a cosy library with people reading among bookshelves",
    activities: [
      "Monthly book discussion circles",
      "Poetry slams & open mic nights",
      "Creative writing workshops",
      "Annual literary fest",
      "Campus magazine editorial team",
    ],
    meets: "Every Saturday · 11:00 AM · Library Courtyard",
    accent: "bg-emerald-600",
    accentSoft: "bg-emerald-100 text-emerald-700",
  },
  {
    id: "art-design-club",
    name: "Art & Design Club",
    category: "Design",
    tagline: "Make the campus more beautiful, one poster at a time.",
    description:
      "The Art & Design Club designs the posters, merch and visuals of every major college event — and runs workshops so anyone can join in. From UI/UX bootcamps to live sketching and the famous poster wall, this is where creative students turn ideas into things the whole campus sees.",
    members: 890,
    image: img(5756858),
    imageAlt: "Vibrant acrylic paint tubes and brushes on an art studio desk",
    activities: [
      "UI/UX & Figma bootcamps",
      "Poster design for college fests",
      "Live sketching & poster wall",
      "Merch & branding projects",
      "Portfolio review sessions",
    ],
    meets: "Every Monday · 4:00 PM · Design Studio Block",
    accent: "bg-orange-500",
    accentSoft: "bg-orange-100 text-orange-700",
  },
  {
    id: "entrepreneurship-club",
    name: "Entrepreneurship Club",
    category: "Workshops",
    tagline: "Your idea deserves a shot. We will help you take it.",
    description:
      "The Entrepreneurship Club helps students turn ideas into real ventures. Pitch practice, founder talks, Demo Day and connections to the campus incubation centre. You do not need a startup to join — curiosity about how businesses work is enough, and many members join just to learn.",
    members: 640,
    image: img(7413917),
    imageAlt: "A student presenting a startup plan on a whiteboard in a modern office",
    activities: [
      "Pitch practice & founder talks",
      "Demo Day & investor meetups",
      "Business model workshops",
      "Incubation centre connections",
      "Startup case-study discussions",
    ],
    meets: "Every Tuesday · 6:00 PM · Incubation Centre",
    accent: "bg-yellow-500",
    accentSoft: "bg-yellow-100 text-yellow-700",
  },
];

export const CATEGORIES: { name: Category | "All"; label: string }[] = [
  { name: "All", label: "All Events" },
  { name: "Technology", label: "Technology" },
  { name: "Cultural", label: "Cultural" },
  { name: "Design", label: "Design" },
  { name: "Sports", label: "Sports" },
  { name: "Workshops", label: "Workshops" },
];

export const formatCount = (n: number): string => {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, "")}k`;
  return `${n}`;
};

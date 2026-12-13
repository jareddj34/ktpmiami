/**
 * SITE CONTENT
 * ---------------------------------------------------------------------------
 * Chapter copy, links and pillars. Edit text here rather than in
 * components. Anything marked REVIEW needs a decision from the chapter.
 */

export const chapter = {
    name: "Kappa Theta Pi",
    letters: "ΚΘΠ",
    chapterName: "Sigma Chapter",
    school: "University of Miami",
    tagline: "Professional Technology Fraternity",
    summary:
        "A community of like minded individuals with a passion for tech and personal development.",
};

export const navLinks = [
    { label: "About", href: "/about" },
    { label: "Members", href: "/members" },
    { label: "Rush", href: "/rush" },
];

export const socialLinks = [
    { label: "Instagram", handle: "@ktp.umiami", href: "https://www.instagram.com/ktp.umiami/" },
    {
        label: "LinkedIn",
        handle: "Kappa Theta Pi — Sigma Chapter",
        href: "https://www.linkedin.com/company/kappa-theta-pi-sigma-chapter/",
    },
];

/** From the Fall 2026 Open House slides. REVIEW: confirm this is the address to publish. */
export const contactEmail: string | null = "ktp@miami.edu";

export const about = {
    heading: "About Us",
    // Original "About Us" paragraph, unchanged.
    mission: [
        "Kappa Theta Pi stands as the first-ever professional technology fraternity at the University of Miami.",
        "Our focus is on cultivating technological expertise and professionalism among our members.",
        "Beyond skills, we value the bonds of friendship and trust that form the core of effective networking.",
    ],
    /**
     * REVIEW — outdated: this sentence from the old About paragraph describes
     * recruiting the *first* class. It is kept here but not displayed.
     */
    outdated:
        "Join us as we embark on our recruitment for our first ever class, laying the foundation for a lasting KTP legacy at the University of Miami. Explore our website to learn about our founders, the upcoming recruitment process, and our fraternitys vision.",
};

// Original "DEI Commitment" copy, unchanged.
export const deiCommitment = {
    heading: "DEI Commitment",
    paragraphs: [
        "The world of technology is unique, diverse, and multi-faceted. We believe that our brothers should be too. In Kappa Theta Pi, we’re passionate about cultivating an inclusive community that promotes and values diversity. Our dedication to diversity, equity, and inclusion is unwavering; these values are central to our mission and to our impact. We know that having heterogeneous perspectives helps generate better ideas to solve the nuanced problems of a changing — and increasingly diverse — world.",
        "In KTP, we have a responsibility to address structural inequality in our communities as well as the social and cultural dimensions of technology. We are committed to harnessing the best of KTP — our people, platform, and technical innovation — to make lasting change inside and outside of our organization.",
    ],
};

export type PillarIcon = "briefcase" | "network" | "people" | "chip" | "cap";

/**
 * The five official pillars. Names are unchanged. Descriptions and examples
 * come from the Fall 2026 Open House presentation.
 *
 * REVIEW: the presentation's "service and inclusion" activities are grouped
 * under Social Growth, and networking/mentorship under Alumni Connection,
 * because neither has a pillar of its own. Move them if the chapter prefers.
 */
export const pillars: {
    name: string;
    icon: PillarIcon;
    image: string;
    imageAlt: string;
    /** Show the whole landscape (3:2) photo instead of a 4:5 crop. */
    imageWide?: boolean;
    description: string;
    examples: string[];
}[] = [
    {
        name: "Professional Development",
        icon: "briefcase",
        image: "/images/ProfessionalPics/Professional1.JPEG",
        imageAlt: "KTP members in business attire on a rooftop",
        description: "Recruiting season is easier when you go through it together.",
        examples: [
            "Résumé and LinkedIn workshops",
            "Mock interviews and recruiting resources",
            "Guest speakers from companies like Google and Meta",
            "One-on-one mentorship from older brothers",
        ],
    },
    {
        name: "Alumni Connection",
        icon: "network",
        image: "/images/Brotherhood/BrotherhoodFromalSeniors2k26.JPEG",
        imageAlt: "The chapter and its graduating seniors at the 2026 formal",
        imageWide: true,
        description: "Our network doesn’t stop at graduation, or at Miami.",
        examples: [
            "Private networking events",
            "Connections to Sigma alumni and KTP’s national alumni base",
            "Collaborations with DSC and other tech clubs on campus",
        ],
    },
    {
        name: "Social Growth",
        icon: "people",
        image: "/images/Brotherhood/Brotherhood9.JPEG",
        imageAlt: "A big group of KTP members together at a night event",
        imageWide: true,
        description: "Some of our closest friends at UM are people we met here.",
        examples: [
            "Retreats, formals and Big/Little families",
            "Beach trips, Topgolf and intramural sports",
            "Bonding activities every other week",
            "Fundraisers and community service, including teaching kids to code and helping underserved communities build tech skills",
        ],
    },
    {
        name: "Technical Advancement",
        icon: "chip",
        image: "/images/ProfessionalPics/Professional4.JPEG",
        imageAlt: "KTP members on stage at the Horizon AI Hackathon at the University of Miami",
        description: "You learn by building, and it helps to have people building next to you.",
        examples: [
            "Unity, GitHub and LeetCode workshops",
            "Hackathons like Horizon AI, ShellHacks and Hopper Hacks",
            "A personal website competition and sub-group challenges",
            "Member-led projects and committees",
        ],
    },
    {
        name: "Academic Support",
        icon: "cap",
        image: "/images/ProfessionalPics/Professional3.JPEG",
        imageAlt: "Two members working together on laptops",
        description: "There’s almost always a brother in your class, or someone who’s already taken it.",
        examples: [
            "Study groups",
            "Peer mentorship",
            "Project teams and subgroups",
            "Brothers across 21+ majors",
        ],
    },
];

/**
 * Majors our brothers study, from the Fall 2026 Open House presentation
 * ("& more!" on the slide, so the stat reads 21+).
 */
export const disciplines = [
    "Computer Science",
    "Data Science",
    "Information Analysis",
    "UX Design",
    "Business",
    "Computer Engineering",
    "Mechanical Engineering",
    "Cognitive Science",
    "Economics",
    "Physics",
    "International Studies",
    "Philosophy",
    "Entrepreneurship",
    "Music",
    "Energy Science and Policy",
    "Statistics",
    "Art & Design",
    "Interactive Media",
    "Mathematics",
    "Electrical Engineering",
    "Business Tech",
];

/**
 * Community photos used across the site. To add one, drop it in the right
 * public/images/ folder and add a line here. `portrait: true` = taller than wide
 * (as it displays, after phone rotation).
 */
export const communityPhotos = [
    // GroupShots
    { src: "/images/GroupShots/EpsilonClassHero.JPEG", alt: "The Epsilon class in business attire behind giant KΘΠ letters", portrait: false },
    { src: "/images/GroupShots/EtaClassHero.JPEG", alt: "The Eta class in business attire outdoors on campus", portrait: true },
    { src: "/images/GroupShots/BidDayGroup.JPG", alt: "The chapter in matching KΘΠ shirts on bid day", portrait: false },
    { src: "/images/GroupShots/AlphaBeta.jpeg", alt: "The Alpha and Beta classes together", portrait: false },
    { src: "/images/GroupShots/SoccerGame.JPG", alt: "Members at a soccer game", portrait: false },
    // ProfessionalPics
    { src: "/images/ProfessionalPics/FlagPhoto.JPG", alt: "A member holding the Kappa Theta Pi Sigma Chapter flag", portrait: true },
    { src: "/images/ProfessionalPics/Professional2.JPEG", alt: "A member presenting at a tabling event", portrait: true },
    { src: "/images/ProfessionalPics/Professional5.JPEG", alt: "Members with name tags at a hackathon", portrait: false },
    // Brotherhood
    { src: "/images/Brotherhood/Brotherhood1.JPEG", alt: "Four members together at night", portrait: false },
    { src: "/images/Brotherhood/Brotherhood2.JPEG", alt: "Members on a balcony at night", portrait: false },
    { src: "/images/Brotherhood/Brotherhood3.JPEG", alt: "Two members cooking together in a kitchen", portrait: false },
    { src: "/images/Brotherhood/Brotherhood4.JPEG", alt: "Members on the Miami riverwalk", portrait: false },
    { src: "/images/Brotherhood/Brotherhood5.JPEG", alt: "Members grilling at a cookout", portrait: true },
    { src: "/images/Brotherhood/Brotherhood6.JPEG", alt: "Members dressed up for an event", portrait: false },
    { src: "/images/Brotherhood/Brotherhood7.JPEG", alt: "Members in suits at a formal", portrait: false },
    { src: "/images/Brotherhood/Brotherhood8.JPEG", alt: "Members performing music on stage", portrait: true },
    { src: "/images/Brotherhood/Brotherhood10.JPEG", alt: "Members at a climbing gym", portrait: true },
    { src: "/images/Brotherhood/Brotherhood11.JPEG", alt: "Members at a racetrack", portrait: false },
    { src: "/images/Brotherhood/Brotherhood12.JPEG", alt: "Members at a long dinner table", portrait: true },
    { src: "/images/Brotherhood/BrotherhoodFormal2k26.JPG", alt: "Two members with a formal photo frame at the 2026 formal", portrait: true },
    { src: "/images/Brotherhood/BrotherhoodFromalSeniors2k26.JPEG", alt: "The chapter together at the 2026 formal", portrait: false },
    { src: "/images/Brotherhood/BrotherhoodSemiFormal.JPEG", alt: "Members posing at semi-formal", portrait: false },
    { src: "/images/Brotherhood/volleyball.jpg", alt: "Members playing beach volleyball", portrait: true },
    // JerPics/ holds older photos that are intentionally not used on the site.
];

export const photo = (src: string) => {
    const p = communityPhotos.find((p) => p.src === src);
    if (!p) throw new Error(`site.ts: no communityPhotos entry for "${src}"`);
    return p;
};

/**
 * All portfolio content lives here. The portfolio page (static.html) and the
 * project pages (uiotw.html, hidden-teas.html) are generated from this file,
 * so you only ever edit text in one place.
 *
 * Keep this file free of imports: the static page build loads it directly
 * in Node (see vite.config.js).
 *
 * Images go in /public/images/... and are referenced by absolute path.
 */

export const site = {
  title: 'Laura Rissler',
  role: 'UI/UX & Computer Science Student',
  tagline: 'I design and build playful, accessible digital experiences.',
};

/** Project categories (the intro is read out to screen readers on each view). */
export const categories = {
  games: {
    title: 'Game projects',
    intro: 'Small games, jams and interactive experiments.',
  },
  uiux: {
    title: 'UI/UX projects',
    intro: 'Research, interface design and prototypes.',
  },
};

/**
 * A project with `page` and `slides` gets its own page (see projectPage.js):
 * its card on the portfolio links there, and the slides are shown one at a
 * time with arrows. Add the page's HTML file to vite.config.js as well.
 */
export const projects = [
  {
    id: 'hidden-teas',
    category: 'uiux',
    title: 'Hidden Teas App',
    year: '2026',
    page: '/hidden-teas.html',
    // Card: a short looping video instead of a picture (4:3, like the images).
    cardVideo: '/images/HiddenTea_Project/HiddenTea_Video_Short.mp4',
    imageAlt: 'Short preview of the Hidden Teas app',
    brief: [
      'Over the course of the semester, we were tasked with designing a mobile application from concept to final prototype. Working in a team of two, we developed Hidden Teas, a mobile app that helps tea enthusiasts discover and shop from local tea brands across California.',
      'Our goal was to support small, independent tea businesses by increasing their digital visibility while providing customers with an easy and enjoyable way to explore, discover, and purchase locally sourced teas.',
    ],
    links: [{ label: "My teammate's portfolio", href: 'https://abecerra5345.myportfolio.com/' }],
    video: {
      src: '/images/HiddenTea_Project/HiddenTea_Video_Long.mp4',
      title: 'Prototype walkthrough',
    },
    // Each phase gets a heading and one or more Figma embeds (the src of the embed code).
    sections: [
      {
        title: 'User Research, Competitor User Flow & Analysis',
        duration: '2 weeks',
        embeds: [
          { src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=234-1416&embed-host=share' },
        ],
      },
      {
        title: 'Personas, User Flows & Wireframing',
        duration: '3 weeks',
        embeds: [
          { src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=0-1&embed-host=share' },
        ],
      },
      {
        title: 'Prototyping, Low-Fidelity User Testing',
        duration: '2 weeks',
        embeds: [
          { src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=134-2255&embed-host=share' },
          {
            label: 'Updated after feedback',
            src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=297-1627&embed-host=share',
          },
        ],
      },
      {
        title: 'Mood boards, High-fidelity UI & Design Systems',
        duration: '4 weeks',
        embeds: [
          { src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=648-1150&embed-host=share' },
        ],
      },
      {
        title: 'Interactive Prototype and User Testing Round 2',
        duration: '2 weeks',
        embeds: [
          { src: 'https://embed.figma.com/design/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=1178-4394&embed-host=share' },
        ],
      },
    ],
    prototype: {
      title: 'Try the prototype',
      src: 'https://embed.figma.com/proto/ySV79zUoU6TvApyf1bnIOR/Projects?node-id=1265-18008&viewport=-2976%2C169%2C0.55&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1265%3A18008&page-id=1265%3A13030&embed-host=share',
    },
  },
  {
    id: 'ui-of-the-week',
    category: 'uiux',
    title: 'UI of the Week',
    year: '2026',
    page: '/uiotw.html',
    brief: 'Every week, we were tasked to design a unique mobile screen containing different elements.',
    image: '/images/projects/uiotw/title.webp',
    imageAlt: 'Three phone screens from UI of the Week: a language quiz, a car shop and a 3D printing app',
    slides: [
      'Login Page',
      'Buttons & Sliders',
      'Bottom Nav Bar',
      'Progress Bar & App bar',
      'Text fields',
      'Date picker',
      'Checkbox, Switch & Radio Button',
      'List & Bottom Sheets',
      'Badge & Snackbar',
      'Image Carousel',
      'Tab & Tooltip',
      'Landing Page',
    ].map((title, i) => ({
      title,
      image: `/images/projects/uiotw/week-${String(i + 1).padStart(2, '0')}.webp`,
      imageAlt: `UI of the Week ${i + 1}: ${title}`,
    })),
  },
  {
    id: 'operation-moo',
    category: 'games',
    title: 'Operation: Moo',
    year: '2026',
    page: '/operation-moo.html',
    cardVideo: '/images/OperationMoo_Project/OperationMoo_Video_Short_MainMenu.mp4',
    imageAlt: 'The main menu of Operation: Moo',
    brief:
      'Moo is a 2D pixel-art arcade game created in Unity. Players control a cat alien piloting a UFO and must abduct as many cows as possible before time runs out. Successful abductions require completing a timing-based minigame, with better results rewarding additional points and time.',
    links: [{ label: 'View on GitHub', href: 'https://github.com/LauraButterfly/Operation-Moo' }],
    // Playable Unity Web build (in public/games/operation-moo). It only loads after a click.
    game: {
      src: '/games/operation-moo/index.html',
      width: 960,
      height: 600,
      cover: '/images/OperationMoo_Project/OperationMoo_Video_Short_MainMenu.mp4',
      note: 'Best played on a computer with a keyboard.',
      controls: [
        ['WASD', 'Move the UFO'],
        ['E', 'Tractor beam (when a cow is in range)'],
        ['Space / Click', 'Stop the marker in the minigame'],
        ['Esc', 'Pause'],
      ],
    },
    // "From idea to final game": what changed from the design document.
    story: {
      title: 'From Idea to Final Game',
      intro:
        'Before building the game, I wrote a design document with the idea, mechanics, controls and scope. The inhabitants of planet Meowcury have run out of milk, so a cute alien cat flies to Earth to abduct as many cows as possible. Some things changed along the way:',
      changes: [
        {
          title: 'A new abduction minigame',
          text: "My first idea was inspired by the fishing minigame in Stardew Valley. I switched to a timing-based minigame with three results, Perfect, Good and Miss, because it was much easier to balance within the project's scope.",
        },
        {
          title: 'Stunned cows instead of penalties',
          text: "Instead of losing points, a missed cow is stunned for a moment with spinning stars around its head and can't be abducted again until it recovers.",
        },
        {
          title: 'Rewards instead of combos',
          text: 'The planned combo bonus was cut for time. Instead, a Perfect gives +100 points and +3 seconds, and a Good gives +50 points.',
        },
        {
          title: 'A cow spawner',
          text: "Not in the original plan: cows respawn at spawn points the player can't currently see, so there are always cows to find while chasing a new high score.",
        },
        {
          title: 'Countdown and feedback',
          text: 'Also new: a 3-2-1-GO countdown before each round, and Perfect, Good or Miss text that shows what you earned.',
        },
      ],
    },
    // Drawings shown in "Art I Made". `pixel: true` keeps pixel art sharp when scaled.
    art: {
      title: 'Art I Made',
      intro:
        'The farm, the cows and the environment come from an asset pack. I drew the main menu background, the title and the UFO myself, and customized the button and UI colors.',
      items: [
        {
          src: '/images/OperationMoo_Project/art/main-menu.webp',
          width: 1920,
          height: 1080,
          alt: 'Pixel-art main menu: an alien cat in a UFO abducting a cow above a farm at night',
          caption: 'Main menu background',
          wide: true,
        },
        {
          src: '/images/OperationMoo_Project/art/title.webp',
          width: 724,
          height: 300,
          alt: 'The Operation: Moo logo in green and pink pixel letters',
          caption: 'Title',
          pixel: true,
        },
        {
          src: '/images/OperationMoo_Project/art/ufo-final.webp',
          width: 540,
          height: 380,
          alt: 'The final UFO sprite with the green alien cat inside',
          caption: 'UFO sprite',
          pixel: true,
        },
        {
          src: '/images/OperationMoo_Project/art/ufo-mockups.webp',
          width: 456,
          height: 560,
          alt: 'Two UFO mockups: an earlier, bigger design above the final small sprite',
          caption: 'UFO mockups',
          pixel: true,
        },
      ],
    },
    credits: [
      {
        text: 'Farm, cow and environment assets:',
        label: 'Tiny Farm RPG by maevedevs',
        href: 'https://maevedevs.itch.io/farm-rpg',
      },
    ],
    // Long videos live on YouTube (files over 25 MB can't be deployed); give the video's id.
    video: { youtube: 'p8XaiqDnKCc', title: 'Gameplay' },
    clips: [
      {
        title: 'Beat the Minigame and Abduct Cows',
        src: '/images/OperationMoo_Project/OperationMoo_Video_Clip_Cow_Abduction.mp4',
      },
    ],
  },
  {
    id: 'campusxp',
    category: 'uiux',
    title: 'CampusXP App (German)',
    year: '2024',
    page: '/campusxp.html',
    image: '/images/projects/campusxp/card.webp',
    imageAlt: 'The CampusXP logo: a line-drawn cat peeking up, wearing a graduation cap',
    brief: [
      'In a group of four, we were tasked with designing an app that uses augmented reality (AR) and helps students at Karlsruhe University of Applied Sciences (HKA).',
      'Our idea was CampusXP: a gamified, personalized campus app with quests and a leveling system, so everyday student life feels like a game.',
    ],
    galleries: [
      {
        title: 'Sketches',
        intro: 'First ideas for the app and for how AR could guide students around campus.',
        columns: 2,
        items: [
          { src: '/images/projects/campusxp/app-sketch.webp', width: 788, height: 1358, alt: 'Sketch of the profile screen: an avatar with a level badge, a pink cloud background, Badges and Pet tiles and a bottom navigation bar', caption: 'App sketch' },
          { src: '/images/projects/campusxp/ar-concept.webp', width: 1600, height: 1181, alt: 'AR concept on a photo of a university hallway: a floating to-do list of lectures, a level bar, and a big arrow pointing to room E305', caption: 'AR concept' },
        ],
      },
      {
        title: 'Logo & Icons',
        columns: 2,
        items: [
          { src: '/images/projects/campusxp/logo.webp', width: 601, height: 564, alt: 'The CampusXP logo: a line-drawn cat peeking up, wearing a graduation cap', caption: 'Logo' },
          { src: '/images/projects/campusxp/icons.webp', width: 1600, height: 1243, alt: 'Hand-drawn app icons in brown and orange: home, shop, settings, location, profile, task list, pencil and progress rings', caption: 'Icons' },
        ],
      },
    ],
    embeds: [
      {
        title: 'Whiteboard',
        intro: 'Where we started: sketches, personas, and figuring out what we wanted the app to do.',
        src: 'https://embed.figma.com/design/AsKKK0keBazNRfeqAvR37v/CampusXP_Ideen?node-id=0-1&embed-host=share',
      },
      {
        title: 'Low-fidelity wireframes',
        src: 'https://embed.figma.com/design/jReLZRkrWHfzkdsmEeX0dX/CampusXP_Wireframes?node-id=7-4&embed-host=share',
      },
      {
        title: 'Figma design file',
        src: 'https://embed.figma.com/design/Z2hwEeEh43aekeX4U48cGv/04_Prototype_CampusXP_Kasparet_Schuebel_Rissler_Foaleng?node-id=0-1&embed-host=share',
      },
    ],
    prototype: {
      title: 'Try the prototype',
      src: 'https://embed.figma.com/proto/Z2hwEeEh43aekeX4U48cGv/04_Prototype_CampusXP_Kasparet_Schuebel_Rissler_Foaleng?node-id=414-13809&viewport=-83%2C243%2C0.05&scaling=scale-down&content-scaling=fixed&starting-point-node-id=414%3A13809&show-proto-sidebar=1&page-id=0%3A1&embed-host=share',
    },
  },
  {
    id: 'artace',
    category: 'uiux',
    title: 'Artace Website (German)',
    year: '2023',
    page: '/artace.html',
    image: '/images/projects/artace/logo-final.webp',
    imageAlt: 'The Artace logo: a moth resting on clouds above the word ARTACE',
    brief: [
      'For this web design project, we were tasked with creating a website that tells a story as you scroll.',
      'I created Artace, a fairy, and built a fantasy world and story around her, inspired by puppet theater. Every asset is hand-drawn by me in Procreate. The project also included designing a logo. The website is in German.',
    ],
    tools: ['Figma', 'Procreate', 'Adobe Illustrator', 'Adobe Photoshop'],
    video: { youtube: 'eqNb_bEJQHs', title: 'Scrolling through the website' },
    // Picture galleries, shown after the video. columns: 2 = two per row; wide: true = full row.
    galleries: [
      {
        title: 'Characters',
        intro: 'Artace, the fairy puppet, and her companion Cosmo, a celestial cat. Both hand-drawn in Procreate.',
        columns: 2,
        items: [
          { src: '/images/projects/artace/artace.webp', width: 1197, height: 1600, alt: 'Artace, a fairy puppet with long brown hair, a sparkly pink dress and pale wings, on a wooden stick', caption: 'Artace' },
          { src: '/images/projects/artace/cosmo.webp', width: 597, height: 739, alt: 'Cosmo, a dark blue cat with constellations on its fur, a cloud tail, little wings and a star', caption: 'Cosmo' },
        ],
      },
      {
        title: 'Logo',
        intro: 'I sketched lots of moth and cloud ideas, narrowed them down to five versions, and refined the final logo.',
        columns: 2,
        items: [
          { src: '/images/projects/artace/logo-final.webp', width: 1600, height: 1200, alt: 'The final Artace logo: a black and white moth resting on clouds above the word ARTACE', caption: 'Final logo', wide: true },
          { src: '/images/projects/artace/logo-sketches.webp', width: 1600, height: 1200, alt: 'A page of logo sketches: many small moths and clouds, with handwritten notes and feedback', caption: 'Sketches' },
          { src: '/images/projects/artace/logo-versions.webp', width: 1600, height: 1200, alt: 'Five numbered versions of the moth logo with the word ARTACE', caption: 'Five versions' },
        ],
      },
      {
        title: 'Concept Sketches',
        intro: 'Before designing in Figma, I sketched the scenes, the layout and the characters.',
        columns: 2,
        items: [
          { src: '/images/projects/artace/website-concept.webp', width: 1600, height: 669, alt: 'Storyboard of the website: a red theater curtain opens onto stage scenes with Artace, a pop-up about Cosmo, a school and a library', caption: 'Website concept', wide: true },
          { src: '/images/projects/artace/layout-sketch.webp', width: 1600, height: 1200, alt: 'Layout sketch: the ARTACE title and a framed Artace on dark blue, next to a pink text page with Cosmo', caption: 'Layout sketch' },
          { src: '/images/projects/artace/character-sketches.webp', width: 1600, height: 1409, alt: 'Pencil sketches of Artace in two sizes', caption: 'Character sketches' },
        ],
      },
    ],
    embeds: [
      {
        title: 'Figma design file',
        src: 'https://embed.figma.com/design/zyDCEiYP2YZfc2FhY1x0fj/05_Webdesign_Laura_Rissler?node-id=0-1&embed-host=share',
      },
    ],
    prototype: {
      title: 'Try the prototype',
      src: 'https://embed.figma.com/proto/zyDCEiYP2YZfc2FhY1x0fj/05_Webdesign_Laura_Rissler?node-id=2-2&viewport=353%2C615%2C0.08&scaling=scale-down&content-scaling=fixed&starting-point-node-id=2%3A2&page-id=0%3A1&embed-host=share',
    },
  },
];

export const about = {
  title: "Hey, I'm Laura!",
  paragraphs: [
    "I'm 24 years old and currently studying Media Informatics at Karlsruhe University of Applied Sciences in Germany.",
    "I've always loved being creative, and what excites me most about my field is the opportunity to combine creativity with technology. I'm particularly interested in UI/UX design, game design, and game development.",
    'I enjoy bringing ideas to life, experimenting with different visual styles, and creating interactive experiences that are both meaningful and fun to explore.',
    "I'm always curious to learn something new, challenge myself, and find creative ways to solve problems.",
  ],
  skills: [],
};

/** Shown under About me. Add `email` or `intro` here to show those too. */
export const contact = {
  title: 'Find me online',
  links: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/laura-rissler-27a054332' },
    { label: 'Dribbble', href: 'https://dribbble.com/laura-butterfly' },
    { label: 'GitHub', href: 'https://github.com/LauraButterfly' },
  ],
};

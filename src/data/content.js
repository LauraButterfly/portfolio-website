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
    },
    // Long videos live on YouTube (files over 25 MB can't be deployed); give the video's id.
    video: { youtube: 'p8XaiqDnKCc', title: 'Gameplay' },
    clips: [
      {
        title: 'Beat the Minigame and Abduct Cows',
        src: '/images/OperationMoo_Project/OperationMoo_Video_Clip_Cow_Abduction.mp4',
      },
    ],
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

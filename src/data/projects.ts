import libreOfficeImg from "../assets/LibreOfficeAI.png";

interface LegacyProjectImage {
  small: string;
  medium: string;
  large: string;
  fallback: string;
  alt: string;
  className?: string;
}

interface OptimisedProjectImage {
  src: ImageMetadata;
  alt: string;
  className?: string;
}

export type ProjectImage = LegacyProjectImage | OptimisedProjectImage;

interface TechItem {
  name: string;
  logo: string;
}

interface ProjectLink {
  text: string;
  url: string;
  icon: string;
}

export interface Project {
  title: string;
  shortDescription: string;
  image: ProjectImage;
  video: string | null;
  fullDescription: string[];
  tech: TechItem[];
  links: ProjectLink[];
}

export const isOptimisedImage = (
  img: ProjectImage,
): img is OptimisedProjectImage => "src" in img && typeof img.src !== "string";

export const projects: Project[] = [
  {
    title: "AI Assistant for LibreOffice",
    shortDescription:
      "Windows app integrating local AI with LibreOffice Writer and Impress, allowing you to create and edit documents and presentations using a chat interface.",
    image: {
      src: libreOfficeImg,
      alt: "LibreOffice AI",
      className: "project__image video_replace",
    },
    video: "/resources/video/LibreOfficeAI_demo.mp4",
    fullDescription: [
      "For my dissertation project, I worked on an application integrating local AI with the open-source software LibreOffice. The aim was to make it possible to bring AI capabilities to LibreOffice without requiring an expensive subscription.",
      "I built the application for Windows using C# and the WinUI3 GUI framework.",
      "To interface with LibreOffice, I used an MCP Server connected to LibreOffice's built-in UNO API. The MCP server exposed a set of tools which could perform actions in Writer and Impress.",
      "Inside my application, I ran a local AI model (Qwen 3), using Ollama. By connecting to the MCP Server, the AI could respond to requests by performing actions in LibreOffice.",
      "For example, if you ask it to create a presentation on a topic, it would generate an Impress presentation, apply a template, and add some initial slides with headers and bullet-points.",
      "This project taught me a huge amount, especially about the architecture of AI applications, and how to optimise local AI performance.",
      "If you're curious about the project, you can find more details (and the code) in the Github repo below."
    ],
    tech: [
      {
        name: "C#",
        logo: "/resources/img/logos/csharp_logo.svg",
      },
      {
        name: "WinUI3",
        logo: "/resources/img/logos/winui3_logo.svg",
      },
      { name: "Ollama", logo: "/resources/img/logos/ollama_logo.svg" },
      {
        name: "MCP",
        logo: "/resources/img/logos/mcp_logo.svg",
      },
      {
        name: "Python",
        logo: "/resources/img/logos/python_logo.svg",
      },
      {
        name: "Qwen 3",
        logo: "/resources/img/logos/qwen_logo.svg",
      },
      {
        name: "Pytest",
        logo: "/resources/img/logos/pytest_logo.svg"
      }
    ],
    links: [
      {
        text: "Source code",
        url: "https://github.com/bthompson-dev/LibreOfficeAI",
        icon: "/resources/img/logos/github_logo.svg",
      },
    ],
  },
  {
    title: "Sapphic Bison Internal Platform",
    shortDescription:
      "Secure management system to handle blood test orders using Next.js, Prisma & PostgreSQL",
    image: {
      small: "/resources/img/sapphic-bison-small.webp",
      medium: "/resources/img/sapphic-bison-medium.webp",
      large: "/resources/img/sapphic-bison-large.webp",
      fallback: "/resources/img/sapphic-bison-large.png",
      alt: "Sapphic Bison Internal Platform",
      className: "project__image video_replace",
    },
    video: "/resources/video/sapphic_bison_dashboard.mp4",
    fullDescription: [
      "Together with a team of students at UCL, I built an order management platform for Sapphic Bison, a non-profit organisation providing blood tests for trans people across the UK.",
      "The platform was designed to provide easy order tracking and management alongside data analytics, internal notifications, and integration with email and lab APIs.",
      "For the frontend, I used Next.js and Material UI to create a full operational dashboard that allows staff members to view and change order details, manage profiles and permissions, generate PDF test results, and visualise order trends.",
      "On the backend, I used a PostgreSQL database with Prisma for ORM. Secure authentication and authorisation was implemented using Auth.js.",
    ],
    tech: [
      { name: "Next.js", logo: "/resources/img/logos/nextjs_logo.svg" },
      { name: "Material UI", logo: "/resources/img/logos/mui_logo.svg" },
      { name: "React", logo: "/resources/img/logos/react_logo.svg" },
      { name: "TypeScript", logo: "/resources/img/logos/typescript_logo.svg" },
      { name: "PostgreSQL", logo: "/resources/img/logos/postgresql_logo.svg" },
      { name: "Prisma", logo: "/resources/img/logos/prisma_logo.svg" },
      { name: "Auth.js", logo: "/resources/img/logos/nextauth.svg" },
    ],
    links: [],
  },
  {
    title: "Album of the Year Website",
    shortDescription:
      "Fullstack project, built with the MERN stack, which shows users a list of selected albums filtered by year & genre",
    image: {
      small: "/resources/img/taoty_screenshot-small.webp",
      medium: "/resources/img/taoty_screenshot-medium.webp",
      large: "/resources/img/taoty_screenshot-large.webp",
      fallback: "/resources/img/taoty_screenshot-medium.png",
      alt: "Album of the Year Website",
    },
    video: null,
    fullDescription: [
      "At the end of every year, I like to put together a list of my favourite albums.",
      "So I had the idea to put this online, as a visual record of all the albums I'd enjoyed over the years. I also wanted it to be possible to filter the albums by year, genre, and if they had been selected as the 'winner' of that year.",
      "It seemed like an ideal opportunity to use React, as I could then dynamically generate the list of albums depending on the filters selected by the user. On the backend, I used an Express router with NodeJS, and connected the site to a MongoDB database stored on MongoDB Atlas.",
      "I still have plans to develop the site further, as I think there's lots of potential extra functionality that could be added!",
    ],
    tech: [
      { name: "React", logo: "/resources/img/logos/react_logo.svg" },
      { name: "NodeJS", logo: "/resources/img/logos/node-js_logo.svg" },
      { name: "Express", logo: "/resources/img/logos/expressjs_logo.svg" },
      { name: "MongoDB", logo: "/resources/img/logos/mongoDB_logo.svg" },
      { name: "HTML", logo: "/resources/img/logos/html_logo.svg" },
      { name: "CSS", logo: "/resources/img/logos/css_logo.svg" },
      { name: "SASS", logo: "/resources/img/logos/sass_logo.svg" },
      { name: "JavaScript", logo: "/resources/img/logos/javascript_logo.svg" },
    ],
    links: [
      {
        text: "Live website",
        url: "https://taoty.co.uk/",
        icon: "/resources/img/link-icon.svg",
      },
      {
        text: "Source code",
        url: "https://github.com/bthompson-dev/taoty/",
        icon: "/resources/img/logos/github_logo.svg",
      },
    ],
  },
  {
    title: "Tutoring Website",
    shortDescription:
      "Personal website to advertise tutoring business, created with HTML, CSS & JavaScript",
    image: {
      small: "/resources/img/benthompsontutoring_screenshot-small.webp",
      medium: "/resources/img/benthompsontutoring_screenshot-medium.webp",
      large: "/resources/img/benthompsontutoring_screenshot-large.webp",
      fallback: "/resources/img/benthompsontutoring_screenshot-medium.png",
      alt: "Tutoring Website",
    },
    video: null,
    fullDescription: [
      "My first website, made to advertise my business as a tutor of English and Maths.",
      "This was one of the inspirations in teaching myself to code, as I knew a personal website would be beneficial. I decided to make it from scratch with HTML, CSS & JavaScript, and learnt a lot along the way!",
      "Fully responsive for mobile layouts and optimized for SEO.",
    ],
    tech: [
      { name: "HTML", logo: "/resources/img/logos/html_logo.svg" },
      { name: "CSS", logo: "/resources/img/logos/css_logo.svg" },
      { name: "JavaScript", logo: "/resources/img/logos/javascript_logo.svg" },
    ],
    links: [
      {
        text: "Live website",
        url: "https://benthompsontutoring.co.uk",
        icon: "/resources/img/link-icon.svg",
      },
      {
        text: "Source code",
        url: "https://github.com/bthompson-dev/benthompsontutoring-public",
        icon: "/resources/img/logos/github_logo.svg",
      },
    ],
  },
];

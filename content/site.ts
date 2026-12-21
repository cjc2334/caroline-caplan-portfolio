// ─────────────────────────────────────────────────────────────
//  All of the site's words, links and images live in this file.
//  To add a project: copy one of the objects in `projects`,
//  change the fields, and drop its images into /public/images.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Caroline Caplan",
  email: "cjc2334@columbia.edu",
  linkedin: "https://www.linkedin.com/in/carolinecaplan/",
  resume:
    "https://drive.google.com/file/d/1dz-xC-5Vc3oChFmveBOOp5pnBxMUThij/view?usp=sharing",
  headshot: "/images/headshot.jpg",
  bio: "Caroline Caplan is an Urban Planning graduate student at Columbia University. Caroline's interests include community building, pedestrian safety, third spaces, and improving communities through better use of public spaces.",
};

export type Img = { src: string; alt: string; width: number; height: number };

export type Block =
  | { type: "button"; label: string; href: string }
  | { type: "text"; text: string }
  /** `size` is the share of the content column the image fills, e.g. 0.5 = half */
  | { type: "image"; image: Img; size?: number }
  | { type: "gallery"; images: Img[] };

export type Project = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  blocks: Block[];
};

const reportPage = (n: number): Img => ({
  src: `/images/open-streets/page-${String(n).padStart(2, "0")}.jpg`,
  alt: `Open Streets report, page ${n}`,
  // the cover is a single page, the rest are two-page spreads
  width: n === 1 ? 1483 : 2400,
  height: n === 1 ? 1146 : 927,
});

export const projects: Project[] = [
  {
    slug: "where-should-open-streets-be-prioritized",
    title: "Where Should Open Streets be Prioritized?",
    description:
      "A multi-criteria decision analysis in ArcGIS Pro to rank Brooklyn neighborhoods for future Open Streets; final report designed in Illustrator and InDesign",
    cover: "/images/cover-open-streets.jpg",
    blocks: [
      {
        type: "button",
        label: "View full report (PDF)",
        href: "https://drive.google.com/file/d/1M7QzM6fDI9iR8Eu-kwyI-SViTqbnHs3X/view?usp=drive_link",
      },
      {
        type: "gallery",
        images: Array.from({ length: 12 }, (_, i) => reportPage(i + 1)),
      },
    ],
  },
  {
    slug: "the-same-ification-of-nyc",
    title: "The Same-ification of NYC",
    description:
      "A data analysis conducted using Python to assess the history & impact of VC-backed chains on New York City neighborhoods",
    cover: "/images/cover-same-ification.jpg",
    blocks: [
      {
        type: "button",
        label: "View full analysis",
        href: "https://cjc2334.github.io/sameness-nyc/",
      },
      {
        type: "image",
        size: 0.5,
        image: {
          src: "/images/same-ification.png",
          alt: "Chart from The Same-ification of NYC analysis",
          width: 968,
          height: 628,
        },
      },
      {
        type: "text",
        text: "Through this analysis, I found that these chains contribute to sameness across the city. They take expensive, often vacant spaces in already wealthy neighborhoods, and they replace a wide variety of businesses with the same three brands.",
      },
    ],
  },
  {
    slug: "hostile-architecture-public-spaces",
    title: "Hostile Architecture & Public Spaces",
    description:
      "An essay discussing how hostile architecture, such as the metal leaning bars in the West Fourth Street-Washington Square subway station, contributes to the transformation of public spaces",
    cover: "/images/cover-hostile-architecture.jpg",
    blocks: [
      {
        type: "button",
        label: "View final paper (PDF)",
        href: "https://drive.google.com/file/d/1I7rIWYrP7zDTvK92OhTvbW1yZCr-KOui/view?usp=sharing",
      },
      {
        type: "image",
        size: 0.34,
        image: {
          src: "/images/hostile-architecture.png",
          alt: "Hostile Architecture & Public Spaces paper",
          width: 1650,
          height: 1275,
        },
      },
      {
        type: "text",
        text: "Using a theoretical planning lens, I assess the MTA's definition of efficiency and how efficiency has been prioritized over community, making public spaces only accessible to certain parts of the city's population",
      },
    ],
  },
];

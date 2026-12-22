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
  bio: "Caroline Caplan is an Urban Planning graduate student at Columbia University. Caroline is interested in how streets and public spaces can become safer places that build community.",
};

export type Img = { src: string; alt: string; width: number; height: number };

export type Block =
  | { type: "button"; label: string; href: string }
  | { type: "text"; text: string }
  /**
   * Shown in a matching 3:2 frame; clicking opens the whole image.
   * `size` is the share of the content column the frame fills, e.g. 0.5 = half.
   * `fit: "contain"` shows all of the image instead of filling the frame.
   * `position` picks which part shows when cropped, e.g. "50% 90%" = near the bottom.
   */
  | {
      type: "image";
      image: Img;
      size?: number;
      fit?: "cover" | "contain";
      position?: string;
      credit?: { text: string; source: string; href: string };
    }
  | { type: "gallery"; images: Img[] };

export type Project = {
  slug: string;
  title: string;
  description: string;
  cover: string;
  blocks: Block[];
};

export const projects: Project[] = [
  {
    slug: "where-should-open-streets-be-prioritized",
    title: "Where Should Open Streets be Prioritized?",
    description:
      "A multi-criteria decision analysis in ArcGIS Pro to rank Brooklyn neighborhoods for future Open Streets; final report designed in Illustrator and InDesign",
    cover: "/images/cover-open-streets-road.png",
    blocks: [
      {
        type: "button",
        label: "View full report (PDF)",
        href: "https://drive.google.com/file/d/1M7QzM6fDI9iR8Eu-kwyI-SViTqbnHs3X/view?usp=drive_link",
      },
      {
        type: "image",
        size: 0.6,
        image: {
          src: "/images/bedstuy-map.webp",
          alt: "Map of western Bedford-Stuyvesant with a close-up of land use between Nostrand and Tompkins Avenues, showing the streets recommended as future Open Streets",
          width: 2400,
          height: 1600,
        },
      },
      {
        type: "text",
        text: "This analysis found that Bed-Stuy and surrounding neighborhoods would be well suited for future Open Streets, based on various factors such as air quality, bike access, and pedestrian & cyclist injuries.",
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
        size: 0.6,
        position: "50% 93%",
        image: {
          src: "/images/IMG_7517.jpg",
          alt: "Closed Blank Street coffee shop covered in graffiti",
          width: 1400,
          height: 2009,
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
        size: 0.6,
        image: {
          src: "/images/archivalimage.jpg",
          alt: "Archival black-and-white photo of people sitting and standing on an elevated train platform in Sunnyside, Queens",
          width: 2400,
          height: 1592,
        },
        credit: {
          text: "M. H. Hubacher, People waiting for an IRT subway train, 1954.",
          source: "The New York Public Library",
          href: "https://digitalcollections.nypl.org/items/1f465670-7c2d-0133-4d1e-00505686a51c",
        },
      },
      {
        type: "text",
        text: "Using a theoretical planning lens, I assessed the MTA's definition of efficiency and how prioritizing it over community has made public spaces accessible only to certain groups of New Yorkers.",
      },
    ],
  },
];

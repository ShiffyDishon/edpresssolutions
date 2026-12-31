export type PortfolioCategory = "cover-and-interior" | "interior-typesetting";

export type PortfolioProject = {
  id: string;
  title: string;
  publisher?: string;
  category: PortfolioCategory;
  coverImage?: string;
  interiorImages: string[];
  description: string;
};

const image = (name: string) => `/images/portfolio/${name}.webp`;

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "rabbi-ben-levi",
    title: "The Story of Rabbi Ben Levi",
    publisher: "Gefen Publishers",
    category: "interior-typesetting",
    interiorImages: [image("rabbi-ben-levi")],
    description: "Design and typesetting for the book interior.",
  },
  {
    id: "machon-hamahadir-kuntress",
    title: "Kuntress",
    publisher: "Machon Hamahadir",
    category: "interior-typesetting",
    interiorImages: [image("machon-hamahadir-kuntress")],
    description: "Design and typesetting of a Kuntress.",
  },
  {
    id: "steinsaltz-english-tanakh",
    title: "Steinsaltz English Tanakh",
    publisher: "Koren Publishers Jerusalem",
    category: "interior-typesetting",
    coverImage: "/images/portfolio/steinsaltz-tanakh-cover.png",
    interiorImages: [image("steinsaltz-english-tanakh")],
    description: "Interior layout for the three-volume English Tanakh.",
  },
  {
    id: "tfutza-biography",
    title: "Biography",
    publisher: "Tfutza Publishers",
    category: "interior-typesetting",
    interiorImages: [image("tfutza-biography")],
    description: "Biography layout.",
  },
  {
    id: "jamie-geller-cookbook",
    title: "Jamie Geller cookbook",
    publisher: "Feldheim Publishers",
    category: "cover-and-interior",
    coverImage: "/images/portfolio/jamie-geller-cookbook-cover.jpg",
    interiorImages: [image("jamie-geller-cookbook")],
    description: "Typesetting, converted from English to Hebrew.",
  },
  {
    id: "israel-bible",
    title: "The Israel Bible",
    publisher: "Israel365",
    category: "cover-and-interior",
    coverImage: "/images/portfolio/israel-bible-cover.png",
    interiorImages: [image("israel-bible")],
    description: "Sample from a 2,000-page project.",
  },
  {
    id: "oz-vehadar-multilingual",
    title: "Multilingual, multi-text layouts",
    publisher: "Oz Vehadar",
    category: "interior-typesetting",
    interiorImages: [image("oz-vehadar-multilingual")],
    description: "Complex multilingual layouts with five texts per page.",
  },
  {
    id: "talmud-color-coded-table",
    title: "Color-coded Talmud table",
    category: "cover-and-interior",
    interiorImages: [image("talmud-color-coded-table")],
    description: "A complex, color-coded visual reference.",
  },
  {
    id: "garsiel-academic-work",
    title: "Academic work",
    category: "cover-and-interior",
    interiorImages: [image("garsiel-academic-work")],
    description: "Layout of a 600-page project for Professor Garsiel at Bar-Ilan University.",
  },
  {
    id: "koren-full-color-mishnah",
    title: "Full-color Mishnah",
    publisher: "Koren Publishers Jerusalem",
    category: "cover-and-interior",
    interiorImages: [image("koren-full-color-mishnah")],
    description: "Full-color Mishnah layout with illustrations.",
  },
  {
    id: "steinsaltz-rambam",
    title: "Steinsaltz Rambam",
    publisher: "Koren Publishers Jerusalem",
    category: "interior-typesetting",
    coverImage: "/images/portfolio/steinsaltz-rambam-cover.png",
    interiorImages: [image("steinsaltz-rambam")],
    description: "Layout of ten volumes of Steinsaltz Rambam.",
  },
];

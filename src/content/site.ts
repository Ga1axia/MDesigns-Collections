import roomSet1 from "../../Images/RoomSet1.png";
import roomSet2 from "../../Images/RoomSet2.png";
import roomSet4 from "../../Images/RoomSet4.jpeg";
import doorDemo from "../../Images/DoorDemo.jpeg";
import rugDemo from "../../Images/RugDemo.jpeg";
import decorDemo from "../../Images/DecorDemo.jpeg";
import logoWhite from "../../logos/M-Designs-Collections-Logo-WhiteText-Transparent-6968px.png";
import logoBlack from "../../logos/M-Designs-Collections-Logo-BlackText-Transparent-9600px.png";

export const assets = {
  roomSet1,
  roomSet2,
  roomSet4,
  doorDemo,
  rugDemo,
  decorDemo,
  logoWhite,
  logoBlack,
} as const;

export const heroImages = [roomSet1, roomSet2, roomSet4] as const;

export const navLinks = [
  { label: "Furniture", href: "#furniture" },
  { label: "Windows & Doors", href: "#windows-doors" },
  { label: "Rugs", href: "#rugs" },
  { label: "Décor", href: "#decor" },
  { label: "Atelier", href: "#approach" },
  { label: "Contact", href: "#contact" },
] as const;

export type CollectionPanel = {
  id: string;
  num: string;
  label: string;
  title: string;
  description: string;
  image: string;
};

export const collectionPanels: CollectionPanel[] = [
  {
    id: "furniture",
    num: "01",
    label: "Furniture",
    title: "Bespoke Furniture",
    description:
      "Custom-crafted pieces designed to your exact specifications — statement sofas, dining tables, and built-in cabinetry.",
    image: roomSet1,
  },
  {
    id: "windows-doors",
    num: "02",
    label: "Windows & Doors",
    title: "Slim-Profile Windows & Doors",
    description:
      "Architecturally refined fenestration that brings light, proportion, and elegance to any space.",
    image: doorDemo,
  },
  {
    id: "rugs",
    num: "03",
    label: "Rugs",
    title: "Handcrafted Rugs",
    description:
      "Woven expressions of luxury — selected for texture, provenance, and the way they anchor a room.",
    image: rugDemo,
  },
  {
    id: "decor",
    num: "04",
    label: "Décor",
    title: "Curated Décor",
    description:
      "The finishing layer of every exceptional interior — lighting, objets d'art, and accents that elevate the whole.",
    image: decorDemo,
  },
];

export const site = {
  name: "M Designs Collections",
  tagline: "Transforming spaces. Elevating living. Defining luxury.",
  eyebrow: "Bespoke Interiors",
  intro: {
    title: "A luxury house of bespoke, made-to-order interiors",
    lead: "M Designs Collections is a luxury interior design house specialising in bespoke, made-to-order products that transform the way people live. We believe a well-designed space is more than beautiful — it is deeply personal. Every room we touch becomes a curated statement of refined living, shaped by world-class craftsmanship and an unwavering commitment to quality.",
  },
  approach: {
    title: "Our Approach",
    lead: "We do not believe in off-the-shelf luxury. Every engagement begins with listening, understanding how you live, what moves you, and what you envision for your space. From there, our team of designers and master craftspeople bring together the finest materials, techniques, and creative vision to realise something that is entirely, unmistakably yours.",
    cta: "Whether you are building from the ground up, renovating a storied home, or simply reimagining a single room, M Designs Collections is your partner, from foundation to finish.",
    button: {
      label: "Begin a Conversation",
      href: "#contact",
    },
  },
  footer: {
    copyright: `© ${new Date().getFullYear()} M Designs Collections. All rights reserved.`,
  },
} as const;

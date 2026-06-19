export interface DrinkVariant {
  id: number;
  name: string;
  subtitle: string;
  description: string;
  accentColor: string;
  frameBasePath: string;
  frameSuffix: string;
  frameCount: number;
}

const BASE = "https://res.cloudinary.com/dedxfqqy7/image/upload/v1779692579";

export const drinks: DrinkVariant[] = [
  {
    id: 1,
    name: "Classic Brew",
    subtitle: "Classic Flavor, Reimagined",
    description:
      "A modern functional coffee inspired by classic flavors but made with better ingredients. Rich, smooth, and crafted for those who demand more from their cup.",
    accentColor: "#FFFFFF",
    frameBasePath: BASE,
    frameSuffix: "dpucqo",
    frameCount: 192,
  },
  {
    id: 2,
    name: "Espresso Noir",
    subtitle: "Bold. Dark. Unapologetic.",
    description:
      "An intense double-shot experience with deep roasted notes and a velvety crema. Zero compromise on flavor, all the functional benefits.",
    accentColor: "#D4A574",
    frameBasePath: BASE,
    frameSuffix: "dpucqo",
    frameCount: 192,
  },
  {
    id: 3,
    name: "Vanilla Oat",
    subtitle: "Smooth, Creamy, Satisfying",
    description:
      "A luscious blend of premium vanilla and oat milk that tastes like a treat but fuels your day with functional goodness.",
    accentColor: "#C8A97E",
    frameBasePath: BASE,
    frameSuffix: "dpucqo",
    frameCount: 192,

  },
];

export function getFrameUrl(drink: DrinkVariant, index: number): string {
  const padded = String(index).padStart(3, "0");
  return `${drink.frameBasePath}/frame_${padded}.webp`;
}

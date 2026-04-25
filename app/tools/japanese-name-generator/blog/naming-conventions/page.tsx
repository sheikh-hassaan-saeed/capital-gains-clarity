import ViewClient from "./ViewClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Japanese Naming Conventions: Order, Kanji, and Etiquette",
  description: "Learn the rules of Japanese naming, from the surname-first order to the proper use of honorifics like -san and -kun. Essential guide for 2026.",
  path: "/tools/japanese-name-generator/blog/naming-conventions",
});

export default function Page() {
  return <ViewClient />;
}

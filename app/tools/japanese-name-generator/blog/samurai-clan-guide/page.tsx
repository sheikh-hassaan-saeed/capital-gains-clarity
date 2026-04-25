import ViewClient from "./ViewClient";
import { constructMetadata } from "@/lib/seo";

export const metadata = constructMetadata({
  title: "Samurai Clan Names: The Legendary Families of Feudal Japan",
  description: "Dive into the history of samurai clans, from the Minamoto and Taira to the Sengoku lords like Oda and Takeda. Learn about clan names, crests, and legacy.",
  path: "/tools/japanese-name-generator/blog/samurai-clan-guide",
});

export default function Page() {
  return <ViewClient />;
}

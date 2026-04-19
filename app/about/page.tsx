import { Metadata } from 'next';
import About from "@/views/About";

export const metadata: Metadata = {
  title: "About Us | Capital Gains Clarity",
  description: "Learn more about our mission to provide transparent tax estimation tools for investors.",
};

export default function Page() {
  return <About />;
}

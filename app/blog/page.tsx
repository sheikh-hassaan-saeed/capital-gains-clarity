import { Metadata } from 'next';
import Blog from "@/views/Blog";

export const metadata: Metadata = {
  title: "Tax Planning Blog | Capital Gains Clarity",
  description: "Insights, guides, and the latest news on capital gains taxes and investing.",
  alternates: {
    canonical: "https://www.utilitymania.com/blog",
  },
};

export default function Page() {
  return <Blog />;
}

"use client";

import React, { useState, useMemo } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Copy, Download, RotateCcw, CheckCircle2, FlaskConical } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

type SourceType = "journal" | "website" | "book" | "ai";

interface CitationData {
  authors: string;
  title: string;
  sourceName: string;
  year: string;
  volume?: string;
  issue?: string;
  pages?: string;
  doi?: string;
  url?: string;
  publishedDate?: string;
  accessDate?: string;
  edition?: string;
  version?: string;
}

const initialData: Record<SourceType, CitationData> = {
  journal: { authors: "", title: "", sourceName: "", year: "", volume: "", issue: "", pages: "", doi: "" },
  website: { authors: "", title: "", sourceName: "", url: "", publishedDate: "", accessDate: new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" }), year: "" },
  book: { authors: "", title: "", sourceName: "", year: "", edition: "", pages: "" },
  ai: { authors: "ChatGPT", title: "", sourceName: "OpenAI", version: "GPT-4o", url: "https://chatgpt.com", publishedDate: "", year: new Date().getFullYear().toString() },
};

export function AMACitationGenerator() {
  const [activeTab, setActiveTab] = useState<SourceType>("journal");
  const [formData, setFormData] = useState<Record<SourceType, CitationData>>(initialData);
  const [isInText, setIsInText] = useState(false);
  const { toast } = useToast();

  const handleInputChange = (field: keyof CitationData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [activeTab]: { ...prev[activeTab], [field]: value },
    }));
  };

  const formatAuthors = (authorStr: string) => {
    if (!authorStr.trim()) return "[Authors]";
    const authors = authorStr.includes(";") ? authorStr.split(";").map(a => a.trim()).filter(Boolean) : authorStr.split(",").map(a => a.trim()).filter(Boolean);

    const formattedAuthors = authors.map(author => {
      const parts = author.split(/\s+/);
      if (parts.length >= 2) {
        const lastPart = parts[parts.length - 1];
        if (lastPart.length <= 2 && lastPart === lastPart.toUpperCase()) return author;
        const last = parts[parts.length - 1];
        const initials = parts.slice(0, parts.length - 1).map(p => p[0].toUpperCase()).join("");
        return `${last} ${initials}`;
      }
      return author;
    });

    return formattedAuthors.length <= 6 ? formattedAuthors.join(", ") : formattedAuthors.slice(0, 3).join(", ") + ", et al";
  };

  const citationContent = useMemo(() => {
    const data = formData[activeTab];
    const authors = formatAuthors(data.authors);
    const title = data.title.trim() || "[Title]";

    if (isInText) return <sup className="text-xs font-serif">1</sup>;

    switch (activeTab) {
      case "journal":
        return (
          <span className="font-serif leading-relaxed">
            {authors}. {title}. <span className="italic">{data.sourceName.trim() || "[Journal]"}</span>. {data.year.trim() || "[Year]"};{data.volume?.trim()}{data.issue?.trim() ? `(${data.issue.trim()})` : ""}:{data.pages?.trim() || "[Pages]"}.{data.doi?.trim() ? ` doi:${data.doi.trim()}` : ""}
          </span>
        );
      case "website":
        return (
          <span className="font-serif leading-relaxed">
            {authors !== "[Authors]" ? `${authors}. ` : ""}{title}. {data.sourceName.trim() || "[Website Name]"}. {data.publishedDate ? `${data.publishedDate}. ` : ""}{data.accessDate ? `Accessed ${data.accessDate}. ` : ""}{data.url.trim() || "[URL]"}
          </span>
        );
      case "book":
        return (
          <span className="font-serif leading-relaxed">
            {authors}. <span className="italic">{title}</span>. {data.edition?.trim() ? `${data.edition.trim()} ed. ` : ""}{data.sourceName.trim() || "[Publisher]"}; {data.year.trim() || "[Year]"}.
          </span>
        );
      case "ai":
        return (
          <span className="font-serif leading-relaxed">
            {data.sourceName.trim() || "OpenAI"}. {data.version?.trim() || "ChatGPT"}. {data.publishedDate || new Date().toLocaleDateString()}. {data.url.trim() || "[URL]"}
          </span>
        );
      default: return null;
    }
  }, [formData, activeTab, isInText]);

  const copyToClipboard = () => {
    const text = document.getElementById("citation-result")?.innerText;
    if (text) {
      navigator.clipboard.writeText(text);
      toast({ title: "Copied!", description: "Citation copied to clipboard." });
    }
  };

  const downloadTxt = () => {
    const text = document.getElementById("citation-result")?.innerText;
    if (text) {
      const element = document.createElement("a");
      element.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
      element.download = "ama-citation.txt";
      document.body.appendChild(element);
      element.click();
      document.body.removeChild(element);
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 animate-in fade-in duration-1000">
      <Tabs defaultValue="journal" onValueChange={(v) => setActiveTab(v as SourceType)} className="w-full">
        <TabsList className="grid grid-cols-2 md:grid-cols-4 w-full h-auto p-1.5 bg-[#F1F5F9] rounded-2xl shadow-inner mb-10">
          {["journal", "website", "book", "ai"].map((tab) => (
            <TabsTrigger key={tab} value={tab} className="py-3.5 font-medium text-[#475569] data-[state=active]:bg-white data-[state=active]:text-[#1E3A8A] data-[state=active]:shadow-md data-[state=active]:ring-2 data-[state=active]:ring-[#1E3A8A] rounded-xl transition-all duration-500 capitalize">
              {tab === "journal" ? "Journal Article" : tab === "ai" ? "AI / Preprint" : tab}
            </TabsTrigger>
          ))}
        </TabsList>

        <Card className="border-none shadow-[0_32px_64px_-15px_rgba(30,58,138,0.1)] overflow-hidden bg-white rounded-[2rem] border border-[#1E3A8A]/5">
          <CardContent className="p-0">
            <div className="p-8 md:p-12 space-y-10">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-4">
                  <Label className="text-sm font-medium text-[#1E3A8A] flex items-center gap-2">Authors</Label>
                  <Input
                    placeholder="Doe J, Smith JS"
                    className="h-14 border-[#E2E8F0] focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/5 rounded-xl bg-[#F9FAFB]/50 transition-all font-medium"
                    value={formData[activeTab].authors}
                    onChange={(e) => handleInputChange("authors", e.target.value)}
                  />
                  <p className="text-[11px] text-[#475569] font-medium opacity-80">Format: Lastname FM (e.g., Doe J, Smith JS)</p>
                </div>
                <div className="space-y-4">
                  <Label className="text-sm font-medium text-[#1E3A8A]">{activeTab === "journal" ? "Article Title" : activeTab === "website" ? "Page Title" : "Book Title"}</Label>
                  <Input
                    placeholder="The role of precision medicine..."
                    className="h-14 border-[#E2E8F0] focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/5 rounded-xl bg-[#F9FAFB]/50 transition-all font-medium"
                    value={formData[activeTab].title}
                    onChange={(e) => handleInputChange("title", e.target.value)}
                  />
                </div>
              </div>

              {activeTab === "journal" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">Journal Name (Abbr.)</Label>
                    <Input placeholder="JAMA" className="h-14 border-[#E2E8F0] focus:border-[#1E3A8A] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.journal.sourceName} onChange={(e) => handleInputChange("sourceName", e.target.value)} />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <Label className="text-sm font-medium text-[#1E3A8A]">Year</Label>
                      <Input placeholder="2024" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.journal.year} onChange={(e) => handleInputChange("year", e.target.value)} />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-sm font-medium text-[#1E3A8A]">Vol.</Label>
                      <Input placeholder="12" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.journal.volume} onChange={(e) => handleInputChange("volume", e.target.value)} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-4">
                      <Label className="text-sm font-medium text-[#1E3A8A]">Issue</Label>
                      <Input placeholder="4" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.journal.issue} onChange={(e) => handleInputChange("issue", e.target.value)} />
                    </div>
                    <div className="space-y-4">
                      <Label className="text-sm font-medium text-[#1E3A8A]">Pages</Label>
                      <Input placeholder="12-24" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.journal.pages} onChange={(e) => handleInputChange("pages", e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {activeTab === "website" && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">Website Name</Label>
                    <Input placeholder="Mayo Clinic" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.website.sourceName} onChange={(e) => handleInputChange("sourceName", e.target.value)} />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">URL</Label>
                    <Input placeholder="https://..." className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.website.url} onChange={(e) => handleInputChange("url", e.target.value)} />
                  </div>
                </div>
              )}

              {activeTab === "book" && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">Publisher</Label>
                    <Input placeholder="Elsevier" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.book.sourceName} onChange={(e) => handleInputChange("sourceName", e.target.value)} />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">Year</Label>
                    <Input placeholder="2023" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.book.year} onChange={(e) => handleInputChange("year", e.target.value)} />
                  </div>
                  <div className="space-y-4">
                    <Label className="text-sm font-medium text-[#1E3A8A]">Edition</Label>
                    <Input placeholder="2nd" className="h-14 border-[#E2E8F0] rounded-xl bg-[#F9FAFB]/50 font-medium" value={formData.book.edition} onChange={(e) => handleInputChange("edition", e.target.value)} />
                  </div>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-6 pt-10 border-t border-[#E2E8F0]">
                <div className="flex items-center space-x-4 bg-[#F1F5F9] px-5 py-2.5 rounded-full border border-[#E2E8F0]">
                  <Switch id="cite-toggle" checked={isInText} onCheckedChange={setIsInText} className="data-[state=checked]:bg-[#1E3A8A]" />
                  <Label htmlFor="cite-toggle" className="text-sm cursor-pointer font-medium text-[#1E3A8A]">In-text Citation (Superscript)</Label>
                </div>
                <Button variant="ghost" onClick={() => setFormData(initialData)} className="text-[#64748B] hover:text-[#1E3A8A] hover:bg-[#1E3A8A]/5 gap-2 font-medium">
                  <RotateCcw className="w-4 h-4" /> Reset Form
                </Button>
              </div>
            </div>

            <div className="bg-[#1E3A8A] p-8 md:p-12">
              <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-6">
                <div className="space-y-1">
                  <h3 className="text-lg font-medium text-white flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" /> Professional AMA 11th Citation
                  </h3>
                  <p className="text-white/60 text-sm font-medium">Live auto-formatter — Copy or download below.</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto">
                  <Button onClick={copyToClipboard} className="flex-1 md:flex-none bg-white text-[#1E3A8A] hover:bg-white/90 gap-2 h-12 px-6 rounded-xl font-medium shadow-lg">
                    <Copy className="w-4 h-4" /> Copy
                  </Button>
                  <Button onClick={downloadTxt} className="flex-1 md:flex-none bg-white text-[#1E3A8A] hover:bg-white/90 gap-2 h-12 px-6 rounded-xl font-medium shadow-lg">
                    <Download className="w-4 h-4" /> .txt
                  </Button>
                </div>
              </div>
              <div id="citation-result" className="p-8 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl min-h-[120px] flex items-center text-xl md:text-2xl text-white shadow-inner selection:bg-white selection:text-[#1E3A8A] [&_*]:text-white">
                {citationContent}
              </div>
            </div>
          </CardContent>
        </Card>
      </Tabs>
    </div>
  );
}

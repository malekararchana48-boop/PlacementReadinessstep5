/* ============================================
   HOME PAGE - Job Description Input
   ============================================ */

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { analyzeJobDescription } from "@/app/lib/analyzer";
import { saveHistoryEntry } from "@/app/lib/storage";
import { HistoryEntry } from "@/app/types";
import { Briefcase, History, Sparkles, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [jobDescription, setJobDescription] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [roleTitle, setRoleTitle] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async () => {
    if (!jobDescription.trim()) return;

    setIsAnalyzing(true);

    // Simulate analysis delay
    await new Promise((resolve) => setTimeout(resolve, 1500));

    const result = analyzeJobDescription(jobDescription);

    // Create history entry
    const entry: HistoryEntry = {
      id: Date.now().toString(),
      timestamp: Date.now(),
      jobDescription,
      companyName: companyName || undefined,
      roleTitle: roleTitle || undefined,
      readinessScore: result.readinessScore,
      adjustedScore: result.readinessScore,
      skills: result.skills,
      skillConfidenceMap: Object.fromEntries(
        result.skills.map((skill) => [skill, "practice"])
      ),
      sevenDayPlan: result.sevenDayPlan,
      roundChecklist: result.roundChecklist,
      tenQuestions: result.tenQuestions,
      weakAreas: result.weakAreas,
      strongAreas: result.strongAreas,
    };

    saveHistoryEntry(entry);

    // Navigate to results page
    router.push(`/results?id=${entry.id}`);
  };

  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      {/* Header */}
      <header className="border-b border-[#E5E3DE] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B0000]">
              <Briefcase className="h-5 w-5 text-white" />
            </div>
            <h1 className="font-serif text-xl font-semibold text-[#111111]">
              Placement Readiness
            </h1>
          </div>
          <Link href="/history">
            <Button variant="ghost" className="gap-2 text-[#6B6B6B]">
              <History className="h-4 w-4" />
              History
            </Button>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-3xl px-6 py-12">
        <div className="mb-8 text-center">
          <h2 className="mb-3 font-serif text-3xl font-medium text-[#111111]">
            Analyze Your Opportunity
          </h2>
          <p className="text-[#6B6B6B]">
            Paste a job description to get personalized readiness insights
          </p>
        </div>

        <Card className="border-[#E5E3DE]">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-serif text-lg">
              <Sparkles className="h-5 w-5 text-[#8B0000]" />
              Job Details
            </CardTitle>
            <CardDescription>
              Enter the job details below to analyze your readiness
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#111111]">
                  Company Name
                </label>
                <Input
                  placeholder="e.g., Google"
                  value={companyName}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setCompanyName(e.target.value)}
                  className="border-[#E5E3DE] focus-visible:ring-[#8B0000]"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-[#111111]">
                  Role Title
                </label>
                <Input
                  placeholder="e.g., Senior Frontend Engineer"
                  value={roleTitle}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setRoleTitle(e.target.value)}
                  className="border-[#E5E3DE] focus-visible:ring-[#8B0000]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-[#111111]">
                Job Description *
              </label>
              <textarea
                placeholder="Paste the full job description here..."
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                className="min-h-[200px] w-full rounded-md border border-[#E5E3DE] bg-white px-3 py-2 text-sm text-[#111111] placeholder:text-[#999999] focus:border-[#8B0000] focus:outline-none focus:ring-1 focus:ring-[#8B0000]"
              />
            </div>

            <Button
              onClick={handleAnalyze}
              disabled={!jobDescription.trim() || isAnalyzing}
              className="w-full gap-2 bg-[#111111] hover:bg-[#333333]"
              size="lg"
            >
              {isAnalyzing ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  Analyzing...
                </>
              ) : (
                <>
                  Analyze Readiness
                  <ArrowRight className="h-4 w-4" />
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {/* Features */}
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          <div className="rounded-lg border border-[#E5E3DE] bg-white p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F3]">
              <Sparkles className="h-5 w-5 text-[#8B0000]" />
            </div>
            <h3 className="mb-2 font-medium text-[#111111]">Skill Analysis</h3>
            <p className="text-sm text-[#6B6B6B]">
              Extract key skills from job descriptions
            </p>
          </div>
          <div className="rounded-lg border border-[#E5E3DE] bg-white p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F3]">
              <Briefcase className="h-5 w-5 text-[#8B0000]" />
            </div>
            <h3 className="mb-2 font-medium text-[#111111]">7-Day Plan</h3>
            <p className="text-sm text-[#6B6B6B]">
              Personalized preparation roadmap
            </p>
          </div>
          <div className="rounded-lg border border-[#E5E3DE] bg-white p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#F7F6F3]">
              <History className="h-5 w-5 text-[#8B0000]" />
            </div>
            <h3 className="mb-2 font-medium text-[#111111]">Track Progress</h3>
            <p className="text-sm text-[#6B6B6B]">
              Save and review past analyses
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}

/* ============================================
   HISTORY PAGE - Past Analyses
   ============================================ */

"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getHistory, deleteHistoryEntry, clearHistory } from "@/app/lib/storage";
import { HistoryEntry } from "@/app/types";
import {
  ArrowLeft,
  Trash2,
  ExternalLink,
  Briefcase,
  Calendar,
  Target,
  Lightbulb,
  AlertCircle,
} from "lucide-react";
import Link from "next/link";

export default function HistoryPage() {
  const router = useRouter();
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loaded = getHistory();
    setHistory(loaded);
    setIsLoading(false);
  }, []);

  const handleDelete = (id: string) => {
    deleteHistoryEntry(id);
    setHistory((prev) => prev.filter((h) => h.id !== id));
  };

  const handleClearAll = () => {
    if (confirm("Are you sure you want to clear all history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  const formatDate = (timestamp: number) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F6F3]">
        <div className="text-center">
          <div className="mb-4 h-8 w-8 animate-spin rounded-full border-4 border-[#8B0000] border-t-transparent mx-auto" />
          <p className="text-[#6B6B6B]">Loading history...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      {/* Header */}
      <header className="border-b border-[#E5E3DE] bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Button variant="ghost" size="sm" className="gap-2 text-[#6B6B6B]">
                <ArrowLeft className="h-4 w-4" />
                Back
              </Button>
            </Link>
            <div className="h-6 w-px bg-[#E5E3DE]" />
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#8B0000]">
                <Briefcase className="h-5 w-5 text-white" />
              </div>
              <h1 className="font-serif text-xl font-semibold text-[#111111]">
                Analysis History
              </h1>
            </div>
          </div>
          {history.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
              onClick={handleClearAll}
            >
              <Trash2 className="h-4 w-4" />
              Clear All
            </Button>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-5xl px-6 py-8">
        {history.length === 0 ? (
          <Card className="border-[#E5E3DE]">
            <CardContent className="flex flex-col items-center justify-center py-16">
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-[#F7F6F3]">
                <Calendar className="h-8 w-8 text-[#6B6B6B]" />
              </div>
              <h2 className="mb-2 font-serif text-xl font-medium text-[#111111]">
                No history yet
              </h2>
              <p className="mb-6 max-w-md text-center text-[#6B6B6B]">
                Start by analyzing a job description to see your readiness insights here.
              </p>
              <Link href="/">
                <Button className="gap-2 bg-[#111111] hover:bg-[#333333]">
                  Analyze a Job
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-sm text-[#6B6B6B]">
                Showing {history.length} {history.length === 1 ? "analysis" : "analyses"}
              </p>
            </div>

            {history.map((entry) => (
              <Card
                key={entry.id}
                className="border-[#E5E3DE] transition-shadow hover:shadow-sm"
              >
                <CardContent className="p-6">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <h3 className="font-serif text-lg font-medium text-[#111111]">
                          {entry.companyName || "Unknown Company"}
                        </h3>
                        <Badge
                          variant="secondary"
                          className="bg-[#F7F6F3] text-[#111111]"
                        >
                          <Target className="mr-1 h-3 w-3" />
                          {entry.adjustedScore || entry.readinessScore}/100
                        </Badge>
                      </div>
                      {entry.roleTitle && (
                        <p className="mb-2 text-sm text-[#6B6B6B]">
                          {entry.roleTitle}
                        </p>
                      )}
                      <div className="flex flex-wrap items-center gap-4 text-sm text-[#6B6B6B]">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {formatDate(entry.timestamp)} at {formatTime(entry.timestamp)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Lightbulb className="h-4 w-4" />
                          {entry.skills.length} skills
                        </span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {entry.skills.slice(0, 5).map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="border-[#E5E3DE] text-[#6B6B6B]"
                          >
                            {skill}
                          </Badge>
                        ))}
                        {entry.skills.length > 5 && (
                          <Badge
                            variant="outline"
                            className="border-[#E5E3DE] text-[#6B6B6B]"
                          >
                            +{entry.skills.length - 5} more
                          </Badge>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Link href={`/results?id=${entry.id}`}>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-2 border-[#E5E3DE]"
                        >
                          <ExternalLink className="h-4 w-4" />
                          View
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-red-600 hover:text-red-700 hover:bg-red-50"
                        onClick={() => handleDelete(entry.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

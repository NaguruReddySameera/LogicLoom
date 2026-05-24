import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  FileText, Lightbulb, BookOpen, MessageSquare, Wand2,
  ThumbsUp, Send, ChevronLeft, Building2, Loader2, History, CheckCircle2, XCircle
} from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { getCatalogProblemDetail } from "@/lib/staticProblems";
import DifficultyBadge from "../components/shared/DifficultyBadge";
import TopicBadge from "../components/shared/TopicBadge";
import CodeEditor from "../components/editor/CodeEditor";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";

export default function ProblemDetail() {
  const [searchParams] = useSearchParams();
  const problemId = searchParams.get("id");
  const catalogTopic = searchParams.get("topic");
  const catalogTitle = searchParams.get("title");
  const isCatalog = problemId === "catalog" && catalogTopic && catalogTitle;
  const stableDiscussionId =
    isCatalog ? `catalog:${catalogTopic}:${catalogTitle}` : problemId;
  const [user, setUser] = useState(null);
  const [newComment, setNewComment] = useState("");
  const [aiSolution, setAiSolution] = useState(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [activeTab, setActiveTab] = useState("description");
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: problem, isLoading } = useQuery({
    queryKey: ["problem", problemId, catalogTopic, catalogTitle],
    queryFn: async () => {
      if (isCatalog) {
        return getCatalogProblemDetail(catalogTopic, catalogTitle);
      }
      const list = await base44.entities.Problem.list("-created_date", 500);
      return list.find((p) => p.id === problemId);
    },
    enabled: isCatalog ? true : !!problemId,
  });

  const { data: discussions } = useQuery({
    queryKey: ["discussions", stableDiscussionId],
    queryFn: () => base44.entities.Discussion.filter({ problem_id: stableDiscussionId }),
    enabled: !!stableDiscussionId,
    initialData: [],
  });

  const { data: submissions } = useQuery({
    queryKey: ["submissions", stableDiscussionId],
    queryFn: () => base44.entities.Submission.filter({ problem_id: stableDiscussionId }),
    enabled: !!stableDiscussionId,
    initialData: [],
  });

  const generateAiSolution = async () => {
    setLoadingAi(true);
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `Provide a complete solution for this coding problem:
      
      Title: ${problem.title}
      Description: ${problem.description}
      Input Format: ${problem.input_format}
      Output Format: ${problem.output_format}
      
      Provide:
      1. Step-by-step explanation
      2. Optimized Python solution
      3. Time complexity
      4. Space complexity`,
    });
    setAiSolution(result);
    setLoadingAi(false);
  };

  const postDiscussion = async () => {
    if (!newComment.trim()) return;
    await base44.entities.Discussion.create({
      problem_id: stableDiscussionId,
      content: newComment,
      author_name: user?.full_name || "Anonymous",
      author_email: user?.email,
      upvotes: 0,
      upvoted_by: [],
    });
    setNewComment("");
    queryClient.invalidateQueries({ queryKey: ["discussions", stableDiscussionId] });
  };

  const handleUpvote = async (disc) => {
    const already = disc.upvoted_by?.includes(user?.email);
    await base44.entities.Discussion.update(disc.id, {
      upvotes: already ? (disc.upvotes || 1) - 1 : (disc.upvotes || 0) + 1,
      upvoted_by: already
        ? disc.upvoted_by.filter((e) => e !== user?.email)
        : [...(disc.upvoted_by || []), user?.email],
    });
    queryClient.invalidateQueries({ queryKey: ["discussions", stableDiscussionId] });
  };

  if (isLoading) return <LoadingSpinner />;
  if (!problem) return <div className="p-8 text-center text-slate-500">Problem not found</div>;

  return (
    <div className="flex flex-col" style={{ height: "calc(100vh - 80px)" }}>
      {/* Top Bar */}
      <div className="flex items-center gap-4 px-2 pb-2 flex-shrink-0">
        <Link to={createPageUrl("Problems")} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600 transition-colors">
          <ChevronLeft className="w-4 h-4" /> Problems
        </Link>
        <span className="text-slate-300">·</span>
        <h1 className="text-base font-bold text-slate-800 truncate">{problem.title}</h1>
        <DifficultyBadge difficulty={problem.difficulty} />
      </div>

      <div className="flex flex-col xl:flex-row gap-3 flex-1 min-h-0">
        {/* Left: Problem Info */}
        <div className="xl:w-[45%] overflow-y-auto scrollbar-thin flex-shrink-0">
          <GlassCard className="h-full">
            <div className="flex flex-wrap gap-2 mb-4">
              <TopicBadge topic={problem.topic} />
              {problem.companies?.map((c) => (
                <span key={c} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs bg-slate-100 text-slate-600">
                  <Building2 className="w-3 h-3" />{c}
                </span>
              ))}
            </div>

            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="bg-slate-100/80 flex-wrap h-auto gap-1">
                <TabsTrigger value="description"><FileText className="w-3 h-3 mr-1" />Description</TabsTrigger>
                <TabsTrigger value="hints"><Lightbulb className="w-3 h-3 mr-1" />Hints</TabsTrigger>
                <TabsTrigger value="editorial"><BookOpen className="w-3 h-3 mr-1" />Editorial</TabsTrigger>
                <TabsTrigger value="ai"><Wand2 className="w-3 h-3 mr-1" />AI Solution</TabsTrigger>
                <TabsTrigger value="submissions"><History className="w-3 h-3 mr-1" />Submissions</TabsTrigger>
                <TabsTrigger value="discuss"><MessageSquare className="w-3 h-3 mr-1" />Discuss</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="mt-4 space-y-4">
                <div className="prose prose-sm prose-slate max-w-none">
                  <div className="whitespace-pre-wrap text-sm text-slate-700 leading-relaxed">{problem.description}</div>
                </div>
                {problem.input_format && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-1">Input Format</h4>
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{problem.input_format}</p>
                  </div>
                )}
                {problem.output_format && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-1">Output Format</h4>
                    <p className="text-sm text-slate-600 bg-slate-50 p-3 rounded-lg">{problem.output_format}</p>
                  </div>
                )}
                {problem.example_input && (
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-1">Example Input</h4>
                      <pre className="text-sm bg-slate-900 text-green-400 p-3 rounded-lg overflow-x-auto">{problem.example_input}</pre>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-slate-700 mb-1">Example Output</h4>
                      <pre className="text-sm bg-slate-900 text-green-400 p-3 rounded-lg overflow-x-auto">{problem.example_output}</pre>
                    </div>
                  </div>
                )}
                {problem.explanation && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-1">Explanation</h4>
                    <p className="text-sm text-slate-600 bg-blue-50 p-3 rounded-lg">{problem.explanation}</p>
                  </div>
                )}
                {problem.constraints && (
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-1">Constraints</h4>
                    <p className="text-sm text-slate-600 bg-amber-50 p-3 rounded-lg font-mono">{problem.constraints}</p>
                  </div>
                )}
              </TabsContent>

              <TabsContent value="hints" className="mt-4">
                {problem.hints?.length > 0 ? (
                  <div className="space-y-3">
                    {problem.hints.map((h, i) => (
                      <div key={i} className="flex gap-3 p-3 bg-amber-50 rounded-xl">
                        <Lightbulb className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-slate-700">{h}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-slate-400 text-center py-8">No hints available</p>
                )}
              </TabsContent>

              <TabsContent value="editorial" className="mt-4">
                {problem.editorial ? (
                  <div className="prose prose-sm prose-slate max-w-none whitespace-pre-wrap">{problem.editorial}</div>
                ) : (
                  <p className="text-sm text-slate-400 text-center py-8">Editorial not yet available</p>
                )}
              </TabsContent>

              <TabsContent value="ai" className="mt-4">
                {!aiSolution && !loadingAi && (
                  <div className="text-center py-8">
                    <Wand2 className="w-10 h-10 text-purple-400 mx-auto mb-3" />
                    <p className="text-sm text-slate-500 mb-4">Generate an AI-powered solution with step-by-step explanation</p>
                    <Button onClick={generateAiSolution} className="bg-gradient-to-r from-purple-600 to-blue-600 text-white">
                      <Wand2 className="w-4 h-4 mr-2" /> Generate AI Solution
                    </Button>
                  </div>
                )}
                {loadingAi && (
                  <div className="flex items-center justify-center py-12">
                    <Loader2 className="w-6 h-6 animate-spin text-purple-500 mr-2" />
                    <span className="text-sm text-slate-500">Generating solution...</span>
                  </div>
                )}
                {aiSolution && (
                  <div className="prose prose-sm prose-slate max-w-none whitespace-pre-wrap bg-purple-50/50 p-4 rounded-xl">
                    {typeof aiSolution === "string"
                      ? aiSolution
                      : JSON.stringify(aiSolution, null, 2)}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="submissions" className="mt-4">
                {submissions.length === 0 ? (
                  <div className="text-center py-10">
                    <History className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                    <p className="text-sm text-slate-400">No submissions yet. Submit your code to see results here.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {[...submissions].reverse().map((sub) => (
                      <div key={sub.id} className={`p-3 rounded-xl border flex items-center justify-between ${
                        sub.status === "Accepted" ? "bg-emerald-50 border-emerald-100" : "bg-red-50 border-red-100"
                      }`}>
                        <div className="flex items-center gap-3">
                          {sub.status === "Accepted"
                            ? <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                            : <XCircle className="w-4 h-4 text-red-400" />
                          }
                          <div>
                            <p className={`text-sm font-semibold ${sub.status === "Accepted" ? "text-emerald-700" : "text-red-600"}`}>
                              {sub.status}
                            </p>
                            <p className="text-xs text-slate-400">
                              {sub.language} · {sub.test_cases_passed ?? "?"}/{sub.total_test_cases ?? "?"} tests passed
                              {sub.runtime_ms ? ` · ${sub.runtime_ms}ms` : ""}
                            </p>
                          </div>
                        </div>
                        <p className="text-xs text-slate-400">
                          {sub.created_date ? new Date(sub.created_date).toLocaleDateString() : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="discuss" className="mt-4 space-y-4">
                <div className="flex gap-2">
                  <Textarea
                    placeholder="Share your approach or ask a question..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="bg-white/50 text-sm"
                    rows={2}
                  />
                  <Button size="sm" onClick={postDiscussion} className="bg-blue-600 hover:bg-blue-700 self-end">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <div className="space-y-3">
                  {discussions.map((d) => (
                    <div key={d.id} className="p-3 bg-white/60 rounded-xl border border-slate-100">
                      <div className="flex items-center gap-2 mb-2">
                        <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-xs font-bold text-blue-600">
                          {d.author_name?.[0] || "?"}
                        </div>
                        <span className="text-xs font-medium text-slate-600">{d.author_name}</span>
                      </div>
                      <p className="text-sm text-slate-700 whitespace-pre-wrap">{d.content}</p>
                      <button
                        onClick={() => handleUpvote(d)}
                        className={`flex items-center gap-1 mt-2 text-xs ${d.upvoted_by?.includes(user?.email) ? "text-blue-600" : "text-slate-400"} hover:text-blue-600 transition-colors`}
                      >
                        <ThumbsUp className="w-3 h-3" /> {d.upvotes || 0}
                      </button>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </GlassCard>
        </div>

        {/* Right: Code Editor */}
        <div className="flex-1 rounded-2xl overflow-hidden border border-slate-700 shadow-xl min-h-[500px] xl:min-h-0">
          <CodeEditor
            starterCode={problem.starter_code}
            problem={problem}
          />
        </div>
      </div>
    </div>
  );
}
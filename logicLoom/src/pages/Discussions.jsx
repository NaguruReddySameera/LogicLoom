import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { MessageSquare, ThumbsUp, Send, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";
import EmptyState from "../components/shared/EmptyState";
import { format } from "date-fns";

export default function Discussions() {
  const [user, setUser] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const { data: discussions, isLoading } = useQuery({
    queryKey: ["allDiscussions"],
    queryFn: () => base44.entities.Discussion.list("-created_date", 50),
    initialData: [],
  });

  const topLevel = discussions.filter((d) => !d.parent_id);

  const createMutation = useMutation({
    mutationFn: (data) => base44.entities.Discussion.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["allDiscussions"] });
      setShowForm(false);
      setTitle("");
      setContent("");
    },
  });

  const handlePost = () => {
    if (!content.trim()) return;
    createMutation.mutate({
      problem_id: "general",
      title,
      content,
      author_name: user?.full_name || "Anonymous",
      author_email: user?.email,
      upvotes: 0,
      upvoted_by: [],
    });
  };

  const handleUpvote = async (d) => {
    const already = d.upvoted_by?.includes(user?.email);
    await base44.entities.Discussion.update(d.id, {
      upvotes: already ? (d.upvotes || 1) - 1 : (d.upvotes || 0) + 1,
      upvoted_by: already ? d.upvoted_by.filter((e) => e !== user?.email) : [...(d.upvoted_by || []), user?.email],
    });
    queryClient.invalidateQueries({ queryKey: ["allDiscussions"] });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
            <MessageSquare className="w-8 h-8 text-blue-500" /> Discussions
          </h1>
          <p className="text-slate-500 mt-1">Share solutions, ask questions, learn together</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="bg-blue-600 hover:bg-blue-700">
          <Plus className="w-4 h-4 mr-1" /> New Post
        </Button>
      </div>

      {showForm && (
        <GlassCard className="space-y-3">
          <Input placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} className="bg-white/50" />
          <Textarea placeholder="Write your post..." value={content} onChange={(e) => setContent(e.target.value)} className="bg-white/50" rows={4} />
          <div className="flex gap-2 justify-end">
            <Button variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
            <Button onClick={handlePost} disabled={createMutation.isPending} className="bg-blue-600 hover:bg-blue-700">
              <Send className="w-4 h-4 mr-1" /> Post
            </Button>
          </div>
        </GlassCard>
      )}

      {isLoading ? (
        <LoadingSpinner />
      ) : topLevel.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No discussions yet" description="Be the first to start a discussion!" />
      ) : (
        <div className="space-y-3">
          {topLevel.map((d) => (
            <GlassCard key={d.id} className="hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                  {d.author_name?.[0] || "?"}
                </div>
                <div className="flex-1 min-w-0">
                  {d.title && <h3 className="font-semibold text-slate-800 text-sm">{d.title}</h3>}
                  <p className="text-sm text-slate-600 mt-1 whitespace-pre-wrap">{d.content}</p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                    <span>{d.author_name}</span>
                    {d.created_date && <span>{format(new Date(d.created_date), "MMM d, yyyy")}</span>}
                    <button
                      onClick={() => handleUpvote(d)}
                      className={`flex items-center gap-1 transition-colors ${d.upvoted_by?.includes(user?.email) ? "text-blue-600" : "hover:text-blue-600"}`}
                    >
                      <ThumbsUp className="w-3 h-3" /> {d.upvotes || 0}
                    </button>
                  </div>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
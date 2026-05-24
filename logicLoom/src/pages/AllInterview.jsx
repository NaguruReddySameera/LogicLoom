import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Cpu, Mic, MicOff, Send, Loader2, RefreshCw } from "lucide-react";
import GlassCard from "../components/shared/GlassCard";

const TOPICS = ["Arrays", "Strings", "Trees", "Graphs", "Dynamic Programming", "System Design", "OOP", "Databases"];

export default function AllInterview() {
  const [user, setUser] = useState(null);
  const [topic, setTopic] = useState("Arrays");
  const [difficulty, setDifficulty] = useState("Medium");
  const [started, setStarted] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(null);
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    base44.auth.me().then(setUser).catch(() => {});
  }, []);

  const startInterview = async () => {
    setLoading(true);
    const res = await base44.integrations.Core.InvokeLLM({
      prompt: `Generate 5 technical interview questions about ${topic} at ${difficulty} level. Make them progressively harder. Return as JSON.`,
      response_json_schema: {
        type: "object",
        properties: {
          questions: {
            type: "array",
            items: {
              type: "object",
              properties: {
                question: { type: "string" },
                expected_concepts: { type: "string" }
              }
            }
          }
        }
      }
    });
    setQuestions(res.questions || []);
    setStarted(true);
    setCurrentQ(0);
    setLoading(false);
    speakText(res.questions?.[0]?.question);
  };

  const speakText = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9;
      window.speechSynthesis.speak(utterance);
    }
  };

  const toggleListening = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      return;
    }
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (isListening) {
      setIsListening(false);
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      setAnswer(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
    setIsListening(true);
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;
    setLoading(true);
    const updated = [...questions];
    updated[currentQ] = { ...updated[currentQ], user_answer: answer };
    setQuestions(updated);

    if (currentQ < questions.length - 1) {
      const next = currentQ + 1;
      setCurrentQ(next);
      setAnswer("");
      setLoading(false);
      speakText(updated[next].question);
      return;
    }

    const localReport = {
      overall_score: null,
      strengths: ["You completed every question in this session."],
      weaknesses: [],
      recommended_topics: [topic],
      summary: `Session complete: ${topic} (${difficulty}). Your answers are saved below—review them or start a new interview.`,
    };
    setReport(localReport);
    setLoading(false);

    if (user?.email) {
      await base44.entities.AIInterview.create({
        user_email: user.email,
        topic,
        difficulty,
        questions: updated.map((q) => ({
          question: q.question,
          user_answer: q.user_answer,
          expected_concepts: q.expected_concepts,
        })),
        overall_score: 0,
        strengths: localReport.strengths,
        weaknesses: localReport.weaknesses,
        recommended_topics: localReport.recommended_topics,
        status: "completed",
      }).catch(() => {});
    }
  };

  if (report) {
    return (
      <div className="space-y-6 max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-slate-800">Interview Report</h1>
        <GlassCard>
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 shadow-lg shadow-blue-200 mb-4">
              <span className="text-xl font-bold text-white px-2">
                {report.overall_score != null ? `${report.overall_score}/10` : "Done"}
              </span>
            </div>
            <p className="text-slate-600">{report.summary}</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-green-700 mb-2">✓ Strengths</h3>
              <ul className="space-y-1">
                {report.strengths?.map((s, i) => <li key={i} className="text-sm text-slate-600 bg-green-50 p-2 rounded-lg">{s}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-red-700 mb-2">✗ Areas to Improve</h3>
              <ul className="space-y-1">
                {report.weaknesses?.map((w, i) => <li key={i} className="text-sm text-slate-600 bg-red-50 p-2 rounded-lg">{w}</li>)}
              </ul>
            </div>
          </div>
          {report.recommended_topics?.length > 0 && (
            <div className="mt-6">
              <h3 className="font-semibold text-slate-700 mb-2">Recommended Topics</h3>
              <div className="flex flex-wrap gap-2">
                {report.recommended_topics.map((t, i) => (
                  <span key={i} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm">{t}</span>
                ))}
              </div>
            </div>
          )}
          <Button className="mt-6 w-full" onClick={() => { setReport(null); setStarted(false); setQuestions([]); setAnswer(""); }}>
            <RefreshCw className="w-4 h-4 mr-2" /> Start New Interview
          </Button>
        </GlassCard>
      </div>
    );
  }

  if (!started) {
    return (
      <div className="space-y-6 max-w-2xl mx-auto">
        <div className="text-center">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-purple-200">
            <Cpu className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-slate-800">AI Interview Simulator</h1>
          <p className="text-slate-500 mt-2">Practice technical interviews with AI-powered questions</p>
        </div>

        <GlassCard className="space-y-6">
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Select Topic</label>
            <Select value={topic} onValueChange={setTopic}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                {TOPICS.map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
              </SelectContent>
            </Select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700 mb-2 block">Difficulty</label>
            <Select value={difficulty} onValueChange={setDifficulty}>
              <SelectTrigger><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="Easy">Easy</SelectItem>
                <SelectItem value="Medium">Medium</SelectItem>
                <SelectItem value="Hard">Hard</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button className="w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white h-12" onClick={startInterview} disabled={loading}>
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Cpu className="w-5 h-5 mr-2" /> Start Interview</>}
          </Button>
        </GlassCard>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">AI Interview</h1>
        <span className="text-sm text-slate-500">Question {currentQ + 1} of {questions.length}</span>
      </div>

      {/* Progress */}
      <div className="flex gap-1">
        {questions.map((_, i) => (
          <div key={i} className={`h-1.5 flex-1 rounded-full ${i < currentQ ? "bg-green-500" : i === currentQ ? "bg-blue-500" : "bg-slate-200"}`} />
        ))}
      </div>

      <GlassCard>
        <div className="flex items-start gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0">
            <Cpu className="w-5 h-5 text-white" />
          </div>
          <div className="bg-slate-50 rounded-2xl rounded-tl-none p-4 flex-1">
            <p className="text-sm text-slate-700">{questions[currentQ]?.question}</p>
          </div>
        </div>

        <div className="space-y-3">
          <Textarea
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            placeholder="Type your answer or use voice input..."
            rows={5}
            className="bg-white/50"
          />
          <div className="flex gap-2">
            <Button
              variant="outline"
              onClick={toggleListening}
              className={isListening ? "border-red-300 text-red-600" : ""}
            >
              {isListening ? <><MicOff className="w-4 h-4 mr-1" /> Stop</> : <><Mic className="w-4 h-4 mr-1" /> Voice</>}
            </Button>
            <Button
              className="flex-1 bg-blue-600 hover:bg-blue-700"
              onClick={submitAnswer}
              disabled={!answer.trim() || loading}
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <><Send className="w-4 h-4 mr-1" /> Submit Answer</>}
            </Button>
          </div>
        </div>

      </GlassCard>
    </div>
  );
}
import React, { useState } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Swords, Clock, Users, Calendar, Trophy, CheckCircle2, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassCard from "../components/shared/GlassCard";
import { format } from "date-fns";
import { useToast } from "@/components/ui/use-toast";
import { useTheme } from "../components/theme/ThemeContext";

const SAMPLE_CONTESTS = [
  {
    id: "1",
    title: "Weekly Contest #42",
    description: "Test your skills with 4 challenging problems across various topics.",
    start_time: new Date(Date.now() + 2 * 24 * 3600000).toISOString(),
    end_time: new Date(Date.now() + 2 * 24 * 3600000 + 5400000).toISOString(),
    duration_minutes: 90,
    status: "upcoming",
    participants_count: 156,
  },
  {
    id: "2",
    title: "Biweekly Contest #21",
    description: "Advanced problems featuring dynamic programming and graph algorithms.",
    start_time: new Date(Date.now() + 7 * 24 * 3600000).toISOString(),
    end_time: new Date(Date.now() + 7 * 24 * 3600000 + 7200000).toISOString(),
    duration_minutes: 120,
    status: "upcoming",
    participants_count: 89,
  },
  {
    id: "3",
    title: "Weekly Contest #41",
    description: "Previous week's contest. View problems and leaderboard.",
    start_time: new Date(Date.now() - 5 * 24 * 3600000).toISOString(),
    end_time: new Date(Date.now() - 5 * 24 * 3600000 + 5400000).toISOString(),
    duration_minutes: 90,
    status: "completed",
    participants_count: 203,
  },
];

function RegisterModal({ contest, onClose, onSuccess }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 600)); // simulate save
    setLoading(false);
    onSuccess({ name, email });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
      <div
        className="relative bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6 z-10"
        onClick={e => e.stopPropagation()}
        style={{ border: "1px solid rgba(255,255,255,0.12)" }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Register for Contest</h2>
            <p className="text-sm text-slate-500 mt-0.5">{contest.title}</p>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors text-slate-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => { setName(e.target.value); setErrors(prev => ({ ...prev, name: "" })); }}
              placeholder="Enter your full name"
              className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              style={{ borderColor: errors.name ? "#ef4444" : "#e2e8f0" }}
            />
            {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1.5">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => { setEmail(e.target.value); setErrors(prev => ({ ...prev, email: "" })); }}
              placeholder="you@example.com"
              className="w-full px-3 py-2.5 rounded-xl text-sm border outline-none transition-all focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
              style={{ borderColor: errors.email ? "#ef4444" : "#e2e8f0" }}
            />
            {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
          </div>

          <div className="bg-blue-50 rounded-xl p-3">
            <div className="flex gap-3 text-xs text-blue-700">
              <Calendar className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              <span>{format(new Date(contest.start_time), "EEE, MMM d yyyy 'at' HH:mm")}</span>
            </div>
            <div className="flex gap-3 text-xs text-blue-700 mt-1">
              <Clock className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
              <span>Duration: {contest.duration_minutes} minutes</span>
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-indigo-600 to-blue-600 text-white font-semibold h-10"
          >
            {loading ? (
              <span className="flex items-center gap-2"><span className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Registering...</span>
            ) : "Confirm Registration"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default function Contests() {
  const [registered, setRegistered] = useState({});
  const [registeringContest, setRegisteringContest] = useState(null);
  const { toast } = useToast();

  const { data: dbContests } = useQuery({
    queryKey: ["contests"],
    queryFn: () => base44.entities.Contest.list("-start_time"),
    initialData: [],
  });

  const contests = dbContests.length > 0 ? dbContests : SAMPLE_CONTESTS;

  const statusColors = {
    upcoming: "bg-blue-100 text-blue-700",
    active: "bg-green-100 text-green-700",
    completed: "bg-slate-100 text-slate-600",
  };

  const handleRegistrationSuccess = (contest, { name, email }) => {
    setRegistered(prev => ({ ...prev, [contest.id]: { name, email } }));
    setRegisteringContest(null);
    toast({
      title: "Registration Successful! 🎉",
      description: `${name}, you're registered for "${contest.title}". Check ${email} for confirmation.`,
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <Swords className="w-8 h-8 text-indigo-500" /> Coding Contests
        </h1>
        <p className="text-slate-500 mt-1">Compete with others and climb the ranks</p>
      </div>

      <div className="space-y-4">
        {contests.map((contest) => (
          <GlassCard key={contest.id} className="hover:shadow-xl transition-shadow">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-bold text-slate-800">{contest.title}</h3>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${statusColors[contest.status]}`}>
                    {contest.status}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mb-3">{contest.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" /> {format(new Date(contest.start_time), "MMM d, yyyy HH:mm")}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {contest.duration_minutes} min
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" /> {contest.participants_count} participants
                  </span>
                </div>
              </div>
              <div className="flex flex-col items-end gap-2">
                {contest.status === "upcoming" && (
                  registered[contest.id] ? (
                    <div className="flex items-center gap-2 px-4 py-2 bg-green-100 text-green-700 rounded-xl text-sm font-semibold">
                      <CheckCircle2 className="w-4 h-4" />
                      Registered as {registered[contest.id].name}
                    </div>
                  ) : (
                    <Button
                      className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white"
                      onClick={() => setRegisteringContest(contest)}
                    >
                      Register Now
                    </Button>
                  )
                )}
                {contest.status === "active" && (
                  <Button className="bg-gradient-to-r from-green-600 to-emerald-600 text-white">
                    Join Now
                  </Button>
                )}
                {contest.status === "completed" && (
                  <Button variant="outline">
                    <Trophy className="w-4 h-4 mr-1" /> View Results
                  </Button>
                )}
              </div>
            </div>
          </GlassCard>
        ))}
      </div>

      {registeringContest && (
        <RegisterModal
          contest={registeringContest}
          onClose={() => setRegisteringContest(null)}
          onSuccess={(data) => handleRegistrationSuccess(registeringContest, data)}
        />
      )}
    </div>
  );
}
import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";

import {
  Code2,
  Flame,
  Trophy,
  Target,
  TrendingUp,
  ArrowRight,
  CheckCircle2,
  Zap,
  BookOpen,
  Lightbulb,
} from "lucide-react";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

import StatCard from "../components/shared/StatCard";
import GlassCard from "../components/shared/GlassCard";
import DifficultyBadge from "../components/shared/DifficultyBadge";
import { useTheme } from "../components/theme/ThemeContext";

export default function Dashboard() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const user = {
    full_name: "Sameera",
  };

  const userProgress = {
    problems_solved: 0,
    current_streak: 0,
    total_points: 0,

    easy_solved: 0,
    medium_solved: 0,
    hard_solved: 0,

    weekly_activity: [
      { date: "Mon", count: 0 },
      { date: "Tue", count: 2 },
      { date: "Wed", count: 4 },
      { date: "Thu", count: 1 },
      { date: "Fri", count: 3 },
      { date: "Sat", count: 5 },
      { date: "Sun", count: 2 },
    ],
  };

  const recentProblems = [
    {
      id: 1,
      title: "Two Sum",
      difficulty: "Easy",
    },
    {
      id: 2,
      title: "Binary Search",
      difficulty: "Medium",
    },
    {
      id: 3,
      title: "Longest Substring",
      difficulty: "Hard",
    },
  ];

  const weeklyData = userProgress.weekly_activity;

  return (
    <div className="space-y-8 p-4">

      {/* Header */}

      <div className="flex flex-col lg:flex-row justify-between items-center gap-5">

        <div className="flex items-center gap-4">

          <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 flex items-center justify-center">

            <Lightbulb
              className="text-white"
              size={22}
            />

          </div>

          <div>

            <h1
              className={`text-3xl font-bold ${
                isDark
                  ? "text-white"
                  : "text-gray-900"
              }`}
            >
              👋 Welcome back, {user.full_name}
            </h1>

            <p
              className={`mt-1 ${
                isDark
                  ? "text-gray-400"
                  : "text-gray-500"
              }`}
            >
              Track your progress and keep coding!
            </p>

          </div>

        </div>

        <Link to={createPageUrl("DailyChallenge")}>

          <button
            className="
            px-5
            py-3
            rounded-xl
            bg-yellow-400
            hover:bg-yellow-500
            flex
            items-center
            gap-2
            font-semibold
            transition
          "
          >

            <Flame size={18} />

            Daily Challenge

          </button>

        </Link>

      </div>


      {/* Stats */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatCard
          icon={Code2}
          label="Problems Solved"
          value={userProgress.problems_solved}
          color="blue"
        />

        <StatCard
          icon={Flame}
          label="Current Streak"
          value={`${userProgress.current_streak} days`}
          color="amber"
        />

        <StatCard
          icon={Trophy}
          label="Total Points"
          value={userProgress.total_points}
          color="purple"
        />

        <StatCard
          icon={Target}
          label="Easy / Med / Hard"
          value={`${userProgress.easy_solved}/${userProgress.medium_solved}/${userProgress.hard_solved}`}
          color="green"
        />

      </div>


      {/* Main section */}

      <div className="grid lg:grid-cols-3 gap-6">

        {/* Chart */}

        <GlassCard className="lg:col-span-2">

          <div className="flex justify-between mb-6">

            <h2
              className={`text-lg font-bold ${
                isDark
                  ? "text-white"
                  : "text-gray-800"
              }`}
            >
              Weekly Activity
            </h2>

            <TrendingUp
              className="text-blue-500"
            />

          </div>

          <ResponsiveContainer
            width="100%"
            height={300}
          >

            <BarChart data={weeklyData}>

              <CartesianGrid
                strokeDasharray="3 3"
              />

              <XAxis dataKey="date"/>

              <YAxis/>

              <Tooltip/>

              <Bar
                dataKey="count"
                fill="#6366F1"
                radius={[10,10,0,0]}
              />

            </BarChart>

          </ResponsiveContainer>

        </GlassCard>


        {/* Right section */}

        <div className="space-y-6">

          <GlassCard>

            <h3 className="font-bold mb-4">
              Quick Actions
            </h3>

            <div className="space-y-3">

              {[
                {
                  title:"Practice Problems",
                  page:"Problems",
                  icon:Code2
                },

                {
                  title:"Continue Learning",
                  page:"Courses",
                  icon:BookOpen
                },

                {
                  title:"Mock Interview",
                  page:"AIInterview",
                  icon:Zap
                }

              ].map((item,index)=>(

                <Link
                  key={index}
                  to={createPageUrl(item.page)}
                  className="
                  flex
                  items-center
                  gap-3
                  p-3
                  rounded-xl
                  hover:bg-gray-100
                  dark:hover:bg-white/10
                  transition
                  "
                >

                  <item.icon size={18}/>

                  <span>
                    {item.title}
                  </span>

                  <ArrowRight
                    size={16}
                    className="ml-auto"
                  />

                </Link>

              ))}

            </div>

          </GlassCard>


          <GlassCard>

            <h3 className="font-bold mb-4">
              Difficulty Breakdown
            </h3>

            {[
              {
                name:"Easy",
                solved:0,
                total:400,
                color:"bg-green-500"
              },

              {
                name:"Medium",
                solved:0,
                total:400,
                color:"bg-yellow-500"
              },

              {
                name:"Hard",
                solved:0,
                total:200,
                color:"bg-red-500"
              }

            ].map((item,index)=>(

              <div
                key={index}
                className="mb-4"
              >

                <div className="flex justify-between mb-2">

                  <span>{item.name}</span>

                  <span>
                    {item.solved}/{item.total}
                  </span>

                </div>

                <div className="h-2 bg-gray-200 rounded-full">

                  <div
                    className={`${item.color} h-2 rounded-full`}
                    style={{
                      width:`${
                        (item.solved/item.total)*100
                      }%`
                    }}
                  />

                </div>

              </div>

            ))}

          </GlassCard>

        </div>

      </div>


      {/* Recent Problems */}

      <GlassCard>

        <div className="flex justify-between mb-5">

          <h2 className="font-bold text-lg">
            Recent Problems
          </h2>

          <Link
            to={createPageUrl("Problems")}
            className="text-blue-500"
          >
            View All
          </Link>

        </div>

        <div className="space-y-2">

          {recentProblems.map(problem=>(

            <Link
              key={problem.id}
              to="#"
              className="
              flex
              justify-between
              p-3
              rounded-xl
              hover:bg-gray-100
              dark:hover:bg-white/10
              "
            >

              <div className="flex gap-3">

                <CheckCircle2
                  size={18}
                />

                <span>
                  {problem.title}
                </span>

              </div>

              <DifficultyBadge
                difficulty={problem.difficulty}
              />

            </Link>

          ))}

        </div>

      </GlassCard>

    </div>
  );
}
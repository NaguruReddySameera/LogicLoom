import React, { useState, useEffect } from "react";
import { base44 } from "@/api/client";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { BookOpen, Play, User, Clock } from "lucide-react";
import GlassCard from "../components/shared/GlassCard";
import LoadingSpinner from "../components/shared/LoadingSpinner";

const DEFAULT_COURSES = [
  {
    title: "DSA Course - Kunal Kushwaha",
    instructor: "Kunal Kushwaha",
    description: "Complete Data Structures and Algorithms course from scratch — one of the best free DSA courses available.",
    category: "DSA",
    thumbnail_url: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=400&h=225&fit=crop",
    lessons: [
      { title: "DSA Full Course", youtube_id: "rZ41y93P2Qo", duration: "Full Course" },
    ],
    total_lessons: 1,
  },
  {
    title: "HashMap - Apna College",
    instructor: "Apna College",
    description: "Learn HashMaps, hashing techniques, collision handling and real-world applications.",
    category: "HashMap",
    thumbnail_url: "https://images.unsplash.com/photo-1509228627152-72ae9ae6848d?w=400&h=225&fit=crop",
    lessons: [
      { title: "HashMap Complete Tutorial", youtube_id: "WeF3_nk-UqY", duration: "Full Lecture" },
    ],
    total_lessons: 1,
  },
  {
    title: "Arrays - Striver",
    instructor: "Striver (TakeUForward)",
    description: "Master arrays with Striver's comprehensive and interview-focused approach.",
    category: "Arrays",
    thumbnail_url: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=225&fit=crop",
    lessons: [
      { title: "Arrays Complete Tutorial", youtube_id: "37E9ckMDdTk", duration: "Full Lecture" },
    ],
    total_lessons: 1,
  },
  {
    title: "Strings - HYR Tutorials",
    instructor: "HYR Tutorials",
    description: "Comprehensive string manipulation and pattern matching techniques.",
    category: "Strings",
    thumbnail_url: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=400&h=225&fit=crop",
    lessons: [
      { title: "Strings Complete Tutorial", youtube_id: "7otVOAZm6R8", duration: "Full Lecture" },
    ],
    total_lessons: 1,
  },
];

export default function Courses() {
  const { data: dbCourses } = useQuery({
    queryKey: ["courses"],
    queryFn: () => base44.entities.Course.list(),
    initialData: [],
  });

  const courses = dbCourses.length > 0 ? dbCourses : DEFAULT_COURSES;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-green-500" />
          Video Courses
        </h1>
        <p className="text-slate-500 mt-1">Learn from the best instructors</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {courses.map((course, i) => (
          <Link key={course.id || i} to={createPageUrl(`CourseDetail?index=${i}`)}>
            <GlassCard className="group hover:shadow-xl hover:shadow-blue-100/40 transition-all duration-300 p-0 overflow-hidden">
              <div className="relative h-44 overflow-hidden">
                <img
                  src={course.thumbnail_url}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <span className="px-2 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white font-medium">
                    {course.category}
                  </span>
                </div>
                <div className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-blue-600 transition-colors">
                  <Play className="w-5 h-5 text-white" />
                </div>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-800 group-hover:text-blue-600 transition-colors">{course.title}</h3>
                <div className="flex items-center gap-2 mt-2 text-sm text-slate-500">
                  <User className="w-3 h-3" /> {course.instructor}
                </div>
                <p className="text-sm text-slate-500 mt-2 line-clamp-2">{course.description}</p>
                <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                  <span className="flex items-center gap-1"><BookOpen className="w-3 h-3" /> {course.total_lessons || course.lessons?.length} lessons</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {course.lessons?.[0]?.duration || "N/A"}</span>
                </div>
              </div>
            </GlassCard>
          </Link>
        ))}
      </div>
    </div>
  );
}
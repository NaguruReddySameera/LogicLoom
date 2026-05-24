import React, { useState } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ChevronLeft, Play, CheckCircle2, Circle, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import GlassCard from "../components/shared/GlassCard";

const DEFAULT_COURSES = [
  {
    title: "DSA Course - Kunal Kushwaha",
    instructor: "Kunal Kushwaha",
    description: "Complete DSA course from scratch — one of the best free DSA courses available.",
    lessons: [
      { title: "DSA Full Course", youtube_id: "rZ41y93P2Qo", duration: "Full Course" },
    ],
    quiz: [
      { question: "What is the time complexity of binary search?", options: ["O(n)", "O(log n)", "O(n²)", "O(1)"], correct_index: 1 },
      { question: "Which data structure uses FIFO?", options: ["Stack", "Queue", "Tree", "Graph"], correct_index: 1 },
    ],
  },
  {
    title: "HashMap - Apna College",
    instructor: "Apna College",
    lessons: [
      { title: "HashMap Complete Tutorial", youtube_id: "WeF3_nk-UqY", duration: "Full Lecture" },
    ],
    quiz: [{ question: "Average lookup time of HashMap?", options: ["O(n)", "O(1)", "O(log n)", "O(n²)"], correct_index: 1 }],
  },
  {
    title: "Arrays - Striver",
    instructor: "Striver (TakeUForward)",
    lessons: [
      { title: "Arrays Complete Tutorial", youtube_id: "37E9ckMDdTk", duration: "Full Lecture" },
    ],
    quiz: [{ question: "Arrays have fixed size in which language?", options: ["Python", "JavaScript", "Java", "Ruby"], correct_index: 2 }],
  },
  {
    title: "Strings - HYR Tutorials",
    instructor: "HYR Tutorials",
    lessons: [
      { title: "Strings Complete Tutorial", youtube_id: "7otVOAZm6R8", duration: "Full Lecture" },
    ],
    quiz: [{ question: "Strings in Java are?", options: ["Mutable", "Immutable", "Both", "None"], correct_index: 1 }],
  },
];

export default function CourseDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const index = parseInt(urlParams.get("index") || "0");
  const course = DEFAULT_COURSES[index] || DEFAULT_COURSES[0];

  const [activeLesson, setActiveLesson] = useState(0);
  const [completedLessons, setCompletedLessons] = useState([]);
  const [showQuiz, setShowQuiz] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const toggleComplete = (i) => {
    setCompletedLessons((prev) =>
      prev.includes(i) ? prev.filter((x) => x !== i) : [...prev, i]
    );
  };

  const quizScore = course.quiz ? Object.entries(quizAnswers).filter(([qi, ai]) => ai === course.quiz[qi].correct_index).length : 0;

  return (
    <div className="space-y-6">
      <Link to={createPageUrl("Courses")} className="inline-flex items-center gap-1 text-sm text-slate-500 hover:text-blue-600">
        <ChevronLeft className="w-4 h-4" /> Back to Courses
      </Link>

      <div>
        <h1 className="text-2xl font-bold text-slate-800">{course.title}</h1>
        <p className="text-slate-500 text-sm mt-1">by {course.instructor} · {course.lessons.length} lessons</p>
        <div className="mt-2 h-2 bg-slate-100 rounded-full overflow-hidden w-64">
          <div className="h-full bg-green-500 rounded-full transition-all" style={{ width: `${(completedLessons.length / course.lessons.length) * 100}%` }} />
        </div>
        <p className="text-xs text-slate-400 mt-1">{completedLessons.length}/{course.lessons.length} completed</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Video Player */}
        <div className="lg:col-span-2 space-y-4">
          <div className="rounded-2xl overflow-hidden shadow-xl bg-black aspect-video">
            <iframe
              src={`https://www.youtube.com/embed/${course.lessons[activeLesson].youtube_id}?rel=0&modestbranding=1`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen={true}
              title={course.lessons[activeLesson].title}
              frameBorder="0"
            />
          </div>
          <GlassCard>
            <h3 className="font-semibold text-slate-800">{course.lessons[activeLesson].title}</h3>
            <p className="text-sm text-slate-500 mt-1">Duration: {course.lessons[activeLesson].duration}</p>
            <Button
              size="sm"
              className="mt-3"
              variant={completedLessons.includes(activeLesson) ? "outline" : "default"}
              onClick={() => toggleComplete(activeLesson)}
            >
              {completedLessons.includes(activeLesson) ? (
                <><CheckCircle2 className="w-4 h-4 mr-1 text-green-500" /> Completed</>
              ) : (
                <><Circle className="w-4 h-4 mr-1" /> Mark Complete</>
              )}
            </Button>
          </GlassCard>

          {/* Quiz */}
          {completedLessons.length === course.lessons.length && course.quiz && (
            <GlassCard>
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-slate-800">Final Assessment</h3>
                {!showQuiz && (
                  <Button size="sm" onClick={() => setShowQuiz(true)}>Take Quiz</Button>
                )}
              </div>
              {showQuiz && (
                <div className="space-y-4">
                  {course.quiz.map((q, qi) => (
                    <div key={qi} className="p-4 bg-slate-50 rounded-xl">
                      <p className="font-medium text-sm text-slate-700 mb-3">{qi + 1}. {q.question}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {q.options.map((opt, oi) => (
                          <button
                            key={oi}
                            onClick={() => !quizSubmitted && setQuizAnswers({ ...quizAnswers, [qi]: oi })}
                            className={`text-left p-2 rounded-lg text-sm transition-all ${
                              quizAnswers[qi] === oi
                                ? quizSubmitted
                                  ? oi === q.correct_index ? "bg-green-100 text-green-700 border-green-300" : "bg-red-100 text-red-700 border-red-300"
                                  : "bg-blue-100 text-blue-700 border-blue-300"
                                : "bg-white border border-slate-200 hover:border-blue-200"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                  {!quizSubmitted ? (
                    <Button onClick={() => setQuizSubmitted(true)}>Submit Quiz</Button>
                  ) : (
                    <div className="p-4 bg-blue-50 rounded-xl text-center">
                      <p className="text-lg font-bold text-blue-700">Score: {quizScore}/{course.quiz.length}</p>
                    </div>
                  )}
                </div>
              )}
            </GlassCard>
          )}
        </div>

        {/* Lesson List */}
        <GlassCard className="p-0 h-fit">
          <div className="p-4 border-b border-slate-100">
            <h3 className="font-semibold text-slate-700 flex items-center gap-2">
              <BookOpen className="w-4 h-4" /> Lessons
            </h3>
          </div>
          <div className="divide-y divide-slate-50">
            {course.lessons.map((lesson, i) => (
              <button
                key={i}
                onClick={() => setActiveLesson(i)}
                className={`w-full text-left p-4 flex items-center gap-3 transition-colors ${
                  i === activeLesson ? "bg-blue-50" : "hover:bg-slate-50"
                }`}
              >
                {completedLessons.includes(i) ? (
                  <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : (
                  <div className={`w-5 h-5 rounded-full border-2 flex-shrink-0 ${i === activeLesson ? "border-blue-500 bg-blue-500" : "border-slate-300"}`}>
                    {i === activeLesson && <Play className="w-3 h-3 text-white m-auto" />}
                  </div>
                )}
                <div>
                  <p className={`text-sm font-medium ${i === activeLesson ? "text-blue-700" : "text-slate-700"}`}>{lesson.title}</p>
                  <p className="text-xs text-slate-400">{lesson.duration}</p>
                </div>
              </button>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
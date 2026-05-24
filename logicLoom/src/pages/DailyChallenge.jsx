// import React, { useState, useEffect } from "react";
// import { base44 } from "@/api/client";
// import { useQuery } from "@tanstack/react-query";
// import { Flame, Clock, Calendar } from "lucide-react";
// import DifficultyBadge from "../components/shared/DifficultyBadge";
// import TopicBadge from "../components/shared/TopicBadge";
// import CodeEditor from "../components/editor/CodeEditor";
// import GlassCard from "../components/shared/GlassCard";
// import LoadingSpinner from "../components/shared/LoadingSpinner";

// function CountdownTimer() {
//   const [timeLeft, setTimeLeft] = useState("");

//   useEffect(() => {
//     const tick = () => {
//       const now = new Date();
//       const tomorrow = new Date(now);
//       tomorrow.setDate(tomorrow.getDate() + 1);
//       tomorrow.setHours(0, 0, 0, 0);
//       const diff = tomorrow - now;
//       const h = Math.floor(diff / 3600000);
//       const m = Math.floor((diff % 3600000) / 60000);
//       const s = Math.floor((diff % 60000) / 1000);
//       setTimeLeft(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
//     };
//     tick();
//     const i = setInterval(tick, 1000);
//     return () => clearInterval(i);
//   }, []);

//   return (
//     <div className="flex items-center gap-2 text-sm">
//       <Clock className="w-4 h-4 text-amber-500" />
//       <span className="font-mono font-bold text-slate-700">{timeLeft}</span>
//       <span className="text-slate-400">until next challenge</span>
//     </div>
//   );
// }

// export default function DailyChallenge() {
//   const today = new Date().toISOString().split("T")[0];

//   const { data: problems, isLoading } = useQuery({
//     queryKey: ["dailyProblem"],
//     queryFn: () => base44.entities.Problem.list("-created_date", 50),
//   });

//   // Pick a "daily" problem deterministically from available problems
//   const dailyProblem = problems?.[new Date().getDate() % (problems?.length || 1)];

//   const handleRun = async (code, language) => {
//     const res = await base44.integrations.Core.InvokeLLM({
//       prompt: `Simulate running this ${language} code for "${dailyProblem?.title}". Code:\n${code}\nInput: ${dailyProblem?.example_input}\nExpected: ${dailyProblem?.example_output}`,
//     });
//     return res;
//   };

//   const handleSubmit = async (code, language) => {
//     await base44.entities.Submission.create({
//       problem_id: dailyProblem?.id,
//       problem_title: dailyProblem?.title,
//       language,
//       code,
//       status: "Pending",
//     });
//     const res = await base44.integrations.Core.InvokeLLM({
//       prompt: `Evaluate this ${language} solution for "${dailyProblem?.title}": ${dailyProblem?.description}\nCode:\n${code}\nProvide verdict.`,
//     });
//     return res;
//   };

//   if (isLoading) return <LoadingSpinner />;

//   return (
//     <div className="space-y-6">
//       <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
//         <div>
//           <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
//             <Flame className="w-8 h-8 text-amber-500" />
//             Daily Challenge
//           </h1>
//           <p className="text-slate-500 mt-1 flex items-center gap-2">
//             <Calendar className="w-4 h-4" /> {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
//           </p>
//         </div>
//         <CountdownTimer />
//       </div>

//       {dailyProblem ? (
//         <>
//           {/* Challenge Card */}
//           <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white p-6 shadow-2xl">
//             <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-500/20 to-orange-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
//             <div className="relative">
//               <div className="flex items-center gap-3 mb-2">
//                 <Flame className="w-5 h-5 text-amber-400" />
//                 <span className="text-amber-400 text-sm font-semibold uppercase tracking-wider">Today's Challenge</span>
//               </div>
//               <h2 className="text-2xl font-bold mb-3">{dailyProblem.title}</h2>
//               <div className="flex gap-2 mb-4">
//                 <DifficultyBadge difficulty={dailyProblem.difficulty} />
//                 <TopicBadge topic={dailyProblem.topic} />
//               </div>
//               <p className="text-slate-300 text-sm leading-relaxed max-w-2xl line-clamp-3">{dailyProblem.description}</p>
//             </div>
//           </div>

//           {/* Problem + Editor */}
//           <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
//             <GlassCard className="overflow-y-auto max-h-[500px] scrollbar-thin">
//               <h3 className="text-lg font-semibold text-slate-800 mb-4">Problem Description</h3>
//               <div className="text-sm text-slate-600 space-y-4">
//                 <p className="whitespace-pre-wrap">{dailyProblem.description}</p>
//                 {dailyProblem.example_input && (
//                   <div className="grid grid-cols-2 gap-3">
//                     <div>
//                       <h4 className="font-semibold text-slate-700 mb-1">Input</h4>
//                       <pre className="bg-slate-900 text-green-400 p-3 rounded-lg text-xs">{dailyProblem.example_input}</pre>
//                     </div>
//                     <div>
//                       <h4 className="font-semibold text-slate-700 mb-1">Output</h4>
//                       <pre className="bg-slate-900 text-green-400 p-3 rounded-lg text-xs">{dailyProblem.example_output}</pre>
//                     </div>
//                   </div>
//                 )}
//                 {dailyProblem.constraints && (
//                   <div>
//                     <h4 className="font-semibold text-slate-700 mb-1">Constraints</h4>
//                     <p className="bg-amber-50 p-3 rounded-lg font-mono text-xs">{dailyProblem.constraints}</p>
//                   </div>
//                 )}
//               </div>
//             </GlassCard>

//             <div className="rounded-2xl overflow-hidden border border-slate-700 shadow-xl min-h-[500px]">
//               <CodeEditor starterCode={dailyProblem.starter_code} onRun={handleRun} onSubmit={handleSubmit} />
//             </div>
//           </div>
//         </>
//       ) : (
//         <GlassCard className="text-center py-12">
//           <Flame className="w-12 h-12 text-slate-300 mx-auto mb-3" />
//           <p className="text-slate-500">No daily challenge available yet. Check back soon!</p>
//         </GlassCard>
//       )}
//     </div>
//   );
// }
import React, { useState, useEffect } from "react";
import { Flame, Clock, Calendar } from "lucide-react";
import DifficultyBadge from "../components/shared/DifficultyBadge";
import TopicBadge from "../components/shared/TopicBadge";
import CodeEditor from "../components/editor/CodeEditor";
import GlassCard from "../components/shared/GlassCard";

function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState("");

  useEffect(() => {
    const tick = () => {
      const now = new Date();

      const tomorrow = new Date(now);
      tomorrow.setDate(tomorrow.getDate() + 1);
      tomorrow.setHours(0,0,0,0);

      const diff = tomorrow - now;

      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);

      setTimeLeft(
        `${String(h).padStart(2,"0")}:${String(m).padStart(2,"0")}:${String(s).padStart(2,"0")}`
      );
    };

    tick();

    const interval = setInterval(
      tick,
      1000
    );

    return ()=>clearInterval(interval);

  },[]);

  return (
    <div className="flex items-center gap-2 text-sm">

      <Clock className="w-4 h-4 text-amber-500"/>

      <span className="font-bold">

        {timeLeft}

      </span>

      <span className="text-gray-500">

        until next challenge

      </span>

    </div>
  );
}

export default function DailyChallenge(){

const dailyProblem={

id:1,

title:"Two Sum",

difficulty:"Easy",

topic:"Arrays",

description:
"Given an array of integers nums and a target integer target, return indices of the two numbers such that they add up to target.",

example_input:
"nums=[2,7,11,15], target=9",

example_output:
"[0,1]",

constraints:
"2 <= nums.length <= 10000",

starter_code:
`function twoSum(nums,target){

}`
};


const handleRun=async(code,language)=>{

return{
output:"Code executed successfully"
};

};

const handleSubmit=async(code,language)=>{

return{
output:"Accepted ✅"
};

};

return(

<div className="space-y-6">

<div className="flex justify-between items-center">

<div>

<h1 className="text-3xl font-bold flex gap-3 items-center">

<Flame className="text-amber-500"/>

Daily Challenge

</h1>

<p className="flex gap-2 mt-2 text-gray-500">

<Calendar size={16}/>

{
new Date().toLocaleDateString(
"en-US",
{
weekday:"long",
month:"long",
day:"numeric"
}
)
}

</p>

</div>

<CountdownTimer/>

</div>


{/* Challenge Card */}

<div className="rounded-2xl p-6 bg-gradient-to-r from-slate-900 to-indigo-900 text-white">

<h2 className="text-2xl font-bold mb-3">

{dailyProblem.title}

</h2>

<div className="flex gap-2 mb-4">

<DifficultyBadge
difficulty={dailyProblem.difficulty}
/>

<TopicBadge
topic={dailyProblem.topic}
/>

</div>

<p>

{dailyProblem.description}

</p>

</div>


<div className="grid xl:grid-cols-2 gap-6">

<GlassCard>

<h3 className="font-bold mb-4">

Problem Description

</h3>

<div className="space-y-4">

<div>

<h4 className="font-semibold">

Input

</h4>

<pre className="bg-slate-900 text-green-400 p-3 rounded-lg">

{dailyProblem.example_input}

</pre>

</div>

<div>

<h4 className="font-semibold">

Output

</h4>

<pre className="bg-slate-900 text-green-400 p-3 rounded-lg">

{dailyProblem.example_output}

</pre>

</div>

<div>

<h4 className="font-semibold">

Constraints

</h4>

<p>

{dailyProblem.constraints}

</p>

</div>

</div>

</GlassCard>


<div className="border rounded-2xl overflow-hidden">

<CodeEditor
starterCode={dailyProblem.starter_code}
onRun={handleRun}
onSubmit={handleSubmit}
/>

</div>

</div>

</div>

);

}
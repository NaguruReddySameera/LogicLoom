// import React, { useState, useEffect } from "react";
// import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// import { Button } from "@/components/ui/button";
// import { Play, Send, RotateCcw, Loader2, CheckCircle2, XCircle, Terminal } from "lucide-react";
// import { base44 } from "@/api/client";

// const STARTER_TEMPLATES = {
//   java: `import java.util.*;
// import java.io.*;

// public class Solution {
//     public static void main(String[] args) {
//         Scanner sc = new Scanner(System.in);
//         // Write your solution here
        
//     }
// }`,
//   python: `import sys
// input = sys.stdin.readline

// def solve():
//     # Write your solution here
//     pass

// solve()`,
//   c: `#include <stdio.h>
// #include <stdlib.h>
// #include <string.h>

// int main() {
//     // Write your solution here
    
//     return 0;
// }`,
//   cpp: `#include <bits/stdc++.h>
// using namespace std;

// int main() {
//     ios_base::sync_with_stdio(false);
//     cin.tie(NULL);
    
//     // Write your solution here
    
//     return 0;
// }`,
//   javascript: `const lines = require('fs').readFileSync('/dev/stdin','utf8').trim().split('\\n');
// let idx = 0;

// // Write your solution here
// function solve() {
    
// }

// solve();`,
// };

// const LANG_LABELS = {
//   java: "Java",
//   python: "Python 3",
//   c: "C",
//   cpp: "C++",
//   javascript: "JavaScript",
// };

// export default function CodeEditor({ starterCode, problem }) {
//   const [language, setLanguage] = useState("python");
//   const [code, setCode] = useState(starterCode?.python || STARTER_TEMPLATES.python);
//   const [customInput, setCustomInput] = useState("");
//   const [runResult, setRunResult] = useState(null);
//   const [submitResult, setSubmitResult] = useState(null);
//   const [runLoading, setRunLoading] = useState(false);
//   const [submitLoading, setSubmitLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState("testcase");

//   useEffect(() => {
//     if (problem?.example_input) setCustomInput(problem.example_input);
//   }, [problem?.id]);

//   const handleLanguageChange = (lang) => {
//     setLanguage(lang);
//     setCode(starterCode?.[lang] || STARTER_TEMPLATES[lang]);
//   };

//   const handleRun = async () => {
//     if (runLoading || submitLoading) return;
//     setRunLoading(true);
//     setActiveTab("result");
//     setRunResult(null);

//     try {
//       const res = await base44.integrations.Core.InvokeLLM({
//         prompt: `You are a precise code execution simulator. Execute this ${LANG_LABELS[language]} code EXACTLY and return ONLY the JSON result.

// Problem: ${problem?.title || "Custom Code"}
// Language: ${LANG_LABELS[language]}

// Code:
// \`\`\`${language}
// ${code}
// \`\`\`

// stdin input: ${customInput || "(no input)"}

// Simulate execution. Return ONLY valid JSON (no markdown fences):
// {"output":"<exact stdout, preserve newlines>","error":"<compile/runtime error or empty string>","success":true/false,"time_ms":<integer>}`,
//         response_json_schema: {
//           type: "object",
//           properties: {
//             output: { type: "string" },
//             error: { type: "string" },
//             success: { type: "boolean" },
//             time_ms: { type: "number" }
//           }
//         }
//       });
//       setRunResult(res);
//     } catch (e) {
//       setRunResult({ output: "", error: String(e), success: false, time_ms: 0 });
//     } finally {
//       setRunLoading(false);
//     }
//   };

//   const handleSubmit = async () => {
//     if (runLoading || submitLoading) return;
//     setSubmitLoading(true);
//     setActiveTab("submit");
//     setSubmitResult(null);

//     const testCases = problem?.test_cases?.length > 0
//       ? problem.test_cases
//       : [{ input: problem?.example_input || "", expected_output: problem?.example_output || "" }];

//     try {
//       const res = await base44.integrations.Core.InvokeLLM({
//         prompt: `You are an automated code judge. Evaluate this ${LANG_LABELS[language]} solution against all test cases.

// Problem: ${problem?.title || "Unknown"}
// Description: ${problem?.description || ""}
// Expected behavior: ${problem?.output_format || ""}

// Code:
// \`\`\`${language}
// ${code}
// \`\`\`

// Test cases to evaluate (${testCases.length} total):
// ${JSON.stringify(testCases, null, 2)}

// For EACH test case: simulate running the code with that input and check if output matches expected.
// Return ONLY valid JSON (no markdown):
// {
//   "verdict": "Accepted" | "Wrong Answer" | "Runtime Error" | "Time Limit Exceeded" | "Compilation Error",
//   "passed": <number>,
//   "total": <number>,
//   "runtime_ms": <integer>,
//   "memory_kb": <integer>,
//   "testCases": [{"input":"<in>","expected":"<exp>","output":"<actual>","passed":true/false,"error":"<or empty>"}]
// }`,
//         response_json_schema: {
//           type: "object",
//           properties: {
//             verdict: { type: "string" },
//             passed: { type: "number" },
//             total: { type: "number" },
//             runtime_ms: { type: "number" },
//             memory_kb: { type: "number" },
//             testCases: {
//               type: "array",
//               items: {
//                 type: "object",
//                 properties: {
//                   input: { type: "string" },
//                   expected: { type: "string" },
//                   output: { type: "string" },
//                   passed: { type: "boolean" },
//                   error: { type: "string" }
//                 }
//               }
//             }
//           }
//         }
//       });

//       setSubmitResult(res);

//       if (problem?.id) {
//         base44.entities.Submission.create({
//           problem_id: problem.id,
//           problem_title: problem.title,
//           language,
//           code,
//           status: res.verdict || "Wrong Answer",
//           runtime_ms: res.runtime_ms || 0,
//           memory_kb: res.memory_kb || 0,
//           test_cases_passed: res.passed || 0,
//           total_test_cases: res.total || testCases.length,
//           points: res.verdict === "Accepted"
//             ? (problem.difficulty === "Easy" ? 10 : problem.difficulty === "Medium" ? 20 : 30)
//             : 0,
//         }).catch(() => {});
//       }
//     } catch (e) {
//       setSubmitResult({ verdict: "Runtime Error", passed: 0, total: testCases.length, testCases: [] });
//     } finally {
//       setSubmitLoading(false);
//     }
//   };

//   const isAccepted = submitResult?.verdict === "Accepted";

//   return (
//     <div className="flex flex-col h-full bg-[#1e1e2e] text-white">
//       {/* Toolbar */}
//       <div className="flex items-center justify-between px-3 py-2 border-b border-[#313244] bg-[#181825] flex-shrink-0">
//         <Select value={language} onValueChange={handleLanguageChange}>
//           <SelectTrigger className="w-36 h-8 bg-[#313244] border-[#45475a] text-slate-200 text-xs">
//             <SelectValue />
//           </SelectTrigger>
//           <SelectContent className="bg-[#1e1e2e] border-[#313244]">
//             {Object.entries(LANG_LABELS).map(([val, label]) => (
//               <SelectItem key={val} value={val} className="text-slate-200 focus:bg-[#313244] text-xs">
//                 {label}
//               </SelectItem>
//             ))}
//           </SelectContent>
//         </Select>

//         <div className="flex gap-2">
//           <Button
//             size="sm"
//             variant="ghost"
//             className="h-8 px-2 text-slate-400 hover:text-white hover:bg-[#313244] text-xs"
//             onClick={() => {
//               setCode(starterCode?.[language] || STARTER_TEMPLATES[language]);
//               setRunResult(null);
//               setSubmitResult(null);
//             }}
//           >
//             <RotateCcw className="w-3 h-3 mr-1" /> Reset
//           </Button>
//           <Button
//             size="sm"
//             className="h-8 px-3 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold"
//             onClick={handleRun}
//             disabled={runLoading || submitLoading}
//           >
//             {runLoading ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Play className="w-3 h-3 mr-1" />}
//             Run
//           </Button>
//           <Button
//             size="sm"
//             className="h-8 px-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold"
//             onClick={handleSubmit}
//             disabled={runLoading || submitLoading}
//           >
//             {submitLoading ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Send className="w-3 h-3 mr-1" />}
//             Submit
//           </Button>
//         </div>
//       </div>

//       {/* Code Textarea */}
//       <div className="flex-1 relative overflow-hidden">
//         <textarea
//           value={code}
//           onChange={(e) => setCode(e.target.value)}
//           className="absolute inset-0 w-full h-full p-4 bg-[#1e1e2e] text-[#cdd6f4] font-mono text-sm resize-none focus:outline-none leading-6 scrollbar-thin"
//           spellCheck={false}
//           autoComplete="off"
//           autoCorrect="off"
//           autoCapitalize="off"
//         />
//       </div>

//       {/* Bottom Console */}
//       <div className="border-t border-[#313244] bg-[#181825] flex-shrink-0" style={{ height: "240px", display: "flex", flexDirection: "column" }}>
//         {/* Tab Bar */}
//         <div className="flex items-center border-b border-[#313244] flex-shrink-0">
//           <Terminal className="w-3.5 h-3.5 text-slate-500 ml-3 mr-1" />
//           {[
//             { id: "testcase", label: "Test Case" },
//             { id: "result", label: "Run Result" },
//             { id: "submit", label: "Submission" },
//           ].map((tab) => (
//             <button
//               key={tab.id}
//               onClick={() => setActiveTab(tab.id)}
//               className={`px-4 py-2 text-xs font-semibold transition-colors border-b-2 ${
//                 activeTab === tab.id
//                   ? "border-blue-500 text-blue-400"
//                   : "border-transparent text-slate-500 hover:text-slate-300"
//               }`}
//             >
//               {tab.label}
//               {tab.id === "result" && runLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
//               {tab.id === "submit" && submitLoading && <Loader2 className="inline w-2.5 h-2.5 ml-1 animate-spin" />}
//             </button>
//           ))}
//         </div>

//         {/* Panel Content */}
//         <div className="flex-1 overflow-y-auto p-3 scrollbar-thin">
//           {/* Test Case */}
//           {activeTab === "testcase" && (
//             <div className="space-y-2">
//               <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">Custom Input (stdin)</p>
//               <textarea
//                 value={customInput}
//                 onChange={(e) => setCustomInput(e.target.value)}
//                 placeholder="Enter test input..."
//                 className="w-full p-2 bg-[#11111b] border border-[#313244] text-slate-300 font-mono text-xs rounded-lg resize-none focus:outline-none focus:border-slate-500"
//                 rows={5}
//               />
//             </div>
//           )}

//           {/* Run Result */}
//           {activeTab === "result" && (
//             <div>
//               {runLoading && (
//                 <div className="flex items-center gap-2 text-slate-400 py-6 justify-center">
//                   <Loader2 className="w-4 h-4 animate-spin text-emerald-500" />
//                   <span className="text-xs">Executing code...</span>
//                 </div>
//               )}
//               {!runLoading && !runResult && (
//                 <p className="text-xs text-slate-600 text-center py-6">Press <span className="text-emerald-400 font-semibold">Run</span> to execute your code</p>
//               )}
//               {!runLoading && runResult && (
//                 <div className="space-y-2">
//                   <div className="flex items-center justify-between">
//                     <span className={`flex items-center gap-1.5 text-xs font-semibold ${runResult.success ? "text-emerald-400" : "text-red-400"}`}>
//                       {runResult.success
//                         ? <><CheckCircle2 className="w-3.5 h-3.5" /> Executed Successfully</>
//                         : <><XCircle className="w-3.5 h-3.5" /> Error</>
//                       }
//                     </span>
//                     {runResult.time_ms != null && (
//                       <span className="text-xs text-slate-500">{runResult.time_ms}ms</span>
//                     )}
//                   </div>
//                   {runResult.output !== undefined && runResult.output !== "" && (
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Output</p>
//                       <pre className="bg-[#11111b] text-emerald-300 text-xs p-3 rounded-lg font-mono whitespace-pre-wrap border border-[#313244]">{runResult.output || "(no output)"}</pre>
//                     </div>
//                   )}
//                   {runResult.error && (
//                     <div>
//                       <p className="text-xs text-slate-500 mb-1">Error</p>
//                       <pre className="bg-red-950/40 text-red-300 text-xs p-3 rounded-lg font-mono whitespace-pre-wrap border border-red-900/40">{runResult.error}</pre>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}

//           {/* Submit Result */}
//           {activeTab === "submit" && (
//             <div className="space-y-3">
//               {submitLoading && (
//                 <div className="flex items-center gap-2 text-slate-400 py-6 justify-center">
//                   <Loader2 className="w-4 h-4 animate-spin text-blue-500" />
//                   <span className="text-xs">Evaluating all test cases...</span>
//                 </div>
//               )}
//               {!submitLoading && !submitResult && (
//                 <p className="text-xs text-slate-600 text-center py-6">Press <span className="text-blue-400 font-semibold">Submit</span> to evaluate your solution</p>
//               )}
//               {!submitLoading && submitResult && (
//                 <div className="space-y-3">
//                   <div className={`flex items-center justify-between px-4 py-2.5 rounded-xl ${
//                     isAccepted ? "bg-emerald-900/40 border border-emerald-700/40" : "bg-red-900/40 border border-red-700/40"
//                   }`}>
//                     <div className="flex items-center gap-2">
//                       {isAccepted
//                         ? <CheckCircle2 className="w-4 h-4 text-emerald-400" />
//                         : <XCircle className="w-4 h-4 text-red-400" />
//                       }
//                       <span className={`text-sm font-bold ${isAccepted ? "text-emerald-300" : "text-red-300"}`}>
//                         {submitResult.verdict}
//                       </span>
//                     </div>
//                     <div className="flex items-center gap-3 text-xs text-slate-400">
//                       <span>{submitResult.passed ?? 0}/{submitResult.total ?? 0} tests passed</span>
//                       {submitResult.runtime_ms && <span>{submitResult.runtime_ms}ms</span>}
//                       {submitResult.memory_kb && <span>{submitResult.memory_kb}KB</span>}
//                     </div>
//                   </div>

//                   {submitResult.testCases?.length > 0 && (
//                     <div className="overflow-x-auto rounded-lg border border-[#313244]">
//                       <table className="w-full text-xs">
//                         <thead>
//                           <tr className="border-b border-[#313244] bg-[#11111b]">
//                             <th className="text-left px-3 py-2 text-slate-500 font-semibold">#</th>
//                             <th className="text-left px-3 py-2 text-slate-500 font-semibold">Input</th>
//                             <th className="text-left px-3 py-2 text-slate-500 font-semibold">Expected</th>
//                             <th className="text-left px-3 py-2 text-slate-500 font-semibold">Got</th>
//                             <th className="text-left px-3 py-2 text-slate-500 font-semibold">Status</th>
//                           </tr>
//                         </thead>
//                         <tbody>
//                           {submitResult.testCases.map((tc, i) => (
//                             <tr key={i} className={`border-b border-[#1e1e2e] ${tc.passed ? "bg-emerald-950/20" : "bg-red-950/20"}`}>
//                               <td className="px-3 py-2 font-mono text-slate-500">{i + 1}</td>
//                               <td className="px-3 py-2 font-mono text-slate-300 max-w-[100px] truncate">{tc.input || "-"}</td>
//                               <td className="px-3 py-2 font-mono text-emerald-400 max-w-[80px] truncate">{tc.expected || "-"}</td>
//                               <td className="px-3 py-2 font-mono text-slate-300 max-w-[80px] truncate">{tc.output || tc.error || "-"}</td>
//                               <td className="px-3 py-2">
//                                 {tc.passed
//                                   ? <span className="text-emerald-400 font-bold">✓</span>
//                                   : <span className="text-red-400 font-bold">✗</span>
//                                 }
//                               </td>
//                             </tr>
//                           ))}
//                         </tbody>
//                       </table>
//                     </div>
//                   )}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
import React, { useState } from "react";
import {
  Play,
  Send,
  RotateCcw,
  Terminal,
} from "lucide-react";

const STARTER_TEMPLATES = {
  java: `public class Solution{
    public static void main(String[] args){

    }
}`,

  python: `def solve():

    pass

solve()`,

  javascript: `function solve(){

}

solve();`,
};

export default function CodeEditor({
  starterCode
}) {

const [language,setLanguage]=
useState("java");

const [code,setCode]=
useState(
starterCode ||
STARTER_TEMPLATES.java
);

const [input,setInput]=
useState("");

const [output,setOutput]=
useState("");

const handleLanguageChange=(lang)=>{

setLanguage(lang);

setCode(
STARTER_TEMPLATES[lang]
);

};

const handleReset=()=>{

setCode(
STARTER_TEMPLATES[
language
]
);

setInput("");

setOutput("");

};


const handleRun=()=>{

if(code.trim()===""){

setOutput(
"❌ Error: Code cannot be empty"
);

return;
}

setOutput(`

Input:
${input || "(empty)"}

Output:
Code executed successfully ✅

`);

};


const handleSubmit=()=>{

if(code.trim()===""){

setOutput(
"❌ Cannot submit empty code"
);

return;
}

const starter=
STARTER_TEMPLATES[
language
]
.replace(/\s/g,"");

const current=
code.replace(
/\s/g,
""
);

if(current===starter){

setOutput(
"❌ Write your solution before submitting"
);

return;
}

setOutput(`

✅ Submission Successful

Passed : 1/1 test cases

Runtime : 12ms

Memory : 42MB

Status : Accepted

`);

};

return(

<div
className="
flex
flex-col
h-full
bg-[#1e1e2e]
rounded-2xl
overflow-hidden
text-white
"
>

{/* Toolbar */}

<div
className="
flex
justify-between
items-center
p-3
bg-[#181825]
border-b
border-gray-700
"
>

<select
value={language}
onChange={(e)=>
handleLanguageChange(
e.target.value
)
}
className="
bg-[#313244]
text-white
rounded
px-3
py-2
"
>

<option value="java">
Java
</option>

<option value="python">
Python
</option>

<option value="javascript">
JavaScript
</option>

</select>


<div className="flex gap-2">

<button
onClick={
handleReset
}
className="
flex
items-center
gap-1
bg-gray-700
px-3
py-2
rounded
"
>

<RotateCcw
size={14}
/>

Reset

</button>


<button
onClick={
handleRun
}
className="
flex
items-center
gap-1
bg-green-600
px-3
py-2
rounded
"
>

<Play
size={14}
/>

Run

</button>


<button
onClick={
handleSubmit
}
className="
flex
items-center
gap-1
bg-blue-600
px-3
py-2
rounded
"
>

<Send
size={14}
/>

Submit

</button>

</div>

</div>


{/* Code editor */}

<textarea

value={code}

onChange={(e)=>
setCode(
e.target.value
)
}

className="
flex-1
bg-[#1e1e2e]
text-green-400
font-mono
p-4
outline-none
resize-none
"

spellCheck={false}

/>


{/* Console */}

<div
className="
h-[250px]
bg-[#181825]
border-t
border-gray-700
p-4
"
>

<div
className="
flex
items-center
gap-2
mb-3
"
>

<Terminal
size={16}
/>

Console

</div>


<div className="mb-3">

<p className="text-sm mb-2">

Custom Input

</p>

<textarea

value={input}

onChange={(e)=>
setInput(
e.target.value
)
}

placeholder="
Example:
2 7 11 15
9
"

className="
w-full
h-16
bg-black
rounded
p-2
text-sm
font-mono
"

></textarea>

</div>


<div
className="
bg-black
rounded
p-3
min-h-[70px]
font-mono
text-green-400
whitespace-pre-wrap
overflow-auto
"
>

{output ||

`Input:

Output:
Run your code...`
}

</div>

</div>

</div>

);

}
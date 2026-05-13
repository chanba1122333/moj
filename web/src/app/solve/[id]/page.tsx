"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ChevronLeft, Play, Loader2, XCircle, CheckCircle2 } from "lucide-react";
import Editor from "@monaco-editor/react";
import { problems, Problem } from "@/lib/problems";

export default function SolvePage() {
  const params = useParams();
  const id = params?.id as string;

  const [problem, setProblem] = useState<Problem | null>(null);
  const [language, setLanguage] = useState("python");
  const [code, setCode] = useState("");
  
  const [isSubmitting, setIsSubmitting] = useState(false);
  // gradingStatus: null | "running" | "wrong" | "correct" | "analyzing" | "done"
  const [gradingStatus, setGradingStatus] = useState<"running" | "wrong" | "correct" | "analyzing" | "done" | null>(null);
  const [toast, setToast] = useState<{ message: string; type: "error" | "success" } | null>(null);

  useEffect(() => {
    if (id) {
      const p = problems[id];
      if (p) {
        setProblem(p);
        setCode("def solve():\n    pass\n\nif __name__ == '__main__':\n    solve()");
      }
    }
  }, [id]);

  const handleLanguageChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const lang = e.target.value;
    setLanguage(lang);
    if (lang === "python") setCode("def solve():\n    pass\n\nif __name__ == '__main__':\n    solve()");
    if (lang === "go") setCode("package main\n\nimport \"fmt\"\n\nfunc main() {\n    fmt.Println(\"Hello\")\n}");
    if (lang === "cpp") setCode("#include <iostream>\nusing namespace std;\n\nint main() {\n    return 0;\n}");
  };

  const showToast = (message: string, type: "error" | "success" = "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setGradingStatus("running");
    setToast(null);

    try {
      // 1. 실제 채점 서버 연동 (도커 샌드박스)
      const judgeResponse = await fetch("http://localhost:8080/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          problem_id: id,
          language,
          code
        })
      });

      if (!judgeResponse.ok) {
        throw new Error("채점 서버 통신 실패");
      }
      
      const judgeResult = await judgeResponse.json();
      
      // UX를 위해 약간의 지연 시간 (채점되는 느낌)
      await new Promise(r => setTimeout(r, 600));

      if (judgeResult.status === "accepted") {
        setGradingStatus("correct");
      } else if (judgeResult.status === "time_limit_exceeded") {
        setGradingStatus("wrong");
        showToast("시간 초과 (Time Limit Exceeded)");
      } else {
        setGradingStatus("wrong");
      }
      
      // 2초 뒤 AI 분석 시작
      await new Promise(r => setTimeout(r, 1500));
      setGradingStatus("analyzing");

      let diagnosticTag = "코드의 전반적인 로직과 스타일을 점검해주세요.";
      if (judgeResult.status === "time_limit_exceeded") {
        diagnosticTag = "무한 루프에 빠졌거나, 알고리즘의 시간 복잡도가 너무 높습니다.";
      } else if (judgeResult.failed_cases && judgeResult.failed_cases.length > 0) {
        diagnosticTag = judgeResult.failed_cases[0].diagnostic_tag || "알 수 없는 논리 오류";
      }

      // 2. AI 분석 요청 (정답이든 오답이든 무조건 피드백)
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          language,
          status: judgeResult.status,
          diagnosticTag: diagnosticTag
        })
      });

      const data = await response.json();
      if (data.annotatedCode) {
        setCode(data.annotatedCode);
        setGradingStatus("done");
        if (judgeResult.status === "accepted") {
          showToast("정답입니다! AI의 칭찬/리팩토링 피드백을 확인하세요.", "success");
        } else {
          showToast("AI 분석이 완료되었습니다. 코드의 주석을 확인하세요.", "success");
        }
      } else if (data.error) {
        setGradingStatus(null);
        showToast(`AI 분석 실패: ${data.error}`);
      }
    } catch (error) {
      setGradingStatus(null);
      showToast("서버와 통신할 수 없습니다. 서버가 켜져 있는지 확인해주세요.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!problem) return <div className="p-8">문제 정보를 불러오는 중입니다...</div>;

  return (
    <div className="h-screen flex flex-col bg-white text-gray-900 font-sans overflow-hidden">
      {/* Header */}
      <header className="h-14 border-b border-gray-200 flex items-center justify-between px-4 shrink-0 bg-white z-10 shadow-sm">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-gray-500 hover:text-blue-600 transition-colors flex items-center gap-1 font-medium text-sm">
            <ChevronLeft className="w-4 h-4" /> 문제 목록
          </Link>
          <div className="h-4 w-px bg-gray-300"></div>
          <h1 className="font-bold text-gray-800 tracking-tight">{problem.id}번: {problem.title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <select 
            value={language} 
            onChange={handleLanguageChange}
            className="bg-white border border-gray-300 text-sm rounded-md px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 text-gray-700 shadow-sm font-medium"
          >
            <option value="python">Python 3</option>
            <option value="go">Go 1.21</option>
            <option value="cpp">C++ 17</option>
          </select>
          <button 
            onClick={handleSubmit}
            disabled={isSubmitting}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed text-white text-sm font-semibold px-5 py-1.5 rounded-md flex items-center gap-1.5 transition-colors shadow-sm"
          >
            {isSubmitting ? (
              <span className="animate-pulse">진행 중...</span>
            ) : (
              <><Play className="w-3.5 h-3.5 fill-current" /> 제출</>
            )}
          </button>
        </div>
      </header>

      {/* Main Split Pane */}
      <div className="flex-1 flex overflow-hidden min-h-0">
        {/* Left Pane: Problem Description */}
        <div className="w-1/2 border-r border-gray-200 overflow-y-auto p-8 bg-white h-full">
          <div className="prose prose-sm max-w-none prose-headings:text-gray-800 prose-p:text-gray-600 prose-pre:bg-gray-50 prose-pre:text-gray-800 prose-pre:border prose-pre:border-gray-200">
            <h2 className="text-2xl font-bold mb-4">{problem.title}</h2>
            
            <div className="flex gap-2 mb-8">
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-semibold border border-gray-200">
                시간 제한: 1초
              </span>
              <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded text-xs font-semibold border border-gray-200">
                메모리 제한: 128 MB
              </span>
            </div>

            <h3 className="text-lg font-bold border-b border-gray-200 pb-2 mb-3">문제</h3>
            <p className="whitespace-pre-wrap">{problem.description}</p>
            
            <h3 className="text-lg font-bold border-b border-gray-200 pb-2 mb-3 mt-8">입력</h3>
            <p className="whitespace-pre-wrap">{problem.inputDesc}</p>
            
            <h3 className="text-lg font-bold border-b border-gray-200 pb-2 mb-3 mt-8">출력</h3>
            <p className="whitespace-pre-wrap">{problem.outputDesc}</p>

            {problem.samples.map((sample, idx) => (
              <div key={idx} className="mt-8 flex gap-6">
                <div className="flex-1">
                  <h3 className="text-lg font-bold pb-2 mb-2">예제 입력 {idx + 1}</h3>
                  <pre className="p-4 rounded-md font-mono text-sm">
                    {sample.input}
                  </pre>
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold pb-2 mb-2">예제 출력 {idx + 1}</h3>
                  <pre className="p-4 rounded-md font-mono text-sm">
                    {sample.output}
                  </pre>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Pane: Code Editor and Status */}
        <div className="w-1/2 flex flex-col bg-[#fafafa] relative h-full min-h-0">
          
          {/* Grading Status Overlay / Banner */}
          {gradingStatus && (
            <div className="absolute top-0 left-0 right-0 z-10 px-4 py-3 flex items-center justify-between border-b border-gray-200 bg-white/95 backdrop-blur-sm shadow-sm transition-all duration-300">
              <div className="flex items-center gap-3">
                {gradingStatus === "running" && (
                  <><Loader2 className="w-5 h-5 text-blue-600 animate-spin" /><span className="font-semibold text-blue-600">채점 중... (50%)</span></>
                )}
                {gradingStatus === "wrong" && (
                  <><XCircle className="w-5 h-5 text-red-600" /><span className="font-bold text-red-600 text-lg">틀렸습니다</span></>
                )}
                {gradingStatus === "correct" && (
                  <><CheckCircle2 className="w-5 h-5 text-green-600" /><span className="font-bold text-green-600 text-lg">맞았습니다!!</span></>
                )}
                {gradingStatus === "analyzing" && (
                  <><Loader2 className="w-5 h-5 text-purple-600 animate-spin" /><span className="font-semibold text-purple-600">AI가 틀린 원인을 분석하고 있습니다...</span></>
                )}
                {gradingStatus === "done" && (
                  <><CheckCircle2 className="w-5 h-5 text-purple-600" /><span className="font-bold text-purple-600 text-lg">AI 코드 진단 완료</span><span className="text-sm text-gray-500 ml-2">에디터의 주석을 확인하세요.</span></>
                )}
              </div>
            </div>
          )}

          <div className={`flex-1 ${gradingStatus ? "pt-12" : ""}`}>
            <Editor
              height="100%"
              language={language}
              theme="light"
              value={code}
              onChange={(value) => setCode(value || "")}
              options={{
                minimap: { enabled: false },
                fontSize: 14,
                fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
                padding: { top: 16 },
                scrollBeyondLastLine: false,
                roundedSelection: false,
                cursorBlinking: "smooth",
                lineHeight: 1.6,
              }}
            />
          </div>
        </div>
      </div>

      {/* Elegant Toast Notification */}
      {toast && (
        <div className={`fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300 ${
          toast.type === "error" ? "bg-red-50 text-red-600 border border-red-200" : "bg-green-50 text-green-700 border border-green-200"
        }`}>
          <div className={`w-2 h-2 rounded-full ${toast.type === "error" ? "bg-red-500" : "bg-green-500"}`}></div>
          <span className="font-semibold text-sm tracking-wide">{toast.message}</span>
        </div>
      )}
    </div>
  );
}

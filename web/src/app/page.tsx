"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Info } from "lucide-react";
import { problems } from "@/lib/problems";

// Convert problems object to array
const allProblems = Object.values(problems).map(p => ({
  id: p.id,
  title: p.title,
  difficulty: p.difficulty,
  successRate: p.successRate,
  tags: p.tags,
}));

// Extract unique tags
const allTags = ["전체", ...Array.from(new Set(allProblems.flatMap(p => p.tags)))];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTag, setSelectedTag] = useState("전체");
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  const filteredProblems = useMemo(() => {
    return allProblems.filter(p => {
      const matchesSearch = p.title.includes(searchQuery) || p.id.includes(searchQuery);
      const matchesTag = selectedTag === "전체" || p.tags.includes(selectedTag);
      return matchesSearch && matchesTag;
    });
  }, [searchQuery, selectedTag]);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      {/* Top Navigation Bar */}
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold tracking-tight text-blue-600">CodeBlind</h1>
            <div className="flex gap-6 text-sm font-medium">
              <Link href="/" className="text-blue-600 border-b-2 border-blue-600 py-5">문제</Link>
              <button onClick={() => showToast("MVP 버전에서는 문제 풀이 기능만 제공됩니다.")} className="text-gray-500 hover:text-gray-900 transition-colors py-5">문제집</button>
              <button onClick={() => showToast("MVP 버전에서는 문제 풀이 기능만 제공됩니다.")} className="text-gray-500 hover:text-gray-900 transition-colors py-5">대회</button>
              <button onClick={() => showToast("MVP 버전에서는 문제 풀이 기능만 제공됩니다.")} className="text-gray-500 hover:text-gray-900 transition-colors py-5">랭킹</button>
              <button onClick={() => showToast("MVP 버전에서는 문제 풀이 기능만 제공됩니다.")} className="text-gray-500 hover:text-gray-900 transition-colors py-5">게시판</button>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm font-medium">
            <button onClick={() => showToast("로그인 기능은 준비 중입니다.")} className="text-gray-600 hover:text-blue-600 transition-colors">로그인</button>
            <button onClick={() => showToast("회원가입 기능은 준비 중입니다.")} className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors">회원가입</button>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Search and Tag Filter Section */}
        <div className="bg-white p-5 rounded-lg border border-gray-200 shadow-sm mb-6 flex flex-col gap-5">
          <div className="relative w-full md:w-96">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="문제 번호 또는 제목 검색..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-9 pr-4 py-2 w-full bg-gray-50 border border-gray-200 text-sm rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
            />
          </div>
          
          <div className="flex flex-wrap gap-2">
            {allTags.map(tag => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors border ${
                  selectedTag === tag 
                    ? "bg-blue-100 text-blue-700 border-blue-200" 
                    : "bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100"
                }`}
              >
                {tag}
              </button>
            ))}
          </div>
        </div>

        {/* Problem List Table */}
        <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-gray-50 text-gray-600 border-b border-gray-200">
              <tr>
                <th className="py-3 px-6 font-semibold w-24 text-center">문제</th>
                <th className="py-3 px-6 font-semibold">문제 제목</th>
                <th className="py-3 px-6 font-semibold w-64 hidden sm:table-cell">알고리즘 분류</th>
                <th className="py-3 px-6 font-semibold w-32 text-center">맞은 사람</th>
                <th className="py-3 px-6 font-semibold w-32 text-center">정답률</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProblems.length > 0 ? (
                filteredProblems.map((problem) => (
                  <tr key={problem.id} className="hover:bg-blue-50/50 transition-colors group">
                    <td className="py-4 px-6 text-center font-mono text-gray-500">{problem.id}</td>
                    <td className="py-4 px-6 font-medium">
                      <Link href={`/solve/${problem.id}`} className="text-blue-600 hover:text-blue-800 hover:underline">
                        {problem.title}
                      </Link>
                    </td>
                    <td className="py-4 px-6 hidden sm:table-cell">
                      <div className="flex gap-1 flex-wrap">
                        {problem.tags.map((tag) => (
                          <span key={tag} className="px-2 py-0.5 bg-gray-100 text-gray-600 rounded text-xs border border-gray-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 px-6 text-center text-gray-600 font-mono">
                      {Math.floor(Number(problem.id) * 3.14 % 50000 + 10000).toLocaleString()}
                    </td>
                    <td className="py-4 px-6 text-center text-gray-600 font-mono">{problem.successRate}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500">
                    조건에 맞는 문제가 없습니다.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
          
          {/* Pagination */}
          <div className="p-4 border-t border-gray-200 flex justify-center">
            <nav className="flex items-center gap-1">
              <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed" disabled>이전</button>
              <button className="px-3 py-1 border border-blue-600 bg-blue-600 text-white rounded font-medium">1</button>
              <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed" disabled>2</button>
              <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed" disabled>3</button>
              <button className="px-3 py-1 border border-gray-200 rounded text-gray-400 bg-gray-50 cursor-not-allowed" disabled>다음</button>
            </nav>
          </div>
        </div>
      </main>

      {/* Info Toast Notification */}
      {toast && (
        <div className="fixed bottom-6 right-6 px-6 py-3 rounded-lg shadow-2xl flex items-center gap-3 animate-in fade-in slide-in-from-bottom-5 duration-300 bg-gray-800 text-white border border-gray-700">
          <Info className="w-4 h-4 text-blue-400" />
          <span className="font-medium text-sm tracking-wide">{toast}</span>
        </div>
      )}
    </div>
  );
}

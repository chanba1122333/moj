import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { code, language, status, diagnosticTag } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY가 설정되지 않았습니다." },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const isAccepted = status === "accepted";
    const statusText = isAccepted ? "정답(Accepted)" : `오답(${status})`;

    const prompt = `
당신은 백준 스타일 코딩 플랫폼의 시니어 개발자(AI 코드 리뷰어)입니다.
사용자가 제출한 코드가 채점 결과 **${statusText}** 판정을 받았습니다.

[상황 정보]
- 언어: ${language}
- 채점 결과: ${statusText}
- 진단 태그 (원인 추정): ${isAccepted ? "정답입니다. 더 나은 최적화 방법이 있는지 확인해주세요." : diagnosticTag || "알 수 없음"}

[사용자 제출 코드]
\`\`\`${language}
${code}
\`\`\`

[요구사항]
1. **사용자의 기존 코드는 절대, 단 한 글자도 수정하거나 건드리지 마세요.** 사용자 코드 사이사이에 인라인 주석을 달거나 들여쓰기를 변경하지 마세요.
2. 대신, 사용자 코드의 **가장 맨 아래에 딱 한 번만** 멀티라인 주석(\`/* ... */\`)을 추가하여 피드백을 작성하세요.
3. 피드백 양식:
   - 정답일 경우: 칭찬과 함께 시간/공간 복잡도를 개선할 수 있는 짧은 꿀팁 1~2줄.
   - 오답일 경우: 진단 태그를 기반으로 어디가 틀렸는지, 어떻게 고쳐야 하는지 핵심만 2~3줄로 설명. (전체 정답 코드를 주지 마세요)
4. 응답은 마크다운 코드 블록(\`\`\`go 등)이나 부가 설명 없이 순수하게 최종 텍스트 코드만 반환해야 합니다.

예시 출력:
(사용자의 원래 코드 그대로)
/*
[AI 피드백]
여기에 피드백 작성
*/
`;

    const result = await model.generateContent(prompt);
    const annotatedCode = result.response.text();

    // 마크다운 블록이 붙어있다면 제거
    const cleanedCode = annotatedCode.replace(/^```[a-z]*\n/gm, "").replace(/```$/gm, "").trim();

    return NextResponse.json({ annotatedCode: cleanedCode });
  } catch (error: any) {
    console.error("AI Analysis Error:", error);
    return NextResponse.json(
      { error: "AI 진단 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}

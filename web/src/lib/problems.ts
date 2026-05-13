export interface Problem {
  id: string;
  title: string;
  difficulty: string;
  description: string;
  inputDesc: string;
  outputDesc: string;
  samples: { input: string; output: string }[];
  tags: string[];
  successRate: string;
}

export const problems: Record<string, Problem> = {
  "1000": {
    id: "1000",
    title: "A+B",
    difficulty: "Bronze V",
    description: "두 정수 A와 B를 입력받은 다음, A+B를 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 A와 B가 주어진다. (0 < A, B < 10)",
    outputDesc: "첫째 줄에 A+B를 출력한다.",
    samples: [
      { input: "1 2\n", output: "3\n" }
    ],
    tags: ["입출력과 사칙연산", "구현"],
    successRate: "42.1%"
  },
  "1001": {
    id: "1001",
    title: "A-B",
    difficulty: "Bronze V",
    description: "두 정수 A와 B를 입력받은 다음, A-B를 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 A와 B가 주어진다. (0 < A, B < 10)",
    outputDesc: "첫째 줄에 A-B를 출력한다.",
    samples: [
      { input: "3 2\n", output: "1\n" }
    ],
    tags: ["입출력과 사칙연산", "구현"],
    successRate: "70.2%"
  },
  "1008": {
    id: "1008",
    title: "A/B",
    difficulty: "Bronze V",
    description: "두 정수 A와 B를 입력받은 다음, A/B를 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 A와 B가 주어진다. (0 < A, B < 10)",
    outputDesc: "첫째 줄에 A/B를 출력한다. 실제 정답과 출력값의 절대오차 또는 상대오차가 10^-9 이하이면 정답이다.",
    samples: [
      { input: "1 3\n", output: "0.33333333333333333333333333333333\n" }
    ],
    tags: ["입출력과 사칙연산"],
    successRate: "33.3%"
  },
  "1330": {
    id: "1330",
    title: "두 수 비교하기",
    difficulty: "Bronze V",
    description: "두 정수 A와 B가 주어졌을 때, A와 B를 비교하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 A와 B가 주어진다. A와 B는 공백 한 칸으로 구분되어져 있다.",
    outputDesc: "A가 B보다 큰 경우에는 '>', A가 B보다 작은 경우에는 '<', A와 B가 같은 경우에는 '=='를 출력한다.",
    samples: [
      { input: "1 2\n", output: "<\n" },
      { input: "10 2\n", output: ">\n" },
      { input: "5 5\n", output: "==\n" }
    ],
    tags: ["조건문", "구현"],
    successRate: "48.5%"
  },
  "9498": {
    id: "9498",
    title: "시험 성적",
    difficulty: "Bronze V",
    description: "시험 점수를 입력받아 90 ~ 100점은 A, 80 ~ 89점은 B, 70 ~ 79점은 C, 60 ~ 69점은 D, 나머지 점수는 F를 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 시험 점수가 주어진다. 시험 점수는 0보다 크거나 같고, 100보다 작거나 같은 정수이다.",
    outputDesc: "시험 성적을 출력한다.",
    samples: [
      { input: "100\n", output: "A\n" }
    ],
    tags: ["조건문", "구현"],
    successRate: "54.8%"
  },
  "2739": {
    id: "2739",
    title: "구구단",
    difficulty: "Bronze V",
    description: "N을 입력받은 뒤, 구구단 N단을 출력하는 프로그램을 작성하시오. 출력 형식에 맞춰서 출력하면 된다.",
    inputDesc: "첫째 줄에 N이 주어진다. N은 1보다 크거나 같고, 9보다 작거나 같다.",
    outputDesc: "출력형식과 같게 N*1부터 N*9까지 출력한다.",
    samples: [
      { input: "2\n", output: "2 * 1 = 2\n2 * 2 = 4\n2 * 3 = 6\n2 * 4 = 8\n2 * 5 = 10\n2 * 6 = 12\n2 * 7 = 14\n2 * 8 = 16\n2 * 9 = 18\n" }
    ],
    tags: ["반복문", "구현"],
    successRate: "51.1%"
  },
  "2438": {
    id: "2438",
    title: "별 찍기 - 1",
    difficulty: "Bronze V",
    description: "첫째 줄에는 별 1개, 둘째 줄에는 별 2개, N번째 줄에는 별 N개를 찍는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 N(1 ≤ N ≤ 100)이 주어진다.",
    outputDesc: "첫째 줄부터 N번째 줄까지 차례대로 별을 출력한다.",
    samples: [
      { input: "5\n", output: "*\n**\n***\n****\n*****\n" }
    ],
    tags: ["반복문", "구현"],
    successRate: "62.3%"
  },
  "2753": {
    id: "2753",
    title: "윤년",
    difficulty: "Bronze V",
    description: "연도가 주어졌을 때, 윤년이면 1, 아니면 0을 출력하는 프로그램을 작성하시오.\n윤년은 연도가 4의 배수이면서, 100의 배수가 아닐 때 또는 400의 배수일 때이다.",
    inputDesc: "첫째 줄에 연도가 주어진다. 연도는 1보다 크거나 같고, 4000보다 작거나 같은 자연수이다.",
    outputDesc: "첫째 줄에 윤년이면 1, 아니면 0을 출력한다.",
    samples: [
      { input: "2000\n", output: "1\n" },
      { input: "1999\n", output: "0\n" }
    ],
    tags: ["조건문", "구현"],
    successRate: "52.4%"
  },
  "10950": {
    id: "10950",
    title: "A+B - 3",
    difficulty: "Bronze V",
    description: "두 정수 A와 B를 입력받은 다음, A+B를 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 테스트 케이스의 개수 T가 주어진다.\n각 테스트 케이스는 한 줄로 이루어져 있으며, 각 줄에 A와 B가 주어진다. (0 < A, B < 10)",
    outputDesc: "각 테스트 케이스마다 A+B를 출력한다.",
    samples: [
      { input: "5\n1 1\n2 3\n3 4\n9 8\n5 2\n", output: "2\n5\n7\n17\n7\n" }
    ],
    tags: ["반복문", "입출력과 사칙연산"],
    successRate: "58.0%"
  },
  "10818": {
    id: "10818",
    title: "최소, 최대",
    difficulty: "Bronze III",
    description: "N개의 정수가 주어진다. 이때, 최솟값과 최댓값을 구하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 정수의 개수 N (1 ≤ N ≤ 1,000,000)이 주어진다. 둘째 줄에는 N개의 정수를 공백으로 구분해서 주어진다.",
    outputDesc: "첫째 줄에 주어진 정수 N개의 최솟값과 최댓값을 공백으로 구분해 출력한다.",
    samples: [
      { input: "5\n20 10 35 30 7\n", output: "7 35\n" }
    ],
    tags: ["1차원 배열", "구현"],
    successRate: "43.7%"
  },
  "2562": {
    id: "2562",
    title: "최댓값",
    difficulty: "Bronze III",
    description: "9개의 서로 다른 자연수가 주어질 때, 이들 중 최댓값을 찾고 그 최댓값이 몇 번째 수인지를 구하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄부터 아홉 번째 줄까지 한 줄에 하나의 자연수가 주어진다. 주어지는 자연수는 100 보다 작다.",
    outputDesc: "첫째 줄에 최댓값을 출력하고, 둘째 줄에 최댓값이 몇 번째 수인지를 출력한다.",
    samples: [
      { input: "3\n29\n38\n12\n57\n74\n40\n85\n61\n", output: "85\n8\n" }
    ],
    tags: ["1차원 배열", "구현"],
    successRate: "45.6%"
  },
  "2675": {
    id: "2675",
    title: "문자열 반복",
    difficulty: "Bronze II",
    description: "문자열 S를 입력받은 후에, 각 문자를 R번 반복해 새 문자열 P를 만든 후 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 테스트 케이스의 개수 T(1 ≤ T ≤ 1,000)가 주어진다. 각 테스트 케이스는 반복 횟수 R(1 ≤ R ≤ 8), 문자열 S가 공백으로 구분되어 주어진다.",
    outputDesc: "각 테스트 케이스에 대해 P를 출력한다.",
    samples: [
      { input: "2\n3 ABC\n5 /HTP\n", output: "AAABBBCCC\n/////HHHHHTTTTTPPPPP\n" }
    ],
    tags: ["문자열", "구현"],
    successRate: "50.1%"
  },
  "1152": {
    id: "1152",
    title: "단어의 개수",
    difficulty: "Bronze II",
    description: "영어 대소문자와 공백으로 이루어진 문자열이 주어진다. 이 문자열에는 몇 개의 단어가 있을까? 이를 구하는 프로그램을 작성하시오.",
    inputDesc: "첫 줄에 영어 대소문자와 공백으로 이루어진 문자열이 주어진다.",
    outputDesc: "첫째 줄에 단어의 개수를 출력한다.",
    samples: [
      { input: "The Curious Case of Benjamin Button\n", output: "6\n" }
    ],
    tags: ["문자열"],
    successRate: "32.0%"
  },
  "11654": {
    id: "11654",
    title: "아스키 코드",
    difficulty: "Bronze V",
    description: "알파벳 소문자, 대문자, 숫자 0-9중 하나가 주어졌을 때, 주어진 글자의 아스키 코드값을 출력하는 프로그램을 작성하시오.",
    inputDesc: "알파벳 소문자, 대문자, 숫자 0-9 중 하나가 첫째 줄에 주어진다.",
    outputDesc: "입력으로 주어진 글자의 아스키 코드 값을 출력한다.",
    samples: [
      { input: "A\n", output: "65\n" },
      { input: "C\n", output: "67\n" },
      { input: "0\n", output: "48\n" }
    ],
    tags: ["문자열", "구현"],
    successRate: "74.8%"
  },
  "2741": {
    id: "2741",
    title: "N 찍기",
    difficulty: "Bronze V",
    description: "자연수 N이 주어졌을 때, 1부터 N까지 한 줄에 하나씩 출력하는 프로그램을 작성하시오.",
    inputDesc: "첫째 줄에 100,000보다 작거나 같은 자연수 N이 주어진다.",
    outputDesc: "첫째 줄부터 N번째 줄 까지 차례대로 출력한다.",
    samples: [
      { input: "5\n", output: "1\n2\n3\n4\n5\n" }
    ],
    tags: ["반복문", "구현"],
    successRate: "53.2%"
  }
};

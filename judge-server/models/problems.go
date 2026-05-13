package models

type TestCase struct {
	Input         string
	Expected      string
	DiagnosticTag string
}

type Problem struct {
	ID        string
	TestCases []TestCase
}

var ProblemsDB = map[string]Problem{
	"1000": {
		ID: "1000",
		TestCases: []TestCase{
			{Input: "1 2\n", Expected: "3\n", DiagnosticTag: "기본적인 덧셈 로직에 문제가 있거나, 입력값(A, B)을 올바르게 읽어오지 못했습니다."},
			{Input: "5 7\n", Expected: "12\n", DiagnosticTag: "기본적인 덧셈 로직에 문제가 있거나, 입력값(A, B)을 올바르게 읽어오지 못했습니다."},
		},
	},
	"1001": {
		ID: "1001",
		TestCases: []TestCase{
			{Input: "3 2\n", Expected: "1\n", DiagnosticTag: "뺄셈 로직에 문제가 있거나, 입력을 올바르게 읽지 못했습니다."},
			{Input: "5 7\n", Expected: "-2\n", DiagnosticTag: "음수 결과 처리에 실패했거나 순서가 잘못되었습니다."},
		},
	},
	"1008": {
		ID: "1008",
		TestCases: []TestCase{
			{Input: "1 3\n", Expected: "0.3333333333333333333\n", DiagnosticTag: "정수 나눗셈 대신 실수 나눗셈(Float)을 사용해야 합니다."},
			{Input: "4 5\n", Expected: "0.8\n", DiagnosticTag: "정수 나눗셈 대신 실수 나눗셈(Float)을 사용해야 합니다."},
		},
	},
	"1330": {
		ID: "1330",
		TestCases: []TestCase{
			{Input: "1 2\n", Expected: "<\n", DiagnosticTag: "조건문 분기(if-else) 처리가 잘못되었거나 기호가 틀렸습니다."},
			{Input: "10 2\n", Expected: ">\n", DiagnosticTag: "조건문 분기(if-else) 처리가 잘못되었거나 기호가 틀렸습니다."},
			{Input: "5 5\n", Expected: "==\n", DiagnosticTag: "두 수가 같을 때의 조건문(==) 처리가 누락되었을 수 있습니다."},
		},
	},
	"9498": {
		ID: "9498",
		TestCases: []TestCase{
			{Input: "100\n", Expected: "A\n", DiagnosticTag: "구간별 점수 조건문 분기가 잘못되었습니다."},
			{Input: "89\n", Expected: "B\n", DiagnosticTag: "구간별 점수 조건문 분기가 잘못되었습니다."},
			{Input: "75\n", Expected: "C\n", DiagnosticTag: "구간별 점수 조건문 분기가 잘못되었습니다."},
			{Input: "50\n", Expected: "F\n", DiagnosticTag: "나머지 점수(F)에 대한 예외 처리가 누락되었거나 범위가 틀렸습니다."},
		},
	},
	"2739": {
		ID: "2739",
		TestCases: []TestCase{
			{Input: "2\n", Expected: "2 * 1 = 2\n2 * 2 = 4\n2 * 3 = 6\n2 * 4 = 8\n2 * 5 = 10\n2 * 6 = 12\n2 * 7 = 14\n2 * 8 = 16\n2 * 9 = 18\n", DiagnosticTag: "반복문(For) 구조가 잘못되었거나 출력 형식이 예제와 다릅니다."},
		},
	},
	"2438": {
		ID: "2438",
		TestCases: []TestCase{
			{Input: "5\n", Expected: "*\n**\n***\n****\n*****\n", DiagnosticTag: "중첩 반복문 또는 문자열 곱셈 로직에 문제가 있습니다."},
			{Input: "2\n", Expected: "*\n**\n", DiagnosticTag: "반복 횟수가 잘못 설정되었을 수 있습니다."},
		},
	},
	"2753": {
		ID: "2753",
		TestCases: []TestCase{
			{Input: "2000\n", Expected: "1\n", DiagnosticTag: "윤년 판별 조건식(4의 배수 && 100의 배수 아님 || 400의 배수)이 올바르지 않습니다."},
			{Input: "1999\n", Expected: "0\n", DiagnosticTag: "평년 판별에 실패했습니다. 조건문 분기를 확인하세요."},
			{Input: "1900\n", Expected: "0\n", DiagnosticTag: "100의 배수이지만 400의 배수가 아닌 평년 예외 처리에 실패했습니다."},
		},
	},
	"10950": {
		ID: "10950",
		TestCases: []TestCase{
			{Input: "5\n1 1\n2 3\n3 4\n9 8\n5 2\n", Expected: "2\n5\n7\n17\n7\n", DiagnosticTag: "테스트 케이스의 수만큼 반복하는 로직이 누락되었거나 틀렸습니다."},
		},
	},
	"10818": {
		ID: "10818",
		TestCases: []TestCase{
			{Input: "5\n20 10 35 30 7\n", Expected: "7 35\n", DiagnosticTag: "최솟값 또는 최댓값 갱신 로직이 올바르지 않거나 배열의 요소를 제대로 순회하지 못했습니다."},
		},
	},
	"2562": {
		ID: "2562",
		TestCases: []TestCase{
			{Input: "3\n29\n38\n12\n57\n74\n40\n85\n61\n", Expected: "85\n8\n", DiagnosticTag: "최댓값은 찾았으나 인덱스(몇 번째 수인지)를 저장하고 출력하는 로직에 문제가 있습니다."},
		},
	},
	"2675": {
		ID: "2675",
		TestCases: []TestCase{
			{Input: "2\n3 ABC\n5 /HTP\n", Expected: "AAABBBCCC\n/////HHHHHTTTTTPPPPP\n", DiagnosticTag: "문자열 내의 각 문자를 반복해서 출력하는 이중 루프 로직에 문제가 있습니다."},
		},
	},
	"1152": {
		ID: "1152",
		TestCases: []TestCase{
			{Input: "The Curious Case of Benjamin Button\n", Expected: "6\n", DiagnosticTag: "공백을 기준으로 단어를 분리(split)하는 로직에 문제가 있거나, 앞뒤 공백(trim) 처리가 누락되었습니다."},
			{Input: " \n", Expected: "0\n", DiagnosticTag: "공백만 입력된 엣지 케이스 처리에 실패했습니다."},
		},
	},
	"11654": {
		ID: "11654",
		TestCases: []TestCase{
			{Input: "A\n", Expected: "65\n", DiagnosticTag: "문자를 아스키 코드 정수형으로 형변환하는 로직을 확인하세요."},
			{Input: "0\n", Expected: "48\n", DiagnosticTag: "숫자 문자를 아스키 코드로 변환하는 데 실패했습니다."},
		},
	},
	"2741": {
		ID: "2741",
		TestCases: []TestCase{
			{Input: "5\n", Expected: "1\n2\n3\n4\n5\n", DiagnosticTag: "반복문을 사용하여 1부터 N까지 순차적으로 출력하는 구조에 문제가 있습니다."},
		},
	},
}

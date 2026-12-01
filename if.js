// 조건문 : 특정 조건에 따라서 프로그램이 다르게 동작하는 것
// 조건식 : boolean 타입만 가능
const score = 95;
if (score >= 60) {
  // 60점 이상인 경우 
  console.log ("✅합격");
  // 90점 이상인 경우
  if (score >=90) {
    console.log ("💯수석");
  };
} else {
  // 60점 미만인 경우 
  console.log ("❌불합격");
}

// 삼항 연산자 변환
score >= 60 ? console.log ("✅합격") : console.log ("❌불합격")
console.log (score >= 60 ? "합격" : "불합격");

const hp = 72;
// 티어 : 아이언 -> 골드 -> 다이아몬드 -> 챌린저
let tier;

if (hp >= 90) {
  tier = "챌린저"
} else if (hp >=80) {
  tier = "다이아몬드";
} else if (hp >=70) {
  tier = "골드";
} else {
  tier = "아이언";
}
console.log ("티어:", tier);

// 미션 : 킬수 (kills)를 받아서 10킬 이상이면 캐리했다, 아니면 다음판 화이팅이라는 문자열을 반환
const rateGames = (kills) => {
  console.log (kills >= 10 ? "😊캐리했다" : "😫다음판 화이팅");
}
rateGames (15);
rateGames (7);

// 비교 연산자
console.log(10 == "10");   // 값만 비교
console.log(10 === "10");  // 데이터 type 까지 비교

console.log(10 !== "10");  // true
console.log(10 != "10");  // false

/**
 * 자바스크립트에서 false로 간주되는 것들
 * ""
 * null
 * undefined
 * 0
 */

const userInput = "";
if (!userInput) {
  // 사용자 입력값이 없는 경우
  console.log ("값이 비어있습니다. 입력해주세요!")
}

console.log ("조건문 끝!");



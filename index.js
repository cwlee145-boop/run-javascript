// 콘솔 탭에 출력
console.log("후츠릿 짱");

// 변수 : 값을 저장하는 이름을 가진 공간
// const : 바뀔 수 없는 값 let : 바뀔 수 있는 값
let username = "후츠릿";
console.log("username", username);

username = "후츠릿22"; //재할당
console.log("🚀 ~ username:", username)

// const vs let
// 자바스크립트에서는 camelCase
const myPhone = "카멜 케이스"

// 데이터 타입
// 1. 숫자
const num = 10;
// 2. 문자열
const str = 'Hello world';
console.log("🚀 ~ str:", str)

// 3.  boolean (true, false) 
const isDarkMode = true;
console.log("🚀 ~ isDarkMode:", isDarkMode);

const text = "true";
console.log("🚀 ~ text:", text);

// null vs undefined
// null : 개발자가 의도를 가지고 값을 비워 놓은 상태
// undefined : 의도하지 않았지만 값이 비워져 있는 상태
const empty = null;
console.log("🚀 ~ empty:", empty);

let userage; // 변수 선언만
console.log("🚀 ~ userage:", userage);

// 데이터 타입 확인 방법
console.log("num type", typeof num);

// 미션 : str, isDarkMode, empty 변수의 타입을 콘솔에 출력하기
console.log("str type", typeof str);
console.log("isDarkMode type", typeof isDarkMode);
console.log("empty type", typeof empty);

/**
 * 함수: 특정기능을 수행하도록 만든 조각
 */
// 함수 정의, 선언
function greeting () {
  console.log ('사용자님, 반갑습니다'); //실행할 로직을 기재
};

//화살표 함수로 변환
//const greeting = () => {}
const greeting2 = () => {
  console.log ('사용자님, 반갑습니다'); //실행할 로직
}

// 함수 실행, 호출
greeting();
greeting2();

// 미션 : calculator함수 만들기 (1201+1127 값이 콘솔에 출력되는 함수)
const a=1201;
const b=1127;
const cal = () => {
  console.log (a+b);
}
cal();

// parameter (매개변수) : 함수를 정의하는 부분에서 받는 변수
const userGreeting = (username, mbti) => {
  console.log (`${username}님, 반갑습니다`);
  console.log (`MBTI는 ${mbti}이시군요`);
}
// argument (인자) : 함수를 호출하는 부분에서 보내는 값
userGreeting("이창우", "ISTJ");

// add 함수에서 숫자 2개를 parameter로 받아서 콘솔에 출력
/*const add = (c,d) => {
  console.log (`숫자는 ${c}, ${d} 입니다`);
  console.log (`더하면 ${c+d} 입니다`);
}
add(10,5);
*/

const add = (num1, num2) => {
  return num1+num2;
}
const double = (num) => {
  return num*2;
}

const result = add(22,33);
console.log ("결과:", result);

double(result);
console.log("🚀 ~ double(result):", double(result));

//미션 : 더치페이 계산기
const splitBill = (total, people) => {
  return total/people;
};
// const splitBill = (total, people) => total/people; 축약 버전

console.log(`1인당 ${splitBill(36000,4)}원씩 지출하세요`);
console.log(`1인당 ${splitBill(52000,5)}원씩 지출하세요`);

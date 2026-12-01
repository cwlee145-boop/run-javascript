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
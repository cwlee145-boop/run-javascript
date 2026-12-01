//배열 : 순서를 가진 데이터들의 집합
const daysOfweek = ["월요일", "화요일", "수요일", "목요일", "금요일", "토요일", "일요일"];
console.log("🚀 ~ daysOfweek:", daysOfweek);

const today = daysOfweek[2];
console.log("🚀 ~ today:", today)

// 미션 : pickle 뽑아와서 콘솔에 찍기
const agentlist = ["claude", "chat gpt", "gemini", "canva ai", "antigravity", "openclaw", "pickle"]
console.log("favoriate agent:", agentlist[6]);
console.log("favoriate agent:", agentlist[agentlist.length - 1]);

// 객체 : key-value로 이루어진 속성들의 묶음

const player = {
  name: "lee", 
  level: 3,
  tier: "챌린저"
}

// 플레이어의 티어값 가져오기
const playerTier = player["tier"];
console.log("🚀 ~ playerTier:", playerTier);
const playerTier2 = player.tier;
console.log("🚀 ~ playerTier2:", playerTier2);

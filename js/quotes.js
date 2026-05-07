const quotes = [
  { quote: "배우고 때때로 익히면 또한 기쁘지 아니한가.", author: "퇴계 이황" },
  { quote: "한 번 뜻을 세운 사람은 죽어도 그 뜻을 굽히지 않는다.", author: "매천 황현" },
  { quote: "나라를 걱정하는 마음은 벼슬이 있고 없음에 달려 있지 않다.", author: "율곡 이이" },
  { quote: "백성은 나라의 근본이며, 근본이 튼튼해야 나라가 편안하다.", author: "세종대왕" },
  { quote: "오늘 걷지 않으면 내일은 뛰어야 한다.", author: "이순신" },
  { quote: "신에게는 아직 열두 척의 배가 남아 있사옵니다.", author: "이순신" },
  { quote: "뜻이 있는 곳에 길이 있다.", author: "도산 안창호" },
  { quote: "큰일을 이루려면 힘뿐 아니라 끈기도 필요하다.", author: "정약용" },
  { quote: "실패를 두려워하지 말고 도전하라.", author: "김구" },
  { quote: "문화의 힘은 우리 자신을 행복하게 하고 남에게도 행복을 준다.", author: "김구" },
];

const quote = document.querySelector("#quote span:first-child");
const author = document.querySelector("#quote span:last-child");

const todaysQuote = quotes[Math.floor(Math.random() * quotes.length)];

quote.innerText = `"${todaysQuote.quote}"`;
author.innerText = `- ${todaysQuote.author}`;
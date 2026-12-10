/** 질문. work = 실제 알바 상황, self = 성격 테스트. 보기 점수는 0~3, 높을수록 장인. */

export type Choice = { text: string; score: number };
export type Question = { kind: "work" | "self"; text: string; choices: Choice[] };

export const QUESTIONS: Question[] = [
  {
    kind: "work",
    text: "점심 12시 5분, 주문이 10개 밀렸다. 나는?",
    choices: [
      { text: "일단 심호흡… 하다가 한 개 더 밀림", score: 0 },
      { text: "들어온 순서대로 하나씩 차근차근", score: 1 },
      { text: "같은 메뉴끼리 묶어서 한 번에 굽는다", score: 3 },
      { text: "옆 사람한테 「계란 좀!」 외치고 둘이 나눠 친다", score: 2 },
    ],
  },
  {
    kind: "self",
    text: "알람이 울렸다. 출근 40분 전이다.",
    choices: [
      { text: "5분만… 5분만… (3번 반복)", score: 0 },
      { text: "벌떡 일어나 씻는다", score: 2 },
      { text: "알람보다 먼저 깨 있었다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "손님이 「아무거나 맛있는 걸로 주세요」 한다.",
    choices: [
      { text: "「저… 아무거나는 메뉴에 없는데요」", score: 0 },
      { text: "제일 잘 나가는 메뉴를 추천한다", score: 2 },
      { text: "「단 거 좋아하세요, 짠 거 좋아하세요?」 한 마디로 골라 준다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "계란을 깼는데 노른자가 터졌다. 손님은 지켜보는 중.",
    choices: [
      { text: "못 본 척 그대로 올린다", score: 0 },
      { text: "「잠시만요!」 하고 새로 깬다", score: 2 },
      { text: "터진 건 스크램블용으로 빼고, 이미 새 계란이 철판 위에 있다", score: 3 },
    ],
  },
  {
    kind: "self",
    text: "친구랑 약속 장소를 정할 때 나는?",
    choices: [
      { text: "「아무 데나~」 하고 따라간다", score: 0 },
      { text: "후보 두세 곳을 던진다", score: 1 },
      { text: "가는 길·웨이팅·주차까지 보고 한 곳을 딱 정한다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "배달 주문 5개와 매장 손님 3명이 동시에 들어왔다.",
    choices: [
      { text: "머리가 하얘져서 포스기만 쳐다본다", score: 0 },
      { text: "매장 손님 먼저, 배달은 그다음", score: 1 },
      { text: "배달 기사 도착 시간 보고 순서를 다시 짠다", score: 3 },
      { text: "「배달 먼저 굽고 매장은 바로 드릴게요!」 손님한테 말부터 한다", score: 2 },
    ],
  },
  {
    kind: "work",
    text: "단골 손님이 들어온다.",
    choices: [
      { text: "「주문 도와드릴게요~」 (처음 보는 척)", score: 0 },
      { text: "「오셨어요!」 하고 반갑게 인사", score: 1 },
      { text: "인사하면서 손은 이미 그분 메뉴를 굽고 있다", score: 3 },
    ],
  },
  {
    kind: "self",
    text: "단톡방에 안 읽은 메시지가 300개 쌓였다.",
    choices: [
      { text: "모두 읽음 처리, 아무 일도 없었다", score: 0 },
      { text: "맨 위부터 하나하나 다 읽는다", score: 1 },
      { text: "훑어보고 나한테 온 질문만 골라 답한다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "소스 통이 비었다. 지금 손님 4명 줄 서 있다.",
    choices: [
      { text: "줄이 끝날 때까지 소스 없이 버틴다", score: 0 },
      { text: "「잠깐만요」 하고 창고로 뛰어간다", score: 1 },
      { text: "어제 마감 때 예비 통을 옆에 채워 뒀다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "새로 온 알바생이 계속 실수한다.",
    choices: [
      { text: "그냥 내가 다 한다", score: 1 },
      { text: "한숨을 쉰다 (들리게)", score: 0 },
      { text: "제일 쉬운 일 하나만 맡기고 그것부터 확실히 알려 준다", score: 3 },
    ],
  },
  {
    kind: "self",
    text: "냉장고에 재료가 애매하게 남았다. 저녁은?",
    choices: [
      { text: "배달 앱을 연다", score: 0 },
      { text: "레시피를 검색해서 장을 더 본다", score: 1 },
      { text: "있는 걸로 뚝딱 한 그릇 만든다", score: 3 },
    ],
  },
  {
    kind: "work",
    text: "마감 10분 전, 손님이 토스트 6개를 포장해 달란다.",
    choices: [
      { text: "「마감이라서요…」 하고 눈치를 본다", score: 0 },
      { text: "「네!」 하고 구운 뒤 마감을 미룬다", score: 1 },
      { text: "굽는 동안 옆 철판은 벌써 닦고 있다", score: 3 },
    ],
  },
];

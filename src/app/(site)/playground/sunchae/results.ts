/** 결과 칸. 숫자가 클수록 알바 장인. 2순채는 「원조」 — 끝판왕이 아니라 전설이 시작되는 칸. */

export type ResultKey = "0" | "0-5" | "1" | "2" | "3" | "5" | "7" | "10" | "30" | "99";

/** 캐릭터 표정. */
export type Mood = "lost" | "meh" | "ok" | "proud" | "fire" | "god";

export type Result = {
  key: ResultKey;
  /** 화면에 찍는 숫자 */
  label: string;
  title: string;
  lines: string[];
  /** 잘 맞는 알바 짝꿍 */
  buddy: ResultKey;
  mood: Mood;
  origin?: true;
};

export const RESULTS: Result[] = [
  {
    key: "0",
    label: "0",
    title: "손님인 줄 알았어요",
    lines: ["앞치마를 둘렀는데 다들 주문하려고 줄을 서요.", "포스기 앞에 서면 포스기가 나를 계산해요.", "괜찮아요. 오늘은 출근한 게 업적이에요."],
    buddy: "99",
    mood: "lost",
  },
  {
    key: "0-5",
    label: "0.5",
    title: "반쪽짜리 식빵",
    lines: ["빵은 굽는데 한쪽 면만 구워요.", "「잠시만요」를 하루 마흔 번 말해요.", "근데 웃는 얼굴 하나는 손님들이 기억해요."],
    buddy: "30",
    mood: "meh",
  },
  {
    key: "1",
    label: "1",
    title: "첫 주 막내",
    lines: ["메뉴판은 다 외웠어요. 순서만 가끔 섞여요.", "계란을 깨면 세 번 중 한 번은 껍질이 들어가요.", "사장님이 「오 많이 늘었네?」 할 날이 머지않았어요."],
    buddy: "10",
    mood: "meh",
  },
  {
    key: "2",
    label: "2",
    title: "원조. 여기서부터 전설 시작",
    lines: ["주문이 밀려도 표정이 안 밀려요.", "손님 얼굴만 보고도 「늘 드시던 걸로요?」가 나와요.", "영상 속 그분과 같은 칸에 섰어요. 영광인 줄 아세요."],
    buddy: "7",
    mood: "proud",
    origin: true,
  },
  {
    key: "3",
    label: "3",
    title: "철판 위의 지휘자",
    lines: ["토스트 세 개를 동시에 뒤집어도 하나도 안 찢어요.", "옆 알바생 주문까지 슬쩍 챙겨요.", "퇴근할 때 철판이 아쉬워해요."],
    buddy: "1",
    mood: "ok",
  },
  {
    key: "5",
    label: "5",
    title: "점심 러시 진압반",
    lines: ["12시 10분, 줄이 문밖까지 서도 심박수가 그대로예요.", "주문 받으면서 계란 깨면서 영수증 뜯어요.", "손님들이 「여기 왜 이렇게 빨라?」 하고 놀라요."],
    buddy: "0-5",
    mood: "ok",
  },
  {
    key: "7",
    label: "7",
    title: "손이 세 개인 줄",
    lines: ["주문 10개가 밀려도 계란 하나 안 터뜨려요.", "왼손은 소스, 오른손은 뒤집개, 세 번째 손은 아무도 못 봤어요.", "사장님이 몰래 월급 올려 줄까 고민 중이에요."],
    buddy: "2",
    mood: "fire",
  },
  {
    key: "10",
    label: "10",
    title: "토스트계의 매니저님",
    lines: ["신입이 오면 일주일 만에 3순채로 키워요.", "재료가 언제 떨어질지 냉장고보다 먼저 알아요.", "사장님이 휴가 가도 가게가 더 잘 돌아가요."],
    buddy: "0",
    mood: "fire",
  },
  {
    key: "30",
    label: "30",
    title: "철판과 하나가 된 자",
    lines: ["눈 감고도 굽기 정도를 소리로 알아요.", "손님이 문 열기 전에 주문이 뭔지 알아요.", "이쯤 되면 알바가 아니라 무형문화재예요."],
    buddy: "5",
    mood: "god",
  },
  {
    key: "99",
    label: "99",
    title: "토스트가 알아서 구워짐",
    lines: ["가게에 들어서면 빵들이 스스로 철판에 누워요.", "주문은 손님 마음속에서 이미 접수됐어요.", "당신은 알바가 아니라 이 가게의 기운이에요."],
    buddy: "3",
    mood: "god",
  },
];

export function findResult(key: string | null | undefined): Result | null {
  return RESULTS.find((r) => r.key === key) ?? null;
}

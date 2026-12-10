import { RESULTS, type Result } from "./results";

/** 친구 결과와 내 결과를 나란히 놓고 붙이는 한 줄. 칸 순서 차이로만 고른다. */
export function pairLine(friend: Result, me: Result): string {
  const diff = RESULTS.indexOf(me) - RESULTS.indexOf(friend);
  if (diff === 0) return "둘이 쌍둥이 알바. 같은 철판에 세우면 토스트가 대칭으로 나와요.";
  if (diff <= -5) return "친구가 혼자 가게를 돌리고, 넌 문 앞에서 「어서 오세요」 담당.";
  if (diff >= 5) return "네가 가게를 돌리고, 친구는 시식 담당으로 모시면 돼요.";
  if (diff < 0) return "친구가 토스트 굽고 넌 계란 깨면 딱이에요.";
  return "네가 토스트 굽고 친구는 계란 깨면 딱이에요.";
}

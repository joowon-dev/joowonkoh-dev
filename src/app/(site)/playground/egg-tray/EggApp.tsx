"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { shareOrCopy } from "../sunchae/share";
import { TRAY, eggLine } from "./egg";
import { type Target, ageOf, ageQuery, parseAge, readTarget, urlOf } from "./link";
import Tray from "./Tray";

export default function EggApp() {
  const params = useSearchParams();
  const target = readTarget(params);
  return target ? <Result key={params.toString()} t={target} /> : <MakeForm />;
}

/* ───────── 만들기 ───────── */

/** 내 나이든 친구 나이든 숫자 하나. 「보내기」를 누르면 그 자리에서 공유 시트가 뜬다. */
export function MakeForm() {
  const router = useRouter();
  const [age, setAge] = useState("");
  const [err, setErr] = useState("");
  const [copied, setCopied] = useState(false);

  const query = () => {
    const n = parseAge(age);
    if (n === null) {
      setErr("1~120 사이 숫자로 넣어 주세요");
      return null;
    }
    return ageQuery(n);
  };

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    const q = query();
    if (!q) return;
    const url = urlOf(q);
    const how = await shareOrCopy(
      { title: "계란 한판 진행률", text: "🥚 너 계란 한판 몇 % 찼는지 봐", url },
      { share: navigator.share ? (d) => navigator.share(d) : undefined, writeText: (s) => navigator.clipboard.writeText(s) },
    );
    if (how === "copied") setCopied(true);
    else if (how === "manual") window.prompt("이 링크를 복사해 주세요", url);
  };

  return (
    <form onSubmit={send} className="eg-form eg-in">
      <p className="eg-kicker">30살 = 계란 30알 = 한판</p>
      <h1 className="eg-title">
        계란 한판
        <br />몇 % 찼어?
      </h1>
      <div className="eg-fields">
        <label className="eg-agebox">
          <input
            className="eg-age"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={3}
            placeholder="30"
            aria-label="친구 나이"
            value={age}
            onChange={(e) => {
              setAge(e.target.value.replace(/\D/g, ""));
              setErr("");
              setCopied(false);
            }}
          />
          <span>살</span>
        </label>
      </div>
      {err && <p className="eg-err">{err}</p>}
      <button type="submit" className="eg-cta">
        {copied ? "링크 복사됨! 붙여 넣어 보내세요" : "친구한테 보내기"}
      </button>
      <button
        type="button"
        className="eg-link eg-peek"
        onClick={() => {
          const q = query();
          if (q) router.push(`?${q}`);
        }}
      >
        먼저 보기
      </button>
      <div className="eg-demo" aria-hidden>
        <Tray age={29.62} picked={null} onPick={() => {}} />
      </div>
    </form>
  );
}

/* ───────── 결과 ───────── */

/** 40ms 마다 가는 시계. 서버(와 hydration 첫 그림)에선 0 — 소수점 아래가 어긋나지 않게. */
let clock = 0;
const subscribeClock = (cb: () => void) => {
  const t = window.setInterval(() => {
    clock = Date.now();
    cb();
  }, 41);
  return () => window.clearInterval(t);
};
const readClock = () => clock || (clock = Date.now());
const useNow = () => useSyncExternalStore(subscribeClock, readClock, () => 0);

function Result({ t }: { t: Target }) {
  const now = useNow();
  if (!now) return <div className="min-h-[70dvh]" />;
  return <Counted t={t} now={now} />;
}

/** 퍼센트 밑 한 줄 — 짧게 긁는다. */
function jab(age: number): string {
  if (age >= TRAY * 2) return "두 판째도 자리 없음";
  if (age >= TRAY) return "자리 없어서 밖에 나와 있음";
  const left = TRAY - age;
  if (left <= 1) return "한 알 남았다";
  if (left <= 3) return `${Math.ceil(left)}알 남았다`;
  if (age >= 15) return "반판은 넘었다";
  return "아직 메추리알";
}

function Counted({ t, now }: { t: Target; now: number }) {
  const router = useRouter();
  const [picked, setPicked] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const age = ageOf(t, now);
  const pct = (age / TRAY) * 100;
  const [whole, dec] = pct.toFixed(7).split(".");
  const over = pct >= 100;

  const share = async () => {
    const url = urlOf(t.query);
    const text = `🥚 ${t.name ? `${t.name} ` : ""}계란 한판 ${pct.toFixed(4)}% 완성`;
    const how = await shareOrCopy(
      { title: "계란 한판 진행률", text, url },
      { share: navigator.share ? (d) => navigator.share(d) : undefined, writeText: (s) => navigator.clipboard.writeText(s) },
    );
    if (how === "copied") setCopied(true);
    else if (how === "manual") window.prompt("이 링크를 복사해 주세요", url);
  };

  return (
    <div className="eg-result">
      <p className="eg-who eg-in">
        {t.from && <span className="eg-from">{t.from} → </span>}
        {t.name ? `${t.name}의` : "너의"} 계란 한판
      </p>

      <p className={`eg-pct ${over ? "eg-over" : ""}`} aria-label={`${pct.toFixed(2)}% 완성`}>
        {whole}
        <small>.{dec}</small>%
      </p>
      <p className="eg-jab">{picked ? `${picked}번째 계란 — ${eggLine(picked)}` : jab(age)}</p>

      <div className="eg-traywrap">
        <Tray age={age} picked={picked} onPick={setPicked} />
      </div>

      <div className="eg-actions">
        <button type="button" className="eg-cta" onClick={share}>
          {copied ? "복사됨! 보내세요" : t.name ? `${t.name}한테 보내기` : "친구한테 보내기"}
        </button>
        <button
          type="button"
          className="eg-link"
          onClick={() => {
            router.push("?");
            window.scrollTo({ top: 0 });
          }}
        >
          나도 만들기
        </button>
      </div>
    </div>
  );
}

"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useSyncExternalStore } from "react";

import { shareOrCopy } from "../sunchae/share";
import { TRAY, ageAt, eggLine, parseBirth } from "./egg";
import { NAME_MAX, type Target, readTarget, targetQuery, targetUrl } from "./link";
import Tray from "./Tray";

export default function EggApp() {
  const params = useSearchParams();
  const target = readTarget(params);
  return target ? <Result key={params.toString()} t={target} /> : <MakeForm />;
}

/* ───────── 만들기 ───────── */

export function MakeForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");
  const [from, setFrom] = useState("");
  const [err, setErr] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const b = parseBirth(birth);
    if (!b) return setErr("생일을 제대로 넣어 주세요");
    router.push(`?${targetQuery({ name, birth: b, from })}`);
    window.scrollTo({ top: 0 });
  };

  return (
    <form onSubmit={submit} className="eg-form eg-in">
      <p className="eg-kicker">30살 = 계란 30알 = 한판</p>
      <h1 className="eg-title">
        계란 한판
        <br />몇 % 찼어?
      </h1>
      <div className="eg-fields">
        <input className="eg-input" value={name} maxLength={NAME_MAX} placeholder="친구 이름" onChange={(e) => setName(e.target.value)} />
        <input
          className="eg-input"
          type="date"
          required
          min="1900-01-01"
          aria-label="친구 생일"
          value={birth}
          onChange={(e) => {
            setBirth(e.target.value);
            setErr("");
          }}
        />
        <input className="eg-input" value={from} maxLength={NAME_MAX} placeholder="보내는 사람 (안 써도 됨)" onChange={(e) => setFrom(e.target.value)} />
      </div>
      {err && <p className="eg-err">{err}</p>}
      <button type="submit" className="eg-cta">
        계란 세기
      </button>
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
  if (age >= TRAY * 2) return "두 판째도 넘쳤습니다";
  if (age >= TRAY) return `판에 다 못 담아서 ${(age - TRAY).toFixed(1)}알은 밖에 둠`;
  const left = TRAY - age;
  if (left <= 1) return "마지막 한 알 들어가는 중";
  if (left <= 3) return `${Math.ceil(left)}알 남음. 곧 뚜껑 닫습니다`;
  if (age >= 15) return "반판은 진작 넘음";
  return "아직 메추리알";
}

function Counted({ t, now }: { t: Target; now: number }) {
  const router = useRouter();
  const [picked, setPicked] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const age = ageAt(t.birth, now);
  const pct = (age / TRAY) * 100;
  const [whole, dec] = pct.toFixed(7).split(".");
  const over = pct >= 100;

  const share = async () => {
    const url = targetUrl(t);
    const text = `🥚 ${t.name} 계란 한판 ${pct.toFixed(4)}% 완성`;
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
        <b>{t.name}</b>의 계란 한판
      </p>

      <p className={`eg-pct ${over ? "eg-over" : ""}`} aria-label={`${pct.toFixed(2)}% 완성`}>
        <span>{whole}</span>
        <span className="eg-dec">.{dec}</span>
        <span className="eg-unit">%</span>
      </p>
      <p className="eg-jab">{picked ? `${picked}번째 계란 — ${eggLine(picked)}` : jab(age)}</p>

      <div className="eg-traywrap">
        <Tray age={age} picked={picked} onPick={setPicked} />
      </div>

      <div className="eg-actions">
        <button type="button" className="eg-cta" onClick={share}>
          {copied ? "복사됨! 보내세요" : `${t.name}한테 보내기`}
        </button>
        <button
          type="button"
          className="eg-link"
          onClick={() => {
            router.push("?");
            window.scrollTo({ top: 0 });
          }}
        >
          다른 친구 세기
        </button>
      </div>
    </div>
  );
}

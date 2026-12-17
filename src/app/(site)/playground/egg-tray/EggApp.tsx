"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useRef, useState, useSyncExternalStore } from "react";

import { shareOrCopy } from "../sunchae/share";
import {
  TRAY,
  TRAY_PRICE,
  ageAt,
  dhms,
  eggLine,
  headline,
  koreanAge,
  parseBirth,
  stageFor,
  turns,
  wonFor,
  yearsDays,
} from "./egg";
import { NAME_MAX, type Target, readTarget, targetQuery, targetUrl } from "./link";
import Tray from "./Tray";

export default function EggApp() {
  const params = useSearchParams();
  const target = readTarget(params);
  // 링크가 바뀌면(다른 친구) 결과 화면을 새로 그린다.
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
    if (!b) return setErr("생일을 제대로 넣어 주세요. 미래에서 온 친구는 안 돼요.");
    router.push(`?${targetQuery({ name, birth: b, from })}`);
    window.scrollTo({ top: 0 });
  };

  return (
    <form onSubmit={submit} className="eg-in space-y-4">
      <div className="eg-card px-5 py-5 text-[15.5px] leading-relaxed break-keep">
        계란 한판은 <b>30알</b>. 나이도 30살이면 한판.
        <br />
        서른 된 친구의 생일을 넣으면 <b>한판이 몇 % 찼는지</b> 소수점 일곱째 자리까지 세어 줘요. 링크로 보내서 놀리세요.
      </div>
      <label className="block">
        <span className="eg-display text-[16px]">놀릴 친구 이름</span>
        <input
          className="eg-input mt-1.5"
          value={name}
          maxLength={NAME_MAX}
          placeholder="예) 김철수"
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label className="block">
        <span className="eg-display text-[16px]">친구 생일</span>
        <input
          className="eg-input mt-1.5"
          type="date"
          required
          min="1900-01-01"
          value={birth}
          onChange={(e) => {
            setBirth(e.target.value);
            setErr("");
          }}
        />
      </label>
      <label className="block">
        <span className="eg-display text-[16px]">
          보내는 사람 <span className="opacity-50">(안 써도 돼요)</span>
        </span>
        <input
          className="eg-input mt-1.5"
          value={from}
          maxLength={NAME_MAX}
          placeholder="예) 너의 영원한 20대 친구"
          onChange={(e) => setFrom(e.target.value)}
        />
      </label>
      {err && <p className="text-[14px] text-[#d9391c]">{err}</p>}
      <button type="submit" className="eg-primary eg-display w-full">
        계란 세어 보기 🥚
      </button>
    </form>
  );
}

/* ───────── 결과 ───────── */

/**
 * 40ms 마다 가는 시계. 서버(와 hydration 첫 그림)에선 0 — 서버 시각과 브라우저 시각이 달라
 * 소수점 아래가 어긋나는 hydration 오류를 피한다. 0 일 땐 「세는 중」만 그린다.
 */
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
  if (!now) return <p className="eg-card eg-display px-5 py-10 text-center text-[20px]">계란 세는 중… 🥚</p>;
  return <Counted t={t} now={now} />;
}

function Counted({ t, now }: { t: Target; now: number }) {
  const router = useRouter();
  const [picked, setPicked] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  const age = ageAt(t.birth, now);
  const pct = (age / TRAY) * 100;
  const trays = Math.floor(age / TRAY);
  const inTray = age - trays * TRAY;
  const full = Math.floor(inTray);
  const stage = stageFor(age);
  const { years, days } = yearsDays(t.birth, now);
  const kAge = koreanAge(t.birth, now);
  const at30 = turns(t.birth, TRAY);
  const nextBirthday = turns(t.birth, years + 1);
  const [whole, dec] = pct.toFixed(7).split(".");
  const over = pct >= 100;
  const who = `${t.name}님`;

  const share = async () => {
    const url = targetUrl(t);
    const text = over
      ? `🥚 ${who}의 계란 한판 진행률 ${pct.toFixed(4)}% — 한판 다 찼습니다. 축하해요(?)`
      : `🥚 ${who}의 계란 한판 진행률 ${pct.toFixed(4)}% — 지금도 차오르는 중`;
    const how = await shareOrCopy(
      { title: "계란 한판 진행률", text, url },
      { share: navigator.share ? (d) => navigator.share(d) : undefined, writeText: (s) => navigator.clipboard.writeText(s) },
    );
    if (how === "copied") setCopied(true);
    else if (how === "manual") window.prompt("이 링크를 복사해 주세요", url);
  };

  return (
    <div className="space-y-5">
      {t.from && (
        <p className="eg-in eg-chip mx-auto w-fit text-[14px]">
          💌 <b>{t.from}</b>님이 {who}의 계란을 세어 봤어요
        </p>
      )}

      <section className="eg-card eg-in px-5 pt-5 pb-6 text-center">
        <p className="eg-display text-[18px]">{who}의 계란 한판 진행률</p>
        <p className={`eg-display eg-pct mt-1 ${over ? "text-[#d9391c]" : ""}`} aria-live="off">
          {whole}
          <span className="eg-dec">.{dec}</span>
          <span className="eg-unit">%</span>
        </p>
        <Bar pct={pct} />
        <p className="eg-display mt-4 text-[19px] leading-snug break-keep">{headline(age)}</p>
      </section>

      {trays >= 1 && (
        <section className="eg-card eg-in px-4 py-4">
          <p className="eg-display mb-2 text-[16px]">첫 번째 판 (1~30번째 계란)</p>
          <div className="relative">
            <Tray full={TRAY} frac={0} index={0} picked={picked} onPick={setPicked} />
            <Stamp />
          </div>
        </section>
      )}

      <section className="eg-card eg-in relative px-4 pt-4 pb-4">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="eg-display text-[16px]">{trays + 1}번째 판</span>
          {trays > 0 && (
            <span className="eg-chip text-[13px]">
              다 찬 판 {"🥚".repeat(Math.min(trays, 5))} ×{trays}
            </span>
          )}
        </div>
        <div className="relative">
          <Tray full={full} frac={inTray - full} index={trays} picked={picked} onPick={setPicked} />
        </div>
        <p className="mt-3 min-h-[3em] px-1 text-center text-[15px] leading-snug break-keep">
          {picked ? (
            <>
              <b className="eg-display text-[16px]">{picked}번째 계란</b> — {eggLine(picked)}
            </>
          ) : (
            <span className="opacity-60">계란을 눌러 보세요. 그 해의 기억이 나옵니다</span>
          )}
        </p>
      </section>

      <ul className="space-y-2.5">
        {age >= TRAY ? (
          <Stat label="20대가 끝난 지" value={dhms(now - at30)} note="지금 이 순간에도 늘어나는 중" mono />
        ) : (
          <Stat label="계란 한판까지 남은 시간" value={dhms(at30 - now)} note="도망칠 수 없습니다" mono />
        )}
        <Stat label="만 나이" value={`${years}살 ${days}일`} note={`다음 계란까지 ${Math.ceil((nextBirthday - now) / 86_400_000)}일`} />
        <Stat
          label="한국 나이로는"
          value={`${kAge}살`}
          note={kAge > years ? `만 나이로 ${kAge - years}살 벌었지만, 계란은 정직합니다` : "계란은 정직합니다"}
        />
        <Stat label="계란 상태" value={stage.name} note={stage.note} />
        <Stat
          label="계란값으로 환산한 인생"
          value={`${wonFor(age).toLocaleString("ko-KR")}원`}
          note={`한판 ${TRAY_PRICE.toLocaleString("ko-KR")}원 기준(대충). 할인 안 됨`}
        />
      </ul>

      {age >= TRAY && <Denial />}

      <div className="space-y-2.5 pt-2">
        <button type="button" className="eg-primary eg-display w-full" onClick={share}>
          {copied ? "링크 복사했어요! 보내세요" : `${who}한테 이 화면 보내기`}
        </button>
        <button
          type="button"
          className="eg-ghost eg-display w-full"
          onClick={() => {
            router.push("?");
            window.scrollTo({ top: 0 });
          }}
        >
          나도 다른 친구 계란 세기
        </button>
      </div>
    </div>
  );
}

/** 100% 를 넘으면 노른자가 칸 밖으로 흘러넘친다. */
function Bar({ pct }: { pct: number }) {
  const spill = Math.min(Math.max(pct - 100, 0), 100);
  return (
    <div className="relative mx-auto mt-3 w-[86%]">
      <div className="h-5 overflow-hidden rounded-full border-[2.5px] border-[#2a1e12] bg-white">
        <div className="eg-yolk h-full" style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
      {spill > 0 && (
        <div
          className="eg-spill absolute top-0 left-full h-5 rounded-r-full border-[2.5px] border-l-0 border-[#2a1e12]"
          style={{ width: `${Math.max(spill * 0.6, 4)}%` }}
          aria-hidden
        />
      )}
      {spill > 0 && <p className="eg-display mt-1.5 text-[13px] text-[#d9391c]">⚠️ 판 밖으로 {spill.toFixed(2)}% 넘침</p>}
    </div>
  );
}

function Stamp() {
  return (
    <div className="eg-stamp eg-display" aria-hidden>
      한판
      <br />
      완성
    </div>
  );
}

function Stat({ label, value, note, mono }: { label: string; value: string; note: string; mono?: boolean }) {
  return (
    <li className="eg-card eg-in px-5 py-3.5">
      <p className="text-[13.5px] opacity-60">{label}</p>
      <p className={`eg-display text-[26px] leading-tight ${mono ? "tabular-nums" : ""}`}>{value}</p>
      <p className="mt-0.5 text-[13.5px] leading-snug break-keep opacity-75">{note}</p>
    </li>
  );
}

/* ───────── 「아직 20대야」 버튼은 도망간다 ───────── */

const PLEAS = ["아니야 난 아직 20대야", "마음만은 20대라고", "만 나이로 치면…", "잠깐만", "거짓말이야", "제발", "알았어…"];
const GIVE_UP = 7;

function Denial() {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [tries, setTries] = useState(0);
  const [admitted, setAdmitted] = useState(false);
  const tired = tries >= GIVE_UP;
  // 일곱 번째로 도망친 그 손가락이 바로 「인정」을 누르지 않게 — 누르기 시작할 때 이미 지쳐 있었어야 한다.
  const armed = useRef(false);

  const flee = (e: React.PointerEvent) => {
    if (e.type === "pointerdown") armed.current = tired;
    if (tired || !box.current) return;
    e.preventDefault();
    const r = box.current.getBoundingClientRect();
    const mx = Math.max(r.width / 2 - 110, 0);
    const my = Math.max(r.height / 2 - 30, 0);
    let x = 0;
    let y = 0;
    // 지금 자리에서 충분히 먼 곳으로
    for (let i = 0; i < 8; i++) {
      x = (Math.random() * 2 - 1) * mx;
      y = (Math.random() * 2 - 1) * my;
      if (Math.hypot(x - pos.x, y - pos.y) > 80) break;
    }
    setPos({ x, y });
    setTries((n) => n + 1);
  };

  if (admitted) {
    return (
      <div className="eg-card eg-pop px-5 py-6 text-center">
        <p className="text-[44px] leading-none">🥚🔨</p>
        <p className="eg-display mt-3 text-[22px]">인정해 주셔서 감사합니다</p>
        <p className="mt-1 text-[14.5px] opacity-70 break-keep">{tries}번 도망치다 결국 인정함. 이 기록은 보낸 사람에게 비밀로 해 드릴게요(아마도).</p>
      </div>
    );
  }

  return (
    <section className="eg-card px-4 pt-4 pb-3 text-center">
      <p className="eg-display text-[18px]">아직 받아들이기 힘드신가요?</p>
      <div ref={box} className="relative mt-2 h-[150px] overflow-hidden">
        <button
          type="button"
          className={`eg-flee eg-display ${tired ? "eg-flee-tired" : ""}`}
          style={{ transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))` }}
          onPointerEnter={(e) => e.pointerType === "mouse" && flee(e)}
          onPointerDown={flee}
          onClick={() => tired && armed.current && setAdmitted(true)}
        >
          {tired ? "…인정할게 🥚" : PLEAS[Math.min(tries, PLEAS.length - 1)]}
        </button>
      </div>
      <p className="text-[12.5px] opacity-50">{tries > 0 && !tired ? `도망친 횟수 ${tries}` : " "}</p>
    </section>
  );
}

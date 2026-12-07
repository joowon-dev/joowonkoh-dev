import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "한롤",
  description:
    "2~6명이 필름 한 롤을 번갈아 찍고, 롤이 다 차야 다 같이 현상해 보는 iOS 앱 한롤의 소개 및 지원 페이지입니다.",
  alternates: {
    canonical: "https://joowonkoh.com/hanroll",
  },
};

const CONTACT = "contact@joowonkoh.com";

const FAQ: { q: string; a: string }[] = [
  {
    q: "찍은 사진이 왜 안 보이나요",
    a: "필름처럼, 롤이 다 차기 전의 컷은 현상되지 않아 아무도 볼 수 없습니다. 24컷(플러스 방은 36컷)이 다 차면 모두에게 한꺼번에 현상됩니다.",
  },
  {
    q: "차례가 안 와요",
    a: "방 안에서는 정해진 순서대로 한 사람씩 찍습니다. 차례인 사람이 24시간 동안 찍지 않으면 다음 사람으로 넘어갑니다.",
  },
  {
    q: "불쾌한 사진이나 사람을 신고하고 싶어요",
    a: "컷을 크게 본 화면이나 방 정보의 구성원 목록에서 신고할 수 있고, 차단하면 그 사람의 컷이 나에게 보이지 않습니다. 차단은 설정 › 차단한 사람에서 풀 수 있습니다. 급한 경우 아래 이메일로도 알려 주세요.",
  },
  {
    q: "플러스 구독은 어떻게 해지하나요",
    a: "iPhone 의 설정 › Apple 계정 › 구독에서 해지합니다. 앱의 플러스 화면 › 구독 관리로도 같은 곳에 갈 수 있습니다. 해지해도 결제한 기간이 끝날 때까지는 플러스가 유지됩니다. 환불은 Apple 을 통해 요청할 수 있습니다.",
  },
  {
    q: "기기를 바꿨는데 플러스가 사라졌어요",
    a: "같은 계정으로 로그인한 뒤 설정이나 플러스 화면에서 「구매 복원」을 눌러 주세요.",
  },
  {
    q: "계정을 지우고 싶어요",
    a: "설정 › 계정 삭제에서 바로 지울 수 있습니다. 내 컷 사진과 프로필 사진이 모두 지워지고 모든 방에서 나가게 되며, 되돌릴 수 없습니다. 구독은 따로 해지해야 합니다.",
  },
];

export default function HanrollPage() {
  return (
    <div className="animate-fade-in-up">
      <span className="mb-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-accent">
        iOS App
      </span>

      <h1 className="font-display text-3xl font-bold leading-snug tracking-tight md:text-4xl">
        한롤
      </h1>
      <p className="mt-1 text-sm text-text-muted">한 롤을 번갈아 찍는 필름</p>

      <p className="mt-6 max-w-[60ch] leading-[1.85] break-keep text-text-secondary">
        한롤은 2~6명이 한 방에 모여 필름 한 롤을 차례대로 한 컷씩 채우는 앱입니다. 찍은 컷은 롤이 다
        찰 때까지 아무도 볼 수 없고, 마지막 컷이 찍히는 순간 다 같이 현상됩니다.
      </p>

      <section className="mt-14">
        <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-text-muted">
          자주 묻는 질문
        </h2>
        <div className="space-y-6 leading-[1.85] text-text-secondary">
          {FAQ.map((item) => (
            <div key={item.q}>
              <h3 className="mb-1.5 font-display text-base font-semibold text-text-primary">
                {item.q}
              </h3>
              <p className="max-w-[60ch] text-sm leading-[1.8] break-keep">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-text-muted">
          문의 및 지원
        </h2>
        <p className="max-w-[58ch] text-sm leading-[1.8] break-keep text-text-secondary">
          오류 제보, 신고, 기능 제안은 아래 이메일로 보내 주세요. 가능한 한 빠르게 답장드리겠습니다.
        </p>
        <div className="mt-4 flex flex-wrap gap-5">
          <a
            href={`mailto:${CONTACT}`}
            className="text-sm font-medium text-text-secondary spring-transition hover:text-accent"
          >
            {CONTACT} →
          </a>
          <Link
            href="/hanroll/terms"
            className="text-sm font-medium text-text-secondary spring-transition hover:text-accent"
          >
            이용약관 →
          </Link>
          <Link
            href="/hanroll/privacy"
            className="text-sm font-medium text-text-secondary spring-transition hover:text-accent"
          >
            개인정보처리방침 →
          </Link>
        </div>
      </section>
    </div>
  );
}

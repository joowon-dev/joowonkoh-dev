import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "한롤 개인정보처리방침",
  description:
    "필름 소셜 앱 한롤이 계정·닉네임·프로필 사진·방에 올린 컷·신고와 차단·구독 상태를 어떻게 저장하고, 누가 처리하며, 계정을 지우면 무엇이 사라지는지에 대한 안내입니다.",
  alternates: {
    canonical: "https://joowonkoh.com/hanroll/privacy",
  },
};

const UPDATED_AT = "2026년 12월 7일";
const CONTACT = "contact@joowonkoh.com";

const H2 = "mb-3 font-display text-xl font-semibold text-text-primary";
const STRONG = "text-text-primary";
const LINK = "text-accent hover:underline";

export default function HanrollPrivacyPage() {
  return (
    <div className="animate-fade-in-up">
      <span className="mb-4 inline-block rounded-full bg-accent-soft px-3 py-1 text-[11px] font-medium uppercase tracking-[0.15em] text-accent">
        한롤 · Legal
      </span>
      <h1 className="font-display text-3xl font-bold leading-snug tracking-tight md:text-4xl">
        한롤 개인정보처리방침
      </h1>
      <p className="mt-3 text-sm text-text-muted">최종 업데이트: {UPDATED_AT}</p>

      <div className="mt-10 space-y-10 leading-[1.85] break-keep text-text-secondary">
        <section>
          <h2 className={H2}>1. 개요</h2>
          <p className="mb-3">
            한롤(이하 &ldquo;본 앱&rdquo;)은 2~6명이 한 방에 모여 필름 한 롤을 번갈아 찍는 iOS
            애플리케이션입니다. 본 앱은 개발자 고주원이 개인으로 만들어 운영하며, 본 방침은 본 앱이
            처리하는 정보를 설명합니다.
          </p>
          <p className="mb-3">요약하면 다음과 같습니다.</p>
          <ul className="ml-5 list-disc space-y-1.5">
            <li>
              방에서 사진을 함께 보려면 서버가 필요하므로,{" "}
              <strong className={STRONG}>
                계정 정보, 닉네임, 프로필 사진, 방에 올린 컷, 신고·차단 기록, 구독 상태를 서버에
                저장합니다.
              </strong>
            </li>
            <li>
              올린 컷과 프로필 사진은{" "}
              <strong className={STRONG}>같은 방의 구성원에게만</strong> 보이며, 공개 주소로 올라가지
              않습니다.
            </li>
            <li>
              <strong className={STRONG}>광고, 이용 통계, 크래시 수집 도구를 넣지 않았습니다.</strong>{" "}
              위치 정보와 연락처에는 접근하지 않습니다.
            </li>
            <li>
              <strong className={STRONG}>설정 › 계정 삭제</strong>로 언제든 앱 안에서 계정을 지울 수
              있으며, 이때 내 사진 파일은 모두 지워집니다(아래 7번).
            </li>
          </ul>
          <p className="mt-3">
            문의 사항은{" "}
            <a className={LINK} href={`mailto:${CONTACT}`}>
              {CONTACT}
            </a>{" "}
            으로 연락 부탁드립니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>2. 처리하는 정보</h2>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong className={STRONG}>계정 정보</strong> — 로그인에 쓴 서비스가 넘겨 주는 계정
              식별자와 이메일 주소(Apple 로그인에서 이메일 가리기를 고르면 Apple 이 만든 중계 주소),
              앱 안에서 쓰는 무작위 사용자 ID, 가입·로그인 시각. 로그인 과정에서 인증 서버가 접속 IP
              주소와 기기·브라우저 정보를 기록할 수 있습니다.
            </li>
            <li>
              <strong className={STRONG}>프로필</strong> — 닉네임(1~12자)과, 직접 고른 경우 프로필
              사진. 프로필 사진은 기기에서 512×512 정사각형으로 잘라 올립니다.
            </li>
            <li>
              <strong className={STRONG}>방과 구성원</strong> — 방 이름, 초대 코드, 방장, 구성원 목록과
              들어온 시각, 지금 누구 차례인지, 롤 번호·이름·필름 종류·컷 수.
            </li>
            <li>
              <strong className={STRONG}>컷(사진)</strong> — 방에 올린 사진과 작은 미리보기, 찍은
              시각, 찍은 사람. 사진은 기기에서 필름 효과를 입혀 새 이미지로 만든 뒤 올리며, 효과를
              입히기 전의 원본은 올리지 않습니다.
            </li>
            <li>
              <strong className={STRONG}>신고와 차단</strong> — 누가 어떤 컷이나 사람을 신고했는지,
              신고 사유(스팸·괴롭힘·음란·기타)와 직접 적은 설명(300자까지), 처리 상태, 신고·차단
              시각, 누가 누구를 차단했는지.
            </li>
            <li>
              <strong className={STRONG}>구독 상태</strong> — 한롤 플러스가 언제까지 유효한지와
              마지막으로 반영한 결제 이벤트 시각. 카드 번호 등 결제 수단 정보는 Apple 이 처리하며
              개발자는 받지 않습니다.
            </li>
            <li>
              <strong className={STRONG}>기기 안에만 두는 정보</strong> — 아직 올리지 못한 컷의 대기열,
              사진 주소 캐시, 오프라인에서 차례를 보여 주기 위한 마지막 방 요약, 로그인 세션. 이
              정보는 기기 밖으로 따로 보내지 않습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>3. 이용 목적</h2>
          <ul className="ml-5 list-disc space-y-1.5">
            <li>로그인과 계정 유지, 방 만들기·초대·참여와 차례 계산</li>
            <li>같은 방 구성원에게 컷과 닉네임·프로필 사진을 보여 주기</li>
            <li>신고 검토, 규칙을 어긴 컷 내리기, 차단한 사람의 컷 가리기</li>
            <li>한롤 플러스 구독 여부 확인과 플러스 기능 제공</li>
            <li>문의 응대</li>
          </ul>
          <p className="mt-3">
            위 목적 밖으로 쓰지 않으며, 광고나 마케팅에 쓰지 않고, 제3자에게 판매하지 않습니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>4. 누가 볼 수 있나</h2>
          <ul className="ml-5 list-disc space-y-1.5">
            <li>
              컷, 닉네임, 프로필 사진은 그 방의 구성원만 볼 수 있습니다. 롤이 다 차기 전의
              &ldquo;미현상&rdquo; 컷은 구성원에게도 보이지 않습니다.
            </li>
            <li>
              사진은 비공개 저장소에 두고, 구성원이 볼 때마다 잠깐만 유효한 서명된 주소로 내려
              받습니다.
            </li>
            <li>
              내가 차단한 사람의 컷과 프로필 사진, 내가 신고한 컷은 나에게 보이지 않습니다.
            </li>
            <li>
              신고 내용은 신고한 사람과 운영자만 볼 수 있습니다. 운영자는 신고를 검토할 때 신고된 컷을
              열어 볼 수 있습니다.
            </li>
          </ul>
        </section>

        <section>
          <h2 className={H2}>5. 처리를 맡기는 곳</h2>
          <p className="mb-3">
            본 앱은 서버를 직접 두지 않고 다음 서비스에 정보의 저장과 처리를 맡깁니다.
          </p>
          <ul className="ml-5 list-disc space-y-2">
            <li>
              <strong className={STRONG}>Supabase, Inc.</strong> — 데이터베이스와 로그인(계정 정보,
              프로필, 방, 컷 기록, 신고·차단, 구독 상태). 서울 리전(대한민국)에 저장합니다.
            </li>
            <li>
              <strong className={STRONG}>Cloudflare, Inc.</strong> — R2 저장소에 컷 사진과 프로필 사진
              파일을 비공개로 보관합니다(아시아·태평양 지역).
            </li>
            <li>
              <strong className={STRONG}>RevenueCat, Inc.</strong> — 구독 구매·복원과 상태 확인. 앱 안의
              무작위 사용자 ID, 구매 내역(상품, 구매·갱신·만료 시각), 기기·운영체제 정보와 IP 주소를
              처리합니다(미국). 구독 상태가 바뀌면 RevenueCat 이 본 앱의 서버에 알려 줍니다.
            </li>
            <li>
              <strong className={STRONG}>Apple Inc.</strong> — App Store 결제와 구독 관리, 그리고
              Apple 로 로그인하는 경우 로그인.
            </li>
          </ul>
          <p className="mt-3">
            각 회사가 정보를 처리하는 방식은{" "}
            <a className={LINK} href="https://supabase.com/privacy" target="_blank" rel="noreferrer">
              Supabase
            </a>
            ,{" "}
            <a
              className={LINK}
              href="https://www.cloudflare.com/privacypolicy/"
              target="_blank"
              rel="noreferrer"
            >
              Cloudflare
            </a>
            ,{" "}
            <a
              className={LINK}
              href="https://www.revenuecat.com/privacy/"
              target="_blank"
              rel="noreferrer"
            >
              RevenueCat
            </a>
            ,{" "}
            <a
              className={LINK}
              href="https://www.apple.com/kr/legal/privacy/"
              target="_blank"
              rel="noreferrer"
            >
              Apple
            </a>{" "}
            의 개인정보처리방침에서 확인할 수 있습니다. 위 회사들은 국외 사업자이며, 서비스를
            제공하는 동안 정보가 각 회사의 시설(일부는 대한민국 밖)에서 처리될 수 있습니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>6. 권한</h2>
          <ul className="ml-5 list-disc space-y-1.5">
            <li>
              <strong className={STRONG}>카메라</strong> — 컷을 찍을 때 씁니다. 동영상과 소리는 찍지
              않습니다.
            </li>
            <li>
              <strong className={STRONG}>사진</strong> — 컷과 완성된 롤을 사진첩에 저장하고, 프로필
              사진을 고를 때 씁니다. 고른 사진 한 장만 읽습니다.
            </li>
          </ul>
          <p className="mt-3">
            본 앱은 위치, 연락처, 마이크, 건강 정보에 접근하지 않으며, 광고 식별자(IDFA)를 쓰지
            않고 앱 추적 허용도 묻지 않습니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>7. 보관 기간과 계정 삭제</h2>
          <p className="mb-3">
            정보는 계정이 있는 동안 보관합니다. 앱의{" "}
            <strong className={STRONG}>설정 › 계정 삭제</strong>를 누르면 곧바로 다음이 이루어집니다.
          </p>
          <ul className="ml-5 list-disc space-y-1.5">
            <li>저장소에 있는 내 컷 사진·미리보기·프로필 사진 파일을 모두 지웁니다.</li>
            <li>
              모든 방에서 나갑니다. 차례와 방장은 다른 구성원에게 넘어가고, 마지막 구성원이었던 방은
              방째로 지워집니다.
            </li>
            <li>
              계정 정보, 닉네임, 내가 한 신고와 차단, 구독 상태 기록을 지웁니다.
            </li>
            <li>
              다른 구성원이 남아 있는 방에서는 내 컷 자리가 사진 없는 &ldquo;탄 컷&rdquo;으로 남습니다.
              롤의 순서를 지키기 위한 것으로, 찍은 사람이 누구였는지는 지워지고 사진도 남지
              않습니다.
            </li>
          </ul>
          <p className="mt-3">
            다른 사람이 나를 신고한 기록은 규칙 위반 대응을 위해 남지만, 내 계정과의 연결은
            끊어집니다. 이 기록은 신고 처리와 재발 방지에 필요한 기간이 지나면 지웁니다.
          </p>
          <p className="mt-3">
            계정을 지워도 App Store 구독은 자동으로 해지되지 않습니다. iPhone 의 설정 › Apple 계정 ›
            구독에서 따로 해지해 주십시오. Apple 과 RevenueCat 에 남는 결제 기록은 각 회사의 정책과
            관련 법령에 따라 보관됩니다.
          </p>
          <p className="mt-3">
            컷 하나만 지우고 싶으면 그 컷을 크게 보기에서 지울 수 있습니다. 지운 컷도 사진 없는 탄
            컷으로 남습니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>8. 이용자의 권리</h2>
          <p>
            이용자는 언제든 자신의 정보를 열람하거나 고치거나 지워 달라고 요청할 수 있고, 처리를
            멈추게 할 수 있습니다. 닉네임과 프로필 사진은 설정에서 직접 바꾸거나 지울 수 있고, 계정은
            앱 안에서 바로 지울 수 있습니다. 그 밖의 요청은{" "}
            <a className={LINK} href={`mailto:${CONTACT}`}>
              {CONTACT}
            </a>
            로 보내 주시면 지체 없이 처리합니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>9. 안전성 확보 조치</h2>
          <p>
            데이터베이스는 이용자마다 접근 권한을 나누어 자기 정보와 자기가 속한 방의 정보만 읽을 수
            있게 하고, 사진 저장소는 공개 읽기를 막은 채 짧게 유효한 서명 주소로만 내려 줍니다. 모든
            통신은 암호화된 연결(HTTPS)로 이루어집니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>10. 아동의 개인정보</h2>
          <p>
            본 앱은 만 14세 미만 아동을 대상으로 하지 않으며, 만 14세 미만 아동은 계정을 만들 수
            없습니다. 만 14세 미만 아동의 정보가 저장된 것을 알게 되면 지체 없이 지웁니다.
          </p>
        </section>

        <section>
          <h2 className={H2}>11. 개인정보 보호책임자</h2>
          <p>
            개인정보 보호책임자: 고주원 (
            <a className={LINK} href={`mailto:${CONTACT}`}>
              {CONTACT}
            </a>
            )
          </p>
        </section>

        <section>
          <h2 className={H2}>12. 방침의 변경</h2>
          <p>
            본 방침은 법령이나 서비스 변경 사항을 반영하기 위해 수정될 수 있습니다. 처리 항목에 변화가
            생기는 경우 해당 기능이 포함된 버전이 배포되기 전에 본 방침을 먼저 갱신하고 &ldquo;최종
            업데이트&rdquo; 일자를 함께 수정합니다.
          </p>
        </section>
      </div>
    </div>
  );
}

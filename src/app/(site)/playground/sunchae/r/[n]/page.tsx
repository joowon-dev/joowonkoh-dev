import { notFound } from "next/navigation";

import { BASE, sunchaeMeta } from "../../meta";
import { FriendResult } from "../../Quiz";
import { RESULTS, findResult } from "../../results";
import Shell from "../../Shell";

/** 결과 칸 10개를 빌드 때 다 만든다. 다른 주소는 404 — 서버에서 도는 라우트가 생기지 않는다. */
export const dynamicParams = false;
export function generateStaticParams() {
  return RESULTS.map((r) => ({ n: r.key }));
}

type Props = { params: Promise<{ n: string }> };

export async function generateMetadata({ params }: Props) {
  const r = findResult((await params).n);
  if (!r) return {};
  return sunchaeMeta({
    title: `나는 몇 순채? — ${r.label}순채 「${r.title}」`,
    url: `${BASE}/r/${r.key}`,
    image: `/og/sunchae/${r.key}.jpg`,
    alt: `${r.label}순채 — ${r.title}`,
  });
}

export default async function SunchaeResultPage({ params }: Props) {
  const r = findResult((await params).n);
  if (!r) notFound();
  return (
    <Shell>
      <FriendResult friend={r} />
    </Shell>
  );
}

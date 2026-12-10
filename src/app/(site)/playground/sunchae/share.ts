type ShareData = { title: string; text: string; url: string };
type Env = { share?: (d: ShareData) => Promise<void>; writeText: (s: string) => Promise<void> };

/**
 * 공유 시트가 있으면 띄우고, 없거나 막히면 클립보드에 복사한다.
 * 사용자가 시트를 닫으면(AbortError) 그걸로 끝 — 복사로 넘어가면 「복사했어요」가 거짓말이 되고,
 * iOS 는 탭 권한이 사라져 복사도 거부된다.
 */
export async function shareOrCopy(data: ShareData, env: Env): Promise<"shared" | "copied" | "cancelled" | "manual"> {
  if (env.share) {
    try {
      await env.share(data);
      return "shared";
    } catch (e) {
      if ((e as Error)?.name === "AbortError") return "cancelled";
    }
  }
  try {
    await env.writeText(`${data.text}\n${data.url}`);
    return "copied";
  } catch {
    return "manual";
  }
}

import { getSupabase } from "@/lib/supabaseClient";

import { blobToDataUrl, isTreeId } from "./treeId";

/**
 * 트리 하나 = 오려 낸 사람 그림 + 이름 + 한마디. 표(my_trees)는 직접 못 만지고
 * 함수 두 개로만 만난다 — supabase/migrations/20261203000000_my_trees.sql
 */

export type Tree = { img: string; name: string; msg: string };

/** 링크 id 를 돌려준다. IP 시간당 한도면 Error("limit"), 전체 한도면 Error("full"). */
export async function createTree(img: Blob, name: string, msg: string): Promise<string> {
  const dataUrl = await blobToDataUrl(img);
  const { data, error } = await getSupabase().rpc("my_tree_create", {
    p_img: dataUrl,
    p_name: name.trim().slice(0, 12),
    p_msg: msg.trim().slice(0, 80),
  });
  if (error) throw new Error(/\blimit\b/.test(error.message) ? "limit" : /\bfull\b/.test(error.message) ? "full" : "save");
  if (typeof data !== "string" || !isTreeId(data)) throw new Error("save");
  return data;
}

/** 없거나 기한이 지났으면 null. 네트워크 실패는 throw. */
export async function getTree(id: string): Promise<Tree | null> {
  if (!isTreeId(id)) return null;
  const { data, error } = await getSupabase().rpc("my_tree_get", { p_id: id });
  if (error) throw new Error("load");
  if (!data || typeof data !== "object") return null;
  const t = data as Record<string, unknown>;
  const img = String(t.img ?? "");
  if (!/^data:image\/(webp|png);base64,/.test(img)) return null;
  return { img, name: String(t.name ?? ""), msg: String(t.msg ?? "") };
}

"use client";

import { useSearchParams } from "next/navigation";

import Maker from "./Maker";
import Viewer from "./Viewer";

/** ?t= 가 있으면 받은 트리, 없으면 만들기. */
export default function Entry() {
  const t = useSearchParams().get("t");
  return t ? <Viewer id={t} /> : <Maker />;
}

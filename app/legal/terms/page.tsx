// /legal/terms (owner, 9 Dec 2026: Apple asks for the terms on the website). The words live in lib/lab/legal.ts.
import type { Metadata } from "next";
import CominiLabLayout from "../../_lab/layout";
import LegalDoc from "../../_lab/legal/LegalDoc";
import { TERMS } from "@/lib/lab/legal";
import { withShare } from "@/lib/lab/meta";

export const metadata: Metadata = withShare({ title: TERMS.title, description: TERMS.description }, "/legal/terms/");

export default function Route() {
  return <CominiLabLayout><LegalDoc doc={TERMS} /></CominiLabLayout>;
}

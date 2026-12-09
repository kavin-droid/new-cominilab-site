// /legal/privacy (owner, 9 Dec 2026: Apple asks for the policy on the website). The words live in lib/lab/legal.ts.
import type { Metadata } from "next";
import CominiLabLayout from "../../_lab/layout";
import LegalDoc from "../../_lab/legal/LegalDoc";
import { PRIVACY } from "@/lib/lab/legal";
import { withShare } from "@/lib/lab/meta";

export const metadata: Metadata = withShare({ title: PRIVACY.title, description: PRIVACY.description }, "/legal/privacy/");

export default function Route() {
  return <CominiLabLayout><LegalDoc doc={PRIVACY} /></CominiLabLayout>;
}

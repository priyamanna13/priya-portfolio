import type { ReactNode } from "react";
import type { Achievement } from "./parts";

export type CaseMetaRow = { label: string; value: string };

export type CaseContent = {
  tagline: string;
  meta: CaseMetaRow[];
  achievementsCaption: string;
  achievements: Achievement[];
  hero: ReactNode;
  body: ReactNode;
};

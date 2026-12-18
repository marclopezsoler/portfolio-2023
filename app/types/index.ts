import { Dispatch, SetStateAction } from "react";

export interface Work {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  description: string[];
  context: string;
  role: string;
  period?: string;
  stack: string[];
  highlights: string[];
  tags: string[];
  featured?: boolean;
  link?: string;
  linkLabel?: string;
}

export interface WorkCategoryProps {
  works: Work[];
}

export interface WorkCategoryMobileProps {
  works: Work[];
}

export interface ImageComponentProps {
  workId: string;
  image_alt: string;
  numberImg: number;
  imageExt?: string;
}

export interface NextWorkProps {
  nextWork: Work;
}

export interface HighlightProps {
  work: Work;
  index: number;
}

export interface IconProps {
  url: string;
  name: string;
}

export interface MyBestProps {
  title: string;
  description?: string;
}

export interface SkillsProps {
  title: string;
  num: string;
}

import type { LucideIcon } from "lucide-react";
import type React from 'react';

export type NavLink = {
  href: string;
  label: string;
};

export type Service = {
  title: string;
  summary: string;
  href: string;
  icon: React.ReactElement;
};

export type Testimonial = {
  name: string;
  quote: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  summary: string;
  author: string;
  date: string;
  imageUrl: string;
  authorImageUrl: string;
};

export type FAQ = {
  question: string;
  answer: string;
};

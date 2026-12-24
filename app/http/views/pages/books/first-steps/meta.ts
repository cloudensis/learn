import type { Book } from "../../../../../lib/book.ts";
import { chapters } from "./chapters.ts";

const meta: Book = {
  slug: "first-steps",
  title: "AIと学ぶ、はじめてのソフトウェア開発",
  description:
    "ソフトウェア開発の知識がまったくない人が、AIを学習パートナーにして、自分で作ったゲームをインターネットに公開するまでの本です。読み終えたとき、ゲームのURLと、この本がなくても学び続けられる、AIへの聞き方が手に入ります。",
  publishedAt: "2026-09-22",
  chapters,
};

export default meta;

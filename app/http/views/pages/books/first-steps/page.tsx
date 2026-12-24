import { site } from "../../../../../lib/site.ts";
import { Layout } from "../../../layout.tsx";
import { Section } from "../../../components/section.tsx";
import { totalMinutes } from "../../../../../lib/book.ts";
import { HomeLink } from "../../../components/home-link.tsx";
import { ChapterList } from "../../../components/chapter-list.tsx";
import meta from "./meta.ts";

export function Page() {
  return (
    <Layout
      title={`${meta.title} | ${site.name}`}
      description={meta.description}
      ogImage={meta.ogp}
      path={`/books/${meta.slug}`}
    >
      <div class="book-page">
        <div class="intro">
          <h1>{meta.title}</h1>
          <p>{meta.description}</p>
          <p class="note">
            全{meta.chapters.length}章 ／ 目安 約{Math.round(totalMinutes(meta) / 60)}
            時間 ／ 費用 0円
          </p>
        </div>

        <Section title="この本を終えたときの状態">
          <ul class="list">
            <li>自分で作ったゲームが、インターネット上のURLで公開されている</li>
            <li>分からないことをAIに聞き、返ってきた答えの正しさを自分で確かめられる</li>
            <li>詰まったとき、原因の場所を切り分けてAIに相談できる</li>
            <li>次に何を学ぶかを、理由をつけて自分で決められる</li>
          </ul>
          <p class="note">
            最初のひとつは、途中で手が止まらないための目印です。この本の本題は、残りの3つのほうにあります。
          </p>
        </Section>

        <Section title="目次">
          <ChapterList book={meta} />
        </Section>

        <Section title="はじめる前に">
          <ul class="list">
            <li>ソフトウェア開発の知識は、まったくなくてかまいません</li>
            <li>
              必要なものは、Windows または Mac
              のパソコン、インターネット、メールアドレス、そしてAIとの対話ツールを1つだけです
            </li>
            <li>
              AIは、作ったものをその場で動かして見せる機能があるものを選んでください。ChatGPT や
              Gemini の Canvas、Claude の Artifacts がこれにあたります
            </li>
            <li>
              コマンドを打ち込む操作や、Git
              のような専門の道具は使いません。すべて画面の操作だけで進められます
            </li>
            <li>すべて無料の範囲で進められます。クレジットカードの登録も要りません</li>
            <li>
              パソコンのファイルやフォルダの扱いに自信がない人は、先に
              <a href="/articles/files-and-folders" target="_blank" rel="noopener noreferrer">
                ダウンロードに置きっぱなしを卒業する：ファイルとフォルダの基本
              </a>
              を読んでおくと安心です
            </li>
          </ul>
        </Section>

        <nav class="nav">
          <HomeLink />
        </nav>
      </div>
    </Layout>
  );
}

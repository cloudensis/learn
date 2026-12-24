import { site } from "../../../../../../lib/site.ts";
import { Layout } from "../../../../layout.tsx";
import { AskAi } from "../../../../components/ask-ai.tsx";
import { ChapterHeader } from "../../../../components/chapter-header.tsx";
import { ChapterNav } from "../../../../components/chapter-nav.tsx";
import { Checklist } from "../../../../components/checklist.tsx";
import { Troubleshoot } from "../../../../components/troubleshoot.tsx";
import { AskStyleLink, askStyles } from "../components/ask-styles.tsx";
import { CommonRulesLink } from "../components/common-rules-link.tsx";
import book from "../meta.ts";
import meta from "./meta.ts";

export function Page() {
  return (
    <Layout
      title={`${meta.title} | ${book.title} | ${site.name}`}
      description={meta.description}
      ogImage={book.ogp}
      path={`/books/${book.slug}/${meta.slug}`}
    >
      <div class="content-page">
        <ChapterHeader book={book} chapter={meta} />

        <article class="prose">
          <p class="note">いまの位置：第4部 自分で進む ／ 第9章</p>
          <p>
            この章では、この本が扱っていない機能を1つ選び、ゲームに足して、公開し直します。
            これまでと違うのは、<strong>AIに送る文を、この本が用意しない</strong>
            ことです。 どう聞くか、何で確かめるかは、あなたが決めます。
          </p>
          <p>この本がなくなったあとも、学ぶときにやることは同じです。 この章は、その練習です。</p>

          <h2>決まりごと</h2>
          <ul>
            <li>
              <strong>足す機能は1つだけ</strong>
              。ゲームの外（ほかの人とのデータのやり取りなど）が必要なものは選ばない
            </li>
            <li>
              <strong>時間は60分まで</strong>
              。時間内に終わりそうにないと感じたら、機能を小さくする
            </li>
            <li>
              <strong>確かめ方を2つとも使う</strong>
              。動かして確かめるだけでなく、公式資料でも確かめる
            </li>
            <li>
              <strong>公開し直すまでが、この章</strong>
              。手元で動いただけでは終わらない
            </li>
          </ul>

          <h2>機能を選ぶ</h2>
          <p>
            この本の中で扱っていない機能であれば、何でもかまいません。
            思いつかなければ、次の中から選んでください。
          </p>
          <ul>
            <li>ハイスコアの記録：いちばん良かった得点を、ページを閉じても覚えておく</li>
            <li>暗い画面への対応：端末が暗い配色の設定のとき、ゲームの配色も暗くなる</li>
            <li>一時停止：ボタンを押すとゲームが止まり、もう一度押すと続きから遊べる</li>
          </ul>
          <p>
            どれも、HTML・CSS・JavaScript と、ブラウザが最初から持っている機能だけで作れます。
            ただし、どの機能を使えばいいかは、この本には書きません。
          </p>

          <h2>使える道具</h2>
          <p>
            送る文は用意しませんが、この本で使ってきた道具は、すべて使えます。
            どれをどの順番で使うかを、自分で決めてください。
          </p>
          <ul>
            <li>
              <AskStyleLink style={askStyles.bigPicture} />
              ：その機能を作るのに、何が関係するのかを知りたいとき
            </li>
            <li>
              <AskStyleLink style={askStyles.onePoint} />
              ：答えの中に分からない言葉が出てきたとき
            </li>
            <li>
              <AskStyleLink style={askStyles.howToChoose} />
              ：作り方がいくつかあって、どれにするか決めたいとき
            </li>
            <li>
              <AskStyleLink style={askStyles.officialDocs} />
              ：答えが正しいか、古くないかを確かめたいとき
            </li>
            <li>
              <AskStyleLink style={askStyles.error} />と<strong>切り分けの手順</strong>
              （第8章）：動かないとき
            </li>
            <li>
              <strong>my-game-backup</strong>
              （第5章）：大きく変える前と、うまく動いたとき
            </li>
            <li>
              <strong>公開し直すやり方</strong>（第7章）：手元で動いたあと
            </li>
          </ul>
          <p>
            ブラウザが持っている機能については、
            <a href="https://developer.mozilla.org/ja/" target="_blank" rel="noopener noreferrer">
              MDN Web Docs
            </a>
            という資料が、公式資料として広く使われています。
            ブラウザを作っている会社も協力して整えている資料で、ページごとに、その機能がどのブラウザで使えるかの一覧も載っています。
            「公式資料を読ませる」で、ここを読ませてみてください。
            ただし、トップページのURLを渡しても、AIは答えに使えません。 MDN
            の検索で、AIの答えに出てきた機能の名前を探し、その機能のページのURLを渡してください。
            自分で機能を選んだときは、使いたいブラウザやスマートフォンで動くかも、この一覧で先に確かめておくと安心です。
          </p>

          <h2>確かめる</h2>
          <p>この章では、確かめ方も自分で決めます。 ただし、最低限、次の3つは確かめてください。</p>
          <ul>
            <li>足した機能が、公開先のURLで動く</li>
            <li>第2章から足してきた機能が、変わらず動く</li>
            <li>
              AIが使った仕組み（ブラウザの機能の名前など）が、公式資料に載っていることを、自分でページを開いて確かめた
            </li>
          </ul>

          <h2>次へ進んでよい状態</h2>
          <ul>
            <li>選んだ機能が、公開先のゲームで動いている</li>
            <li>その機能を、どう調べて、どう確かめたかを説明できる</li>
          </ul>
          <p>
            60分で機能を足しきれなかった場合も、どこまで進んで、どこで止まったかを説明できれば、先へ進んでかまいません。
            止まった場所が分かっていること自体が、この章で身につけてほしい力です。
          </p>

          <Troubleshoot
            footer={<CommonRulesLink />}
            items={[
              {
                symptom: "何から手をつければいいか分からない",
                action:
                  "使える道具の一覧を上から見て、いま使えそうなものを1つ選んでください。多くの場合、最初に使うのは「全体像を聞く」か「選び方を聞く」です。",
              },
              {
                symptom: "AIの答えが、公式資料と食い違っていた",
                action:
                  "公式資料のほうを信じてください。食い違っている部分を、公式資料の該当箇所を貼り付けてAIに伝えると、答えを直してもらえます。",
              },
              {
                symptom: "スマートフォンでしか試せない機能を選んだが、パソコンで確かめられない",
                action:
                  "公開し直してから、スマートフォンで公開先のURLを開いて確かめてください。公開しているからこそできる確かめ方です。",
              },
              {
                symptom: "時間内に終わりそうにない",
                action:
                  "機能を小さくしてください。たとえばハイスコアの記録なら、「ページを閉じても覚えておく」をやめて、「遊んでいるあいだだけ一番よい得点を表示する」にします。",
              },
            ]}
          />

          <Checklist
            items={[
              "この本が扱っていない機能を1つ選んだ",
              "使う道具を自分で選んで、調べて作った",
              "動かして確かめ、公式資料でも確かめた",
              "公開し直して、公開先のURLで動くことを確かめた",
            ]}
          />

          <h2>ロードマップ用チャットに報告する</h2>
          <p>
            この章の報告は、いつもより少し長くなります。
            どう進めたかを自分の言葉で書くことが、この章のしあげです。
          </p>
          <AskAi title="ロードマップ用チャットで送ってください">
            {`第9章を終えました。
この本の手順なしで、（足した機能）をゲームに足して、公開し直しました。

- 使った聞き方：（全体像を聞く、選び方を聞く など）
- 確かめ方：（動かして確かめたこと、確かめた公式資料）
- つまずいたところと、どう抜け出したか：（一言で）`}
          </AskAi>

          <h2>次の一歩</h2>
          <p>
            本の指示なしで、調べて、確かめて、作れました。
            最後の第10章では、この本のあとに何を学ぶかを、自分で決めます。
          </p>
        </article>

        <ChapterNav book={book} chapter={meta} />
      </div>
    </Layout>
  );
}

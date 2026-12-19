import { CheckIcon } from "@cloudensis/design-system/icons/check";
import { CopyIcon } from "@cloudensis/design-system/icons/copy";
import type { JSX } from "hono/jsx";
import { type CodeLanguage, highlight } from "../../lib/highlight.ts";

type CodeBlockProps = Omit<JSX.IntrinsicElements["pre"], "children"> & {
  class?: string;
  /** 省略するとハイライトしない。 */
  lang?: CodeLanguage;
  children: string;
};

/** コピーボタン付きのコードブロック。 */
export function CodeBlock({ lang, class: className, children, ...props }: CodeBlockProps) {
  /* テンプレートリテラルの前後の空行を落とす。 */
  const code = children.replace(/^[\r\n]+/, "").trimEnd();

  return (
    <pre
      class={className ? `not-prose code-block ${className}` : "not-prose code-block"}
      {...props}
    >
      {/* tabindex はキーボードでスクロールするため。 */}
      <code tabindex={0}>{renderCode(code, lang)}</code>
      <CopyButton />
    </pre>
  );
}

function renderCode(code: string, lang?: CodeLanguage) {
  const lines = lang && highlight(code, lang);
  if (!lines) return code;

  /* 要素で囲むとコピー時に改行が失われるため。 */
  return lines.map((line, index) => (
    <>
      {index > 0 && "\n"}
      {line.map((token) => (
        <span style={token.style}>{token.content}</span>
      ))}
    </>
  ));
}

/*
 * ハイドレーションなしで動くよう、インラインハンドラーの文字列にする。
 * 変えると CSP のハッシュが変わるので、CSP を付けるときは設定を更新する必要がある。
 */
const copyScript = [
  "const button = this;",
  "const code = button.parentElement.querySelector('code');",
  "const selectAll = () => getSelection().selectAllChildren(code);",
  "if (!navigator.clipboard) return selectAll();",
  "navigator.clipboard.writeText(code.textContent).then(() => {",
  "button.dataset.copied = '';",
  "clearTimeout(button.timer);",
  "button.timer = setTimeout(() => delete button.dataset.copied, 2000);",
  "}, selectAll);",
].join("");

function CopyButton() {
  return (
    <>
      <button type="button" class="copy-button" onclick={copyScript}>
        <CopyIcon label="コードをコピー" class="copy-icon" />
        <CheckIcon label="コピーしました" class="copied-icon" />
      </button>
      {/* ボタンの中のライブ領域は読み上げられないため、隣に置く。 */}
      <span role="status" class="status">
        <span class="status-text">コピーしました</span>
      </span>
    </>
  );
}

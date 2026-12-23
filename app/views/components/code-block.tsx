import { CheckIcon } from "@cloudensis/design-system/icons/check";
import { CopyIcon } from "@cloudensis/design-system/icons/copy";
import type { Child, JSX } from "hono/jsx";

type CodeBlockProps = Omit<JSX.IntrinsicElements["pre"], "children"> & {
  class?: string;
  /** フォントで色を付ける。日本語の文章には使わない。 */
  highlight?: boolean;
  children: Child;
};

/** テンプレートリテラルの前後の空行を落とす。 */
export const trimCode = (code: string) => code.replace(/^[\r\n]+/, "").trimEnd();

/** コピーボタン付きのコードブロック。 */
export function CodeBlock({ highlight, class: className, children, ...props }: CodeBlockProps) {
  return (
    <pre
      class={className ? `not-prose code-block ${className}` : "not-prose code-block"}
      {...props}
    >
      {/* tabindex はキーボードでスクロールするため。 */}
      <code tabindex={0} data-highlight={highlight}>
        {typeof children === "string" ? trimCode(children) : children}
      </code>
      <CopyButton />
    </pre>
  );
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

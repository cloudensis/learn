import { useId } from "hono/jsx";
import { type Preference, preferenceLabel, preferences } from "../../../lib/preference.ts";
import { CodeBlock, trimCode } from "./code-block.tsx";

type PromptBlockProps = {
  /** 中身がコードのとき、色を付ける。 */
  highlight?: boolean;
  /** AIに送る文。`{{key}}` は preferences の値に置き換わる。 */
  children: string;
};

const placeholderPattern = /\{\{(\w+)\}\}/;

/**
 * AIに送るプロンプトを示すコードブロック。CodeBlock で表示し、
 * コピーボタンで全文をコピーできる。
 * `{{os}}` のような差し込みを含むと、上に切り替えを表示し、選んだ値を
 * localStorage に保存してページ内のすべてのプロンプトへ反映する
 * （反映は app/client/preferences.ts が行う）。
 */
export function PromptBlock({ highlight, children }: PromptBlockProps) {
  const id = useId();

  const used: Preference[] = [];
  /* 区切りに一致したキーが奇数番目に入る。 */
  const parts = trimCode(children)
    .split(placeholderPattern)
    .map((part, index) => {
      if (index % 2 === 0) return part;
      const preference = preferences[part];
      if (!preference) return `{{${part}}}`;
      if (!used.includes(preference)) used.push(preference);
      return (
        <span data-preference-value={preference.key}>
          {preferenceLabel(preference, preference.defaultValue)}
        </span>
      );
    });

  return (
    <div class="prompt-block">
      {used.map((preference) => (
        <div
          key={preference.key}
          role="radiogroup"
          aria-label={preference.label}
          class="preference"
        >
          <span>{preference.label}</span>
          {preference.options.map((option) => (
            <label key={option.value}>
              <input
                type="radio"
                name={`${id}-${preference.key}`}
                value={option.value}
                checked={option.value === preference.defaultValue}
                data-preference-key={preference.key}
                data-preference-label={option.label}
              />
              {option.label}
            </label>
          ))}
        </div>
      ))}
      <CodeBlock highlight={highlight} class="code">
        {parts}
      </CodeBlock>
    </div>
  );
}

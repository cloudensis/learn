import type { Child } from "hono/jsx";

type TroubleshootItem = {
  /** 起きている症状。 */
  symptom: string;
  /** その場での対処。 */
  action: string;
};

type TroubleshootProps = {
  items: TroubleshootItem[];
  /** 一覧の下に添える案内。どれにも当てはまらないときの戻り先などに使う。 */
  footer?: Child;
};

/** 章ごとのつまずきと対処をまとめたブロック。 */
export function Troubleshoot({ items, footer }: TroubleshootProps) {
  return (
    <div class="troubleshoot">
      <p class="title">つまずいたら</p>
      <dl>
        {items.map((item) => (
          <div key={item.symptom}>
            <dt>{item.symptom}</dt>
            <dd>{item.action}</dd>
          </div>
        ))}
      </dl>
      {footer && <p>{footer}</p>}
    </div>
  );
}

type ChecklistProps = {
  items: string[];
};

/** 章の終わりに置く、到達できたかを自分で確かめるための一覧。 */
export function Checklist({ items }: ChecklistProps) {
  return (
    <div class="checklist">
      <p class="title">ここまでの確認</p>
      <ul>
        {items.map((item) => (
          <li key={item}>
            <span aria-hidden="true">☐</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

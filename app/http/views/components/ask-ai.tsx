import { PromptBlock } from "./prompt-block.tsx";

type AskAiProps = {
  /** 何のための質問かを示す見出し。 */
  title?: string;
  /** プロンプトの下に添える補足。 */
  note?: string;
  /** AIに送るプロンプト本文。 */
  children: string;
};

/** AIに投げるプロンプトを示すブロック。本文をクリックすると全選択できる。 */
export function AskAi({ title = "AIに聞いてみましょう", note, children }: AskAiProps) {
  return (
    <div class="ask-ai">
      <p class="title">{title}</p>
      <PromptBlock>{children}</PromptBlock>
      {note && <p class="note">{note}</p>}
    </div>
  );
}

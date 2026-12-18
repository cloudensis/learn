import type { Child } from "hono/jsx";

type SectionProps = {
  title: string;
  children: Child;
};

export function Section({ title, children }: SectionProps) {
  return (
    <section class="section">
      <h2 class="title">{title}</h2>
      {children}
    </section>
  );
}

import { QUICK } from "@/lib/quickAnswers";

// Direct answer shown under the hero, written to be quoted by search and
// AI assistants. Text lives in lib/quickAnswers.ts.
export default function QuickAnswer({ id }: { id: string }) {
  const text = QUICK[id];
  if (!text) return null;
  return (
    <section className="qa">
      <div className="rh-wrap">
        <div className="qa-box" data-reveal>
          <span className="qa-label">Quick answer</span>
          <p>{text}</p>
        </div>
      </div>
    </section>
  );
}

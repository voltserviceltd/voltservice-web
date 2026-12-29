import { Minus, Plus } from "lucide-react";
import { servicesContent } from "@/lib/content/service/services-content";

/** Questions that open in place. Uses <details>, so it works without JavaScript. */
export function QuestionList() {
  return (
    <div className="lg:w-180">
      {servicesContent.questions.items.map((item, index) => (
        <details key={item.question} open={index === 0} className="group border-t border-line-strong">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="type-h4">{item.question}</h3>
            <Plus aria-hidden strokeWidth={1.6} className="size-6 shrink-0 group-open:hidden" />
            <Minus aria-hidden strokeWidth={1.6} className="hidden size-6 shrink-0 group-open:block" />
          </summary>
          <p className="type-body -mt-3 pb-6 text-ink-muted">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}

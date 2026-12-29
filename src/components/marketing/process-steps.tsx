import { homeContent } from "@/lib/content/service/home-content";

export function ProcessSteps() {
  return (
    <ol className="lg:grow">
      {homeContent.process.steps.map((step, index) => (
        <li
          key={step.title}
          className="flex gap-3 border-t border-line py-5 lg:gap-6 lg:py-6.5"
        >
          <span aria-hidden className="type-h4 w-5 shrink-0 text-ink-muted lg:w-7">
            {index + 1}
          </span>
          <div className="flex flex-col gap-1.5">
            <h3 className="type-h4">{step.title}</h3>
            <p className="type-body text-ink-muted">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

import type { ServiceItem } from "@/lib/content/domain/service-item";

/** One service on the Services page: what it is, and what it includes. */
export function ServiceDetails({ service }: { service: ServiceItem }) {
  return (
    <article className="flex flex-col gap-5 border-t border-ink pt-6 lg:flex-row lg:gap-20 lg:pt-8">
      <div className="flex flex-col gap-2.5 lg:w-1/2 lg:gap-4">
        <h2 className="type-h3">{service.title}</h2>
        <p className="type-lead text-ink-muted">{service.description}</p>
      </div>
      <ul className="type-body lg:w-1/2">
        {service.includes.map((item) => (
          <li
            key={item}
            className="border-t border-line py-3 lg:first:border-t-0 lg:first:pt-1"
          >
            {item}
          </li>
        ))}
      </ul>
    </article>
  );
}

import { serviceItems } from "@/lib/content/service/service-items";

/** The home page's short list of services. */
export function ServiceList() {
  return (
    <ul>
      {serviceItems.map((service) => (
        <li
          key={service.title}
          className="flex flex-col gap-1.5 border-t border-line py-5 lg:flex-row lg:gap-8 lg:py-7"
        >
          <h3 className="type-h4 lg:w-84 lg:shrink-0">{service.title}</h3>
          <p className="type-body text-ink-muted lg:grow">{service.summary}</p>
          <p className="type-small hidden text-ink-muted lg:block lg:w-84 lg:shrink-0">
            {service.summaryIncludes}
          </p>
        </li>
      ))}
    </ul>
  );
}

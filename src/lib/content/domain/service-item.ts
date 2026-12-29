export type ServiceItem = {
  title: string;
  /** One line for the home page list. */
  summary: string;
  summaryIncludes: string;
  /** Fuller copy for the Services page. */
  description: string;
  includes: readonly string[];
};

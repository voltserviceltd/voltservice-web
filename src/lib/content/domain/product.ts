/** A product VoltService designs, builds and runs. Each has its own website. */
export type ProductId = "paysmart" | "voltconnect" | "subbydocs";

export type Product = {
  id: ProductId;
  name: string;
  status: string;
  audience: string;
  description: string;
  features: readonly string[];
  url: string;
};

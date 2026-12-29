import Image, { type StaticImageData } from "next/image";
import type { ProductId } from "@/lib/content/domain/product";
import paysmartLogo from "@/assets/products/paysmart.webp";
import voltconnectLogo from "@/assets/products/voltconnect.webp";

const imageLogos: Record<Exclude<ProductId, "subbydocs">, StaticImageData> = {
  paysmart: paysmartLogo,
  voltconnect: voltconnectLogo,
};

/** A product's own logo at 44px. Always sits beside the product's name, so it has no alt text. */
export function ProductLogo({ product }: { product: ProductId }) {
  if (product === "subbydocs") {
    return (
      <svg aria-hidden viewBox="0 0 44 44" className="size-11 shrink-0">
        <rect width="44" height="44" rx="10" fill="#1d4ed8" />
        <g transform="translate(4.84 4.84)" fill="#fff">
          <path d="M8.58 4.29H27.885V8.58H10.725C9.295 8.58 8.58 9.295 8.58 10.725V11.7975H21.45V16.0875H8.58C5.72 16.0875 4.29 14.6575 4.29 11.7975V8.58C4.29 5.72 5.72 4.29 8.58 4.29Z" />
          <path d="M12.87 18.2325H25.74C28.6 18.2325 30.03 19.6625 30.03 22.5225V25.74C30.03 28.6 28.6 30.03 25.74 30.03H6.435V25.74H23.595C25.025 25.74 25.74 25.025 25.74 23.595V22.5225H12.87V18.2325Z" />
        </g>
      </svg>
    );
  }

  return (
    <Image
      src={imageLogos[product]}
      alt=""
      width={44}
      height={44}
      className="size-11 shrink-0 rounded-[10px]"
    />
  );
}

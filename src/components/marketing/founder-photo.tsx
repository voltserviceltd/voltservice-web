import Image from "next/image";
import { founderContent } from "@/lib/content/service/founder-content";

export function FounderPhoto() {
  return (
    <Image
      src={founderContent.photo.src}
      alt={founderContent.photo.alt}
      width={832}
      height={1059}
      sizes="(min-width: 1024px) 480px, 100vw"
      className="h-100 w-full object-cover sm:max-w-120 lg:h-145 lg:w-2/5 lg:shrink-0"
    />
  );
}

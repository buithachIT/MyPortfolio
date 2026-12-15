import Image from "next/image";

/** Brand mark: the "Nas" signature card, cropped to a circle. */
export default function Logo({ size = 56 }: { size?: number }) {
  return (
    <Image
      src="/logo-round.png"
      alt=""
      aria-hidden="true"
      width={size}
      height={size}
      priority
      className="rounded-full shadow-md ring-2 ring-white/60 dark:ring-0 dark:brightness-95 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-105"
    />
  );
}

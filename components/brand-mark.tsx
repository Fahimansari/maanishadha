import Image from "next/image";

const treatments = {
  blue: "bg-[#1599ee]",
  red: "bg-signal",
  sand: "bg-[#c9a47a]",
};

export function BrandMark({
  tone = "red",
  size = "md",
  className = "",
}: {
  tone?: keyof typeof treatments;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dimensions = size === "sm" ? "size-9" : size === "lg" ? "size-24 md:size-32" : "size-14 md:size-16";
  return (
    <span className={`relative inline-grid ${dimensions} place-items-center overflow-hidden rounded-full ${treatments[tone]} ${className}`}>
      <Image
        src="/images/mark-tall.png"
        alt=""
        width={120}
        height={256}
        className="h-[58%] w-auto invert"
        aria-hidden="true"
      />
    </span>
  );
}

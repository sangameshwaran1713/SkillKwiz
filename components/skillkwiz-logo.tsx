import Image from "next/image";

interface SkillKwizLogoProps {
  /** Compact variant for mobile headers */
  compact?: boolean;
  className?: string;
}

/**
 * Official Turbologo SkillKwiz vector lockup with exact outlined
 * Aardvark Cafe ("SkillKwiz", #69226F) and GardensC ("How much do you know ?", #000000)
 * typography and exact 4-color icon (#ff9d00, #48caed, #f73c5c, #2a8bea).
 */
export default function SkillKwizLogo({
  compact = false,
  className = "",
}: SkillKwizLogoProps) {
  return (
    <Image
      src="/images/skillkwiz-logo.svg"
      alt="SkillKwiz — How much do you know ?"
      width={456}
      height={121}
      priority
      className={`w-auto object-contain select-none ${
        compact ? "h-10 sm:h-11" : "h-12 lg:h-[54px]"
      } ${className}`}
    />
  );
}

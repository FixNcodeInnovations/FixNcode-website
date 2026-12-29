import Image from "next/image";
import Link from "next/link";

export default function Brand() {
  return (
    <Link className="company-logo" href="/" aria-label="FixNCode Innovations home">
      <Image src="/fixncode.svg" width={192} height={42} alt="FixNCode Innovations" unoptimized />
    </Link>
  );
}

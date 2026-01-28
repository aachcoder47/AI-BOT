import type { FC } from "react";
import Image from "next/image";
import { withBasePath } from "../utils/deepgramUtils";

interface Props {
  href: string;
}

const LogoLink: FC<Props> = ({ href }) => (
  <a className="flex items-center" href={href}>
    <Image
      className="w-auto h-12 max-w-[12.5rem] sm:max-w-none"
      src={withBasePath("/logo.png")}
      alt="Futuristic Bot Logo"
      width={48}
      height={48}
      priority
    />
  </a>
);

export default LogoLink;

import { type FC, Suspense } from "react";
import LogoLink from "app/components/LogoLink";
import VoiceSelector from "app/components/VoiceSelector/VoiceSelector";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

interface Props {
  logoHref: string;
}

const Header: FC<Props> = ({ logoHref }) => {
  const title = "Futuristic Bot";

  return (
    <>
      <header className="flex md:hidden m-4 items-center justify-between">
        <LogoLink href={logoHref} />
        <SignedIn>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="px-4 py-2 bg-cyan-neon text-dark-deep font-bold rounded-lg hover:bg-cyan-neon/80 transition-colors">Login</button>
          </SignInButton>
        </SignedOut>
      </header>
      <header className="hidden md:flex mx-10 my-8 items-center justify-between">
        <div className="flex-1">
          <LogoLink href={logoHref} />
        </div>
        <div className="flex-1 md:block hidden text-center">
          <h2 className="h-10 leading-10 font-favorit align-middle text-gray-25">{title}</h2>
        </div>
        <div className="flex-1 flex justify-end items-center gap-4">
          <Suspense>
            <VoiceSelector className="flex justify-end items-center" showLabel />
          </Suspense>
          <SignedIn>
            <UserButton afterSignOutUrl="/" />
          </SignedIn>
          <SignedOut>
            <SignInButton mode="modal">
              <button className="px-6 py-2 bg-cyan-neon text-dark-deep font-bold rounded-lg hover:bg-cyan-neon/80 transition-colors">Login</button>
            </SignInButton>
          </SignedOut>
        </div>
      </header>
    </>
  );
};

export default Header;

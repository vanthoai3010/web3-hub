import Image from "next/image";
import Search from "./Search";
import NavLinks from "./NavLinks";
import Button from "./Button";
import Link from "next/link";
import { ConnectWallet } from "@/common/components/ConnectWallet";

const NavbarDesktop = () => {
  return (
    <nav className="bg-white border-b border-gray-300 w-full">
      <div className="w-full px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 py-3">
        <div className="w-full max-w-[1600px] mx-auto flex items-center justify-between gap-2 lg:gap-4">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0">
            <Link href="/" passHref>
              <div className="mr-2 cursor-pointer relative" style={{ width: "152px", height: "35px" }}>
                <Image
                  src="/image/logo.png"
                  alt="Web3 Hub Logo"
                  width={152}
                  height={35}
                  className="rounded object-contain"
                  style={{ width: "100%", height: "100%", objectFit: "contain" }}
                  priority
                />
              </div>
            </Link>
          </div>

          {/* Search Bar */}
          <div className="w-[330px] h-[36px] mx-2 md:mx-4 lg:mx-6 flex-shrink-0">
            <Search />
          </div>

          {/* Right: Links + List Button + Connect Wallet */}
          <div className="flex items-center justify-end gap-2 lg:gap-3 xl:gap-4 flex-1">
            <div className="hidden xl:flex flex-1">
              <NavLinks />
            </div>
            <div className="flex items-center gap-2 lg:gap-3">
              <div className="flex-shrink-0">
                <Button />
              </div>
              <div className="flex-shrink-0">
                <ConnectWallet />
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavbarDesktop;
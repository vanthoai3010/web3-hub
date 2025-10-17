"use client";

import { usePathname } from "next/navigation";

const navLinks = [
    { label: "Web3 Websites", href: "/web3-websites" },
    { label: "About", href: "/about" },
    { label: "FAQs", href: "/faqs" },
    { label: "Useful", href: "/useful" },
    { label: "Blog", href: "/blog" },
    { label: "Login", href: "/login" },
    { label: "Contact", href: "/contact" },
];

const NavLinks = () => {
    const pathname = usePathname();

    return (
        <div
            className="flex gap-4 lg:gap-6 xl:gap-8 items-center text-gray-800 text-sm lg:text-base tracking-wide font-poppins
            md:flex-row flex-col md:items-center items-stretch xl:w-full xl:justify-between"
        >
            {navLinks.map(({ label, href }) => {
                const isActive =
                    href === "/"
                        ? pathname === href
                        : pathname.startsWith(href);

                return (
                    <a
                        key={label}
                        href={href}
                        className={
                            `transition-colors duration-300 whitespace-nowrap font-light hover:font-medium
                            md:px-0 md:pb-1 px-4 py-3 rounded-lg md:rounded-none
                            md:hover:underline md:hover:underline-offset-4` +
                            (isActive
                                ? " text-[#1E77B8] font-medium md:underline md:underline-offset-4 bg-blue-50 md:bg-transparent"
                                : " hover:text-[#1E77B8] md:hover:bg-transparent hover:bg-gray-100")
                        }
                        aria-current={isActive ? "page" : undefined}
                    >
                        {label}
                    </a>
                );
            })}
        </div>
    );
};

export default NavLinks;
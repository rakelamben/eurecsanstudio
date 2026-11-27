import { useMatches } from "react-router";
import { LogoEurecsan } from "~/components/logos/LogoEurecsan";
import { SiClearAll } from '@sargamicons/react/fill';
import { useState } from "react";
import type { RouteHandle } from "~/types/RouteTypes";
import { TransitionLink } from "~/components/layout/PageTransition";

const navigationItems = [
    { label: "About Me", to: "/about" },
    { label: "Works", to: "/works" },
    { label: "Contact", to: "/contact" },
]

export function Navbar() {
    const matches = useMatches()
    const navbarConfig = matches.reduce<NonNullable<RouteHandle["navbar"]>>(
        (config, match) => {
            const routeHandle = match.handle as RouteHandle | undefined;

            return {
                ...config,
                ...(routeHandle?.navbar ?? {}),
            };
        },
        {
            color: "text-(--brand-white)",
        }
    );
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <div className="fixed inset-x-0 top-0 z-50 w-full">
            <nav className={`${navbarConfig.color} px-8  py-6 w-full mx-auto flex items-center justify-between max-w-screen-xl`}>
                <TransitionLink to="/" aria-label="Go to home page">
                    <LogoEurecsan className="h-12 w-auto" />
                </TransitionLink>
                <div className="hidden gap-4 lg:flex">
                    {navigationItems.map(menu =>
                        <TransitionLink key={menu.to} to={menu.to} className={({ isActive }) => (isActive ? "active" : undefined)}>
                            <span className="text-xl font-display">{menu.label}</span>
                        </TransitionLink>
                    )}
                </div>
                <div className="relative lg:hidden">
                    <button
                        type="button"
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-navigation"
                        className="block"
                        onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
                    >
                        <SiClearAll className={`h-12 w-12 ${navbarConfig.color}`} />
                    </button>

                    {isMenuOpen && (
                        <div
                            id="mobile-navigation"
                            className="absolute right-0 top-full w-[90px] bg-white border-black border-3 drop-shadow-[0_5px_0_#000]"
                        >
                            <div className="flex flex-col items-center">
                                {navigationItems.map((menu) => (
                                    <TransitionLink
                                        key={menu.to}
                                        to={menu.to}
                                        onClick={() => setIsMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `font-display text-base p-2 w-full h-full text-center leading-none text-black hover:bg-[#009DD6] hover:text-white transition-colors duration-200 ${isActive ? "bg-[#009DD6] text-white" : ""}`
                                        }
                                    >
                                        <span className="text-lg">/{menu.label}</span>
                                    </TransitionLink>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </nav>
        </div>
    );
}

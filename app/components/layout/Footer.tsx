import { useState } from "react";
import { SiMail, SiPin, SiCopy, SiCheck } from "@sargamicons/react/line";
import { SocialLinks } from "~/components/ui/SocialLinks";
import { ArrowUpLeft } from "../illustrations/ArrowUpLeft";
import ROAD_CONE_3 from "~/assets/images/ROAD_CONE_3.svg"
import { TransitionLink } from "./PageTransition";


const EMAIL = "audewaputro15@gmail.com";

export function Footer() {
    const [copied, setCopied] = useState(false);

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(EMAIL);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        } catch {
            const textarea = document.createElement("textarea");
            textarea.value = EMAIL;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand("copy");
            document.body.removeChild(textarea);
            setCopied(true);
            setTimeout(() => setCopied(false), 2200);
        }
    };

    return (
        <section className="flex flex-col w-full">
            <div className="w-full bg-(--brand-blue)/20 flex-1">
                <div className="max-w-screen-xl mx-auto flex flex-col  px-8 lg:px-0 py-8">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between  w-full gap-6">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-6">
                            <img src={ROAD_CONE_3} alt="Road Cone" className="aspect-[291/264] max-w-20" />
                            <p className="font-display text-[#1C7A9C] text-[3.5rem] sm:text-[4rem] leading-none">GOT SOMETHING IN MIND?</p>
                        </div>
                        <div className="flex flex-row items-center">
                            <TransitionLink to="/contact" className="text-[#1C7A9C] font-display text-xl bg-white px-6 rounded-sm py-3 leading-none cursor-pointer outline-2 -outline-offset-6 outline-[#1C7A9C]">
                                GET IN TOUCH
                            </TransitionLink>
                            <div className="bg-[#1C7A9C] px-3 py-3 rounded-sm outline-2 -outline-offset-4 outline-white">
                                <ArrowUpLeft className="-scale-x-100 max-w-[32px] h-auto" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full bg-(--brand-blue) flex-1 text-white">
                <div className="max-w-screen-xl mx-auto flex flex-col py-8 px-8 lg:px-0">
                    <div className="grid grid-cols-1 gap-8 md:grid-cols-3 w-full">
                        <SocialLinks iconClassName="text-[#5EC3F0] hover:text-[#B4CDD8] max-w-[36px] " className="flex flex-row w-full items-center justify-start gap-4" />
                        <div className="flex flex-col gap-1">
                            <div className="flex flex-row w-fit items-center">
                                <a
                                    href={`mailto:${EMAIL}?subject=Project%20Inquiry%20-%20Eurecsan%20Portfolio`}
                                    className="font-bold hover:text-[#1C7A9C] transition-colors w-fit"
                                >
                                    SEND ME EMAIL
                                </a>
                                <button
                                    type="button"
                                    onClick={handleCopy}
                                    title={copied ? "Copied!" : "Copy email address to clipboard"}
                                    aria-label="Copy email address"
                                    className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded bg-black/10 hover:bg-black/20 dark:bg-white/10 dark:hover:bg-white/20 transition-all cursor-pointer text-xs"
                                >
                                    {copied ? (
                                        <SiCheck className="h-3.5 w-3.5" />
                                    ) : (
                                        <SiCopy />
                                    )}
                                </button>
                            </div>
                            <div className="flex flex-row gap-2 items-center">
                                <div
                                    title="Open in email application"
                                    className="flex flex-row gap-2 items-center"
                                >
                                    <SiMail className="shrink-0" />
                                    <span className="truncate">{EMAIL}</span>
                                </div>

                            </div>
                        </div>
                        <div className="flex flex-col gap-0 ">
                            <p className="font-bold">RN IM IN</p>
                            <div className="flex flex-row gap-2 items-center"><SiPin /><p>Yogyakarta, Indonesia</p></div>
                        </div>
                    </div>
                </div>
                <div className="py-2 w-full mx-auto max-w-screen-xl px-8 sm:px-0">
                    <div className="flex flex-row gap-6 justify-between">
                        <p className="text-xs font-medium opacity-50 md:text-sm">♡ MADE BY EURECSANWORKS</p>
                        <p className="text-xs font-medium opacity-50 md:text-sm">© {
                            new Date().getUTCFullYear()
                        } EURECSAN</p>
                    </div>
                </div>
            </div>
        </section>
    );
}

import { useCallback, useEffect, useRef, useState } from "react";
import { eurecsanProjects } from "~/data/projects";
import { type Project } from "~/data/projects";
import { CardHoverBorder } from "~/components/ui/CardHoverBorder";
import { Footer } from "~/components/layout/Footer";
import { Dialog } from "~/components/ui/Dialog";
import { SelectDropdown, type SelectOption } from "~/components/ui/SelectDropdown";
import { SiNorthEastEscape } from '@sargamicons/react/fill';
import { gsap, useGSAP } from "~/lib/gsap";



export function Works() {
    const [worksType, setWorksType] = useState<"all" | "software_dev" | "ai_ml_integration">("all");
    const hoverExitTimeout = useRef<number | null>(null);
    const [hoveredCard, setHoveredCard] = useState<{
        element: HTMLElement | null;
        borderColor: string;
        bgColor: string;
        text: string;
    }>({
        element: null,
        borderColor: "border-(--brand-yellow)",
        bgColor: "border-(--brand-yellow)",
        text: "untitled"
    });
    const [projectOpen, setProjectOpen] = useState<Project | null>(null);

    const colors = [
        { badge: "bg-(--brand-red)", border: "border-(--brand-red)" },
        { badge: "bg-(--brand-yellow)", border: "border-(--brand-yellow)" },
        { badge: "bg-(--brand-blue)", border: "border-(--brand-blue)" },
        { badge: "bg-(--brand-green)", border: "border-(--brand-green)" },
    ];

    let itemCount = 0;

    useEffect(() => () => {
        if (hoverExitTimeout.current !== null) {
            window.clearTimeout(hoverExitTimeout.current);
        }
    }, []);

    const handleCardMouseEnter = (element: HTMLElement, borderColor: string, text: string, bgColor: string) => {
        if (hoverExitTimeout.current !== null) {
            window.clearTimeout(hoverExitTimeout.current);
            hoverExitTimeout.current = null;
        }

        setHoveredCard({ element, borderColor, text, bgColor });
    };

    const handleCardMouseLeave = () => {
        hoverExitTimeout.current = window.setTimeout(() => {
            setHoveredCard((current) => ({ ...current, element: null }));
            hoverExitTimeout.current = null;
        }, 100);
    };

    const handleCardClick = (item: Project) => {
        if (hoverExitTimeout.current !== null) {
            window.clearTimeout(hoverExitTimeout.current);
            hoverExitTimeout.current = null;
        }
        setHoveredCard((current) => ({ ...current, element: null }));
        setProjectOpen(item);
    };

    const handleCloseDialog = useCallback(() => {
        setProjectOpen(null);
    }, []);

    const sumOfProject = eurecsanProjects.reduce(
        (total, project) => total + project.content.length,
        0,
    );
    const workFilterOptions: SelectOption<"all" | "software_dev" | "ai_ml_integration">[] = [
        { value: "all", label: "ALL", count: sumOfProject },
        { value: "software_dev", label: "SOFTWARE DEV", count: eurecsanProjects[0].content.length },
        { value: "ai_ml_integration", label: "AI/ML INTEGRATION", count: eurecsanProjects[1].content.length },
    ];
    const filteredProjects = eurecsanProjects.filter(
        (project) =>
            project.content.length > 0 &&
            (worksType === "all" || project.type === worksType),
    );

    const emptyRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            gsap.from(".empty-project", {
                yPercent: 4,
                opacity: 0,
                duration: 1.0,
                ease: "power4.out",
            });
        },
        { dependencies: [worksType] },
    );

    return (
        <>
            <section className="w-full pt-[4rem] relative h-fit mb-8">
                <CardHoverBorder
                    targetElement={hoveredCard.element}
                    borderColor={hoveredCard.borderColor}
                    text={hoveredCard?.text}
                    bgColor={hoveredCard.bgColor}
                />
                <div className="max-w-[962px] mx-auto w-fit flex flex-col items-center px-4 gap-4">
                    <div className="mt-8 text-center flex flex-col w-full">
                        <p className="font-display text-[clamp(4rem,7vw,8rem)] text-[#B4CDD8] leading-none">My Works</p>
                    </div>
                    <div className="hidden sm:inline-flex rounded-sm bg-(--brand-blue) p-1 border border-white/30 shadow-inner w-fit">
                        {workFilterOptions.map((option) => (
                            <button
                                key={option.value}
                                type="button"
                                onClick={() => setWorksType(option.value)}
                                className={`cursor-pointer px-3 py-1 rounded-sm font-display text-lg tracking-wider uppercase transition-all ${worksType === option.value
                                    ? "bg-(--brand-yellow) text-black shadow ring-1 ring-white"
                                    : "text-white/80 hover:text-white hover:bg-white/10"
                                    } disabled:opacity-50`}
                            >
                                {option.label} <span>({option.count})</span>
                            </button>
                        ))}
                    </div>
                    <SelectDropdown
                        options={workFilterOptions}
                        value={worksType}
                        onChange={setWorksType}
                        ariaLabel="Filter works category"
                        className="sm:hidden"
                    />
                </div>
                <div className="w-full px-0 ">

                    <div
                        ref={emptyRef}
                        className="max-w-screen-xl mx-auto w-full bg-(--brand-blue)/5 flex flex-col items-start mt-8"

                    >
                        {filteredProjects.length === 0 ? (
                            <div className="empty-project w-full min-h-48 flex items-center justify-center px-4 text-center text-(--brand-black)/50 font-display text-2xl">
                                No projects started or finished.
                            </div>
                        ) : (
                            filteredProjects.map((project) => (
                                <div key={project.type} className="pb-8">
                                    <div className="flex flex-row w-fit">
                                        <div className="px-2 bg-(--brand-black) text-white font-display font-bold ring-2 ring-inset ring-white">P</div>
                                        <p className="font-display px-2 bg-(--brand-yellow)">{project.type}</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-5 grid-flow-row w-full px-4 pb-4">
                                        {project.content.map((item) => {
                                            const cardNumber = ++itemCount;
                                            const badgeColor = colors[(cardNumber - 1) % colors.length];

                                            return (
                                                <div key={`${project.type}-${item.title}-${cardNumber}`} className={`cursor-pointer p-2 ${item.highlight ? 'lg:row-span-2 md:col-span-2' : ""}`}
                                                    onMouseEnter={(event) => handleCardMouseEnter(
                                                        event.currentTarget,
                                                        badgeColor.border,
                                                        item.description,
                                                        badgeColor.badge
                                                    )}
                                                    onMouseLeave={handleCardMouseLeave}
                                                    onClick={() => handleCardClick(item)}
                                                >
                                                    <div className="aspect-[16/10] w-full bg-white overflow-hidden rounded-sm relative">
                                                        <div className={`absolute flex justify-center font-display z-4 w-10 h-10 text-white ${badgeColor.badge}`} style={{ "clipPath": "polygon(176% -14%, 9% -20%, 215% -10%, -5px 102%, -16% 0%)" }}>
                                                            <p>{"# " + cardNumber}</p>
                                                        </div>
                                                        <img className="w-full z-1 h-full object-cover" decoding="async" src={"/thumbnail" + item.thumbnail} alt={"thumbnail-" + item.title.replace(" ", "")} />
                                                    </div>
                                                    <p className="font-display text-2xl mt-3">{item.title}</p>
                                                    <p className="text-sm text-(--brand-black)/60">{item.description}</p>
                                                </div>
                                            )
                                        })}
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
                <div className="h-32"></div>
                <Footer />
            </section>
            <Dialog
                open={projectOpen !== null}
                onClose={handleCloseDialog}
                wrapperClassName="overflow-hidden rounded-md"
            >
                <div className="aspect-[16/10] w-full bg-neutral-200 overflow-hidden">
                    {projectOpen && (
                        <img
                            src={'/thumbnail' + projectOpen.thumbnail}
                            alt={projectOpen.title}
                            decoding="async"
                            className="w-full h-full object-cover"
                        />
                    )}
                </div>
                <div className="flex flex-col bg-(--brand-white) px-6 py-8">
                    <div className="flex flex-col md:flex-row gap-8 w-full">
                        <div className="w-full flex-3">
                            <h1 className="text-4xl font-display text-(--brand-black)">{projectOpen?.title}</h1>
                            <p className="text-(--brand-black)/70 font-medium mb-4">{projectOpen?.description}</p>
                            <div className="flex flex-row items-center gap-2 mb-4">
                                <div className="flex flex-row w-fit">
                                    <div className="px-2 bg-(--brand-black) text-white font-display font-bold ring-2 ring-inset ring-white">S</div>
                                    <p className="font-display px-2 bg-(--brand-yellow)">{projectOpen?.status}</p>
                                </div>
                                <div className="flex flex-row w-fit">
                                    <div className="px-2 bg-(--brand-black) text-white font-display font-bold ring-2 ring-inset ring-white">Y</div>
                                    <p className="font-display px-2 bg-(--brand-red) text-white">{projectOpen?.year}</p>
                                </div>
                            </div>

                            <p className="mb-2 text-sm text-(--brand-black)/50 uppercase">How It Works</p>
                            <table className="w-full text-left border-collapse rounded-md overflow-hidden">
                                <thead>
                                    <tr className="bg-slate-200 font-display tracking-wider uppercase ">
                                        <th className="font-medium py-2.5 px-4 border-r-2 border-white/20">
                                            Process
                                        </th>
                                        <th className="py-2.5 px-4 font-medium">
                                            Description
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-dashed divide-white/25 text-xs md:text-sm">
                                    {projectOpen?.howItWorks.map((item, idx) => (
                                        <tr key={item.title}
                                            className={`transition-colors ${
                                                idx % 2 === 0 ? "bg-slate-100" : "transparent"
                                            } hover:bg-[#067a43]/80`}>
                                            <td className="py-3.5 px-4 border-r border-dashed border-white/25 align-top">{item.title}</td>
                                            <td className="py-3.5 px-4 border-r border-dashed border-white/25 align-top">{item.description}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                        <div className="w-full flex-2">
                            <div className="flex flex-col-reverse sm:flex-col gap-6">
                                <a
                                    href={projectOpen?.urlView.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full cursor-pointer inline-flex flex-row gap-2 items-center px-4 py-2 rounded-sm bg-slate-950 text-white font-display text-lg outline-2 -outline-offset-5 outline-white hover:bg-[#009DD6] transition-colors whitespace-nowrap"
                                >
                                    <SiNorthEastEscape className="text-2xl" />
                                    {projectOpen?.urlView.type == "release" ? (
                                        "Open Site"
                                    ) : (
                                        "Open Prototype"
                                    )}
                                </a>

                                <div>
                                    <p className="mb-2 text-sm text-(--brand-black)/50 uppercase">Built With</p>
                                    <div className="flex flex-row gap-2 flex-wrap">
                                        {projectOpen?.builtWith.map((item, idx) => (
                                            <div key={`${item}-${idx}`} className="px-3 py-2 outline-2 -outline-offset-5 outline-white font-medium bg-slate-200 whitespace-nowrap">{item}</div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </Dialog>
        </>
    )
}
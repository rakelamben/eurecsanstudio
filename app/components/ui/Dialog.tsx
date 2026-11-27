import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { SiClose } from "@sargamicons/react/line";
import { ScrollSmoother } from "~/lib/gsap";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  title?: string;
  className?: string;
  backdropClassName?: string;
  wrapperClassName?: string;
  closeLabel?: string;
};

export function Dialog({
  open,
  onClose,
  children,
  title,
  className = "",
  wrapperClassName = "",
  backdropClassName = "",
  closeLabel = "Close dialog",
}: DialogProps) {
  const titleId = useId();
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  useEffect(() => {
    if (!open) return;

    const smoother = ScrollSmoother.get();
    smoother?.paused(true);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onCloseRef.current();
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      smoother?.paused(false);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          key="dialog-overlay"
          className={`fixed inset-0 z-[110] overflow-y-auto overscroll-contain bg-black/55 scrollbar-thin scrollbar-thumb-(--brand-yellow) scrollbar-track-transparent ${backdropClassName}`}
          onMouseDown={() => onCloseRef.current()}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: "easeOut" }}
        >
          <div className="flex min-h-full flex-col items-center justify-center p-4">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby={title ? titleId : undefined}
              className={`relative my-auto w-[min(92vw,800px)] shrink-0 bg-(--brand-green) rounded-lg will-change-transform ${className}`}
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{
                type: "spring",
                stiffness: 460,
                damping: 34,
              }}
              onMouseDown={(event) => event.stopPropagation()}
            >
              <div className={`relative ${wrapperClassName}`}>
                <button
                  type="button"
                  onClick={() => onCloseRef.current()}
                  aria-label={closeLabel}
                  className="absolute right-[-10px] top-0 z-10 bg-transparent w-12 cursor-pointer -rotate-10"
                >
                  {/* Sticker */}
                  <div className="relative bg-(--brand-red) p-2 shadow-md [clip-path:polygon(0_0,100%_0,100%_100%,1rem_100%,0_calc(100%_-_1rem))]">
                    <SiClose className="w-full h-auto text-white" />

                    {/* Folded corner */}
                    <span
                      className="pointer-events-none absolute bottom-0 left-0 h-4 w-4
                  bg-gray-300
                  [clip-path:polygon(0_0,80%_0,100%_100%)]"
                    />
                  </div>
                </button>
                {title && (
                  <div className="flex items-start px-4 mr-2 pt-6 text-white">
                    <h2 id={titleId} className="font-display text-3xl leading-none">
                      {title}
                    </h2>
                  </div>
                )}
                <div className="">{children}</div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { SiCheck, SiExpandMore } from "@sargamicons/react/line";

export interface SelectOption<T extends string = string> {
  value: T;
  label: string;
  count?: number;
}

interface SelectDropdownProps<T extends string> {
  options: SelectOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel?: string;
  className?: string;
}

export function SelectDropdown<T extends string>({
  options,
  value,
  onChange,
  ariaLabel = "Select option",
  className = "",
}: SelectDropdownProps<T>) {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState<number>(() =>
    Math.max(
      0,
      options.findIndex((opt) => opt.value === value),
    ),
  );

  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listboxId = useId();

  const selectedOption = options.find((opt) => opt.value === value) ?? options[0];

  // Close when clicking or tapping outside
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (containerRef.current && target && !containerRef.current.contains(target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handlePointerOutside);
    document.addEventListener("touchstart", handlePointerOutside, { passive: true });

    return () => {
      document.removeEventListener("mousedown", handlePointerOutside);
      document.removeEventListener("touchstart", handlePointerOutside);
    };
  }, [isOpen]);

  const handleSelect = (optionValue: T) => {
    onChange(optionValue);
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!isOpen) {
      if (event.key === "ArrowDown" || event.key === "ArrowUp" || event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        const currentIdx = Math.max(
          0,
          options.findIndex((opt) => opt.value === value),
        );
        setFocusedIndex(currentIdx);
        setIsOpen(true);
      }
      return;
    }

    switch (event.key) {
      case "Escape":
        event.preventDefault();
        setIsOpen(false);
        triggerRef.current?.focus();
        break;
      case "ArrowDown":
        event.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % options.length);
        break;
      case "ArrowUp":
        event.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        if (options[focusedIndex]) {
          handleSelect(options[focusedIndex].value);
        }
        break;
      case "Tab":
        setIsOpen(false);
        break;
    }
  };

  return (
    <div
      ref={containerRef}
      onKeyDown={handleKeyDown}
      className={`relative w-fit min-w-[230px] ${className}`}
    >
      {/* Trigger Container (matches desktop tab bar styling) */}
      <div className="rounded-sm bg-(--brand-blue) p-1 border border-white/30 shadow-inner w-full">
        <button
          ref={triggerRef}
          type="button"
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          onClick={() => {
            const currentIdx = Math.max(
              0,
              options.findIndex((opt) => opt.value === value),
            );
            setFocusedIndex(currentIdx);
            setIsOpen((prev) => !prev);
          }}
          className="w-full cursor-pointer px-3 py-1 rounded-sm font-display text-lg tracking-wider uppercase transition-all bg-(--brand-yellow) text-black shadow ring-1 ring-white flex items-center justify-between gap-3"
        >
          <span className="truncate">
            {selectedOption?.label}
            {selectedOption?.count !== undefined && (
              <span className="ml-1">({selectedOption.count})</span>
            )}
          </span>
          <SiExpandMore
            aria-hidden="true"
            className={`h-5 w-5 shrink-0 transition-transform duration-200 ${
              isOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </button>
      </div>

      {/* Dropdown Options Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.ul
            id={listboxId}
            role="listbox"
            aria-label={ariaLabel}
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
            className="absolute left-0 right-0 top-full mt-1.5 z-40 rounded-sm bg-(--brand-blue) p-1 border border-white/40 shadow-xl flex flex-col gap-1 will-change-transform"
          >
            {options.map((option, index) => {
              const isSelected = option.value === value;
              const isFocused = index === focusedIndex;

              return (
                <li key={option.value} role="none">
                  <button
                    type="button"
                    role="option"
                    aria-selected={isSelected}
                    onMouseEnter={() => setFocusedIndex(index)}
                    onClick={() => handleSelect(option.value)}
                    className={`w-full cursor-pointer px-3 py-1.5 rounded-md font-display text-lg tracking-wider uppercase transition-all flex items-center justify-between gap-2 text-left ${
                      isSelected
                        ? "bg-(--brand-yellow) text-black font-bold shadow ring-1 ring-white"
                        : isFocused
                          ? "bg-white/20 text-white"
                          : "text-white/90 hover:text-white hover:bg-white/15"
                    }`}
                  >
                    <span className="truncate">
                      {option.label}
                      {option.count !== undefined && (
                        <span className="ml-1">({option.count})</span>
                      )}
                    </span>
                    {isSelected && (
                      <SiCheck aria-hidden="true" className="h-4 w-4 shrink-0" />
                    )}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

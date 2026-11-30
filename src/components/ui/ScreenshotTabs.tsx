import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import type { ProjectScreen } from "../../data/projects";

interface ScreenshotTabsProps {
  screens: ProjectScreen[];
}

const ScreenshotTabs = ({ screens }: ScreenshotTabsProps) => {
  const [activeIndex, setActiveIndex] = useState(0);

  // 1️⃣ Refs to the tab buttons so the keyboard handler can move focus
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  // 2️⃣ useId gives a unique prefix per component instance
  //    Why? aria-controls and aria-labelledby need ids that never collide, even if this component is used twice
  const baseId = useId();

  const activeScreen = screens[activeIndex];

  // 3️⃣ Arrow keys, Home and End move between tabs (the standard WAI-ARIA tabs pattern)
  //    Why? Keyboard and screen reader users expect it, and Tab alone would force them through every tab
  const handleKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) => {
    const last = screens.length - 1;
    let nextIndex: number | null = null;

    if (event.key === "ArrowRight") nextIndex = index === last ? 0 : index + 1;
    else if (event.key === "ArrowLeft")
      nextIndex = index === 0 ? last : index - 1;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = last;

    if (nextIndex === null) return;

    event.preventDefault();
    setActiveIndex(nextIndex);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label="Project screenshots"
        className="flex flex-wrap gap-2"
      >
        {screens.map((screen, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={screen.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              type="button"
              role="tab"
              id={`${baseId}-tab-${screen.id}`}
              aria-selected={isActive}
              aria-controls={`${baseId}-panel`}
              // 4️⃣ Roving tabindex: only the active tab is reachable with Tab
              //    Why? The tab list is one stop in the tab order, and arrow keys move inside it
              tabIndex={isActive ? 0 : -1}
              onClick={() => setActiveIndex(index)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`rounded-md border px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                isActive
                  ? "border-fg bg-fg text-bg"
                  : "border-border text-fg-muted hover:border-fg-muted hover:text-fg"
              }`}
            >
              {screen.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id={`${baseId}-panel`}
        aria-labelledby={`${baseId}-tab-${activeScreen.id}`}
        className="mt-4 overflow-hidden rounded-xl border border-border bg-surface"
      >
        {/* 5️⃣ Lazy loading is safe here because the Projects section is below the fold
            Why? The browser skips these downloads until the user scrolls near them, which keeps the first load fast */}
        <img
          key={activeScreen.id}
          src={activeScreen.src}
          alt={activeScreen.alt}
          width={activeScreen.width}
          height={activeScreen.height}
          loading="lazy"
          decoding="async"
          className="h-auto w-full"
        />
      </div>
    </div>
  );
};

export default ScreenshotTabs;

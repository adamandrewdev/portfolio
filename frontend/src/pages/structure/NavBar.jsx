import { useState, useEffect } from "react";
import { structure } from "@styles/palette";
import { useNavigation } from "@context/NavigationContext";

const NavBar = () => {
  const pages = useNavigation();
  const [activeSection, setActiveSection] = useState(pages[0]?.id);

  useEffect(() => {
    const observers = [];
    pages.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (!el) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) setActiveSection(id);
        },
        { rootMargin: "-40% 0px -55% 0px" }
      );
      observer.observe(el);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, [pages]);

  return (
    <nav
      className="flex fixed top-0 left-0 right-0 z-50 flex items-center h-14 p-1 px-0 border-b-2 border-teal-500
      bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100"
    >
      <span
        style={{ width: `${(100 - structure.middleWidth) / 2}%` }}
        className="flex justify-center font-bold text-xl tracking-widest uppercase text-sm"
      >
        AI
        <span className="text-xs">Core</span>
      </span>
      <ul
        style={{ width: `${structure.middleWidth}%` }}
        className="flex h-full gap-1 items-center"
      >
        {pages.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <li key={id} className="flex items-center h-full">
              <a
                href={`#${id}`}
                className={`
                  flex items-center px-4 h-full text-sm font-medium transition-colors duration-150 rounded
                  hover:bg-zinc-900 hover:text-white dark:hover:bg-zinc-100 dark:hover:text-zinc-900
                  ${isActive ? "bg-zinc-900 text-white dark:bg-zinc-800" : "bg-zinc-100 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"}
                `}
              >
                {label}
              </a>
            </li>
          );
        })}
      </ul>
      <span style={{ width: `${(100 - structure.middleWidth) / 2}%` }}></span>
    </nav>
  );
};

export default NavBar;

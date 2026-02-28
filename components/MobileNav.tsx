"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

interface MobileNavProps {
  locale: any;
  modeToggle: React.ReactNode;
  languageToggle: React.ReactNode;
}

const navItems = [
  { key: "about", href: "#about" },
  { key: "background", href: "#background" },
  { key: "work", href: "#work" },
  { key: "volunteer", href: "#volunteer" },
  { key: "contact", href: "#contact" },
];

export default function MobileNav({ locale, modeToggle, languageToggle }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handlePointerDown(event: PointerEvent) {
      if (
        event.target instanceof Element &&
        event.target.closest('[data-radix-dropdown-menu-content]')
      ) {
        return;
      }
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, []);

  return (
    <div ref={navRef}>
      <Button variant="ghost" className="p-2" onClick={() => setOpen((prev) => !prev)}>
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </Button>

      {open && (
        <div className="fixed top-16 left-0 right-0 z-50 border-t border-b border-border/40 bg-background/95 backdrop-blur-sm">
          <nav className="flex flex-col items-start p-4 gap-3 font-body">
            {navItems.map(({ key, href }) => (
              <Link
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="text-muted-foreground hover:text-foreground transition-colors py-1"
              >
                {locale.header.nav[key]}
              </Link>
            ))}
            <div className="w-full border-t border-border/40 my-2" />
            <div className="flex items-center gap-4">
              {modeToggle}
              <div onPointerDown={(e) => e.stopPropagation()}>{languageToggle}</div>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}

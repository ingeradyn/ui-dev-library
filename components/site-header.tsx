"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Command, Layers3, Menu, Moon, Search, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [themeReady, setThemeReady] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = (dark: boolean) => {
      document.documentElement.classList.toggle("dark", dark);
      setIsDark(dark);
    };
    const savedTheme = window.localStorage.getItem("studio-ui-theme");

    applyTheme(savedTheme ? savedTheme === "dark" : mediaQuery.matches);
    setThemeReady(true);

    const handleSystemThemeChange = (event: MediaQueryListEvent) => {
      if (!window.localStorage.getItem("studio-ui-theme")) {
        applyTheme(event.matches);
      }
    };

    mediaQuery.addEventListener("change", handleSystemThemeChange);
    return () => mediaQuery.removeEventListener("change", handleSystemThemeChange);
  }, []);

  const handleThemeChange = (dark: boolean) => {
    document.documentElement.classList.toggle("dark", dark);
    window.localStorage.setItem("studio-ui-theme", dark ? "dark" : "light");
    setIsDark(dark);
  };
  const navigationItems = [
    { label: "Home", href: "/" },
    { label: "Components", href: "/components" },
  ];

  return (
    <header className="w-full border-b bg-background">
      <div className="grid w-full grid-cols-[1fr_auto] items-center gap-x-4 gap-y-3 px-6 py-3 sm:px-10 md:h-16 md:grid-cols-[1fr_auto_1fr] md:py-0">
        <Link
          href="/"
          aria-label="Studio UI home"
          className="flex w-fit items-center gap-2 text-sm font-semibold tracking-tight"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Layers3 aria-hidden="true" className="size-4" />
          </span>
          <span>Studio UI</span>
        </Link>
        <nav aria-label="Main navigation" className="hidden justify-self-center md:block">
          <ul className="flex items-center gap-1 sm:gap-2">
            {navigationItems.map(({ label, href }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex min-h-9 items-center rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                      isActive
                        ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground visited:text-primary-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground visited:text-primary"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="flex items-center justify-self-end gap-2 md:col-start-3">
          <div className="flex items-center gap-2">
            <Sun aria-hidden="true" className="size-4 text-muted-foreground" />
            <Switch
              checked={isDark}
              onCheckedChange={handleThemeChange}
              disabled={!themeReady}
              aria-label="Use dark theme"
            />
            <Moon aria-hidden="true" className="size-4 text-muted-foreground" />
          </div>
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  aria-label="Open navigation menu"
                />
              }
            >
              <Menu aria-hidden="true" />
            </SheetTrigger>
            <SheetContent side="right" className="w-[min(85vw,22rem)]">
              <SheetHeader className="border-b pb-4">
                <SheetTitle>Navigation</SheetTitle>
              </SheetHeader>
              <nav aria-label="Mobile navigation" className="px-4">
                <ul className="flex flex-col gap-2">
                  {navigationItems.map(({ label, href }) => {
                    const isActive = pathname === href;

                    return (
                      <li key={href}>
                        <Link
                          href={href}
                          aria-current={isActive ? "page" : undefined}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex min-h-11 items-center rounded-md px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 ${
                            isActive
                              ? "bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground visited:text-primary-foreground"
                              : "text-muted-foreground hover:bg-accent hover:text-accent-foreground visited:text-primary"
                          }`}
                        >
                          {label}
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </SheetContent>
          </Sheet>
          <Button variant="ghost" size="icon-sm" aria-label="Search components">
            <Search />
          </Button>
          <Button variant="outline" size="sm">
            <Command data-icon="inline-start" />
            Docs
            <ArrowUpRight data-icon="inline-end" />
          </Button>
        </div>
      </div>
    </header>
  );
}

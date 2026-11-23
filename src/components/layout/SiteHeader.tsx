"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { ThemeToggle } from "@/context/ThemeContext";
import { ButtonLink, IconButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { NavItem } from "@/components/ui/NavItem";
import { Skeleton } from "@/components/ui/Skeleton";
import { AccountMenu } from "@/components/layout/AccountMenu";
import { CategoryBar } from "@/components/layout/CategoryBar";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { isLinkActive, primaryNav, roleShortcuts, technicianSignUp } from "@/components/layout/navigation";
import { cn } from "@/lib/utils";

function useSmartHeader() {
  const [state, setState] = useState({ isCollapsed: false, hasScrolled: false });

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = Math.max(window.scrollY, 0);
      const delta = y - lastY;
      if (Math.abs(delta) < 6 && y > 8) return;
      lastY = y;
      setState((prev) => {
        const hasScrolled = y > 8;
        const isCollapsed = y < 160 ? false : delta > 0;
        return prev.isCollapsed === isCollapsed && prev.hasScrolled === hasScrolled ? prev : { isCollapsed, hasScrolled };
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return state;
}

export function SiteHeader() {
  const pathname = usePathname();
  const { user, logout, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const { isCollapsed, hasScrolled } = useSmartHeader();

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleSignOut = () => {
    void logout();
  };

  const contextLink = user ? roleShortcuts[user.role] : technicianSignUp;

  return (
    <>
      <a
        href="#main"
        className="sr-only z-70 rounded-control bg-brand px-4 py-2 text-small font-semibold text-on-brand focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "sticky top-0 z-40 bg-canvas transition-[translate,box-shadow] duration-200 ease-settle",
          hasScrolled && "shadow-lift",
          isCollapsed && !isMenuOpen ? "-translate-y-17 focus-within:translate-y-0" : "translate-y-0"
        )}
      >
        <Container className="flex h-17 items-center gap-7">
          <Logo />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            {primaryNav.map((link) => (
              <NavItem key={link.href} href={link.href} active={isLinkActive(pathname, link.href)}>
                {link.label}
              </NavItem>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-1.5">
            {isMounted && (
              <NavItem href={contextLink.href} active={isLinkActive(pathname, contextLink.href)} className="hidden lg:inline-flex">
                {contextLink.label}
              </NavItem>
            )}
            <ThemeToggle />
            <div className="hidden items-center gap-2 lg:flex">
              {!isMounted || isLoading ? (
                <Skeleton className="h-11.5 w-44 rounded-control" />
              ) : user ? (
                <AccountMenu user={user} onSignOut={handleSignOut} />
              ) : (
                <>
                  <ButtonLink href="/sign-in" variant="ghost">
                    Sign in
                  </ButtonLink>
                  <ButtonLink href="/sign-up">Sign up</ButtonLink>
                </>
              )}
            </div>
            <IconButton
              label="Open menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden"
              icon={<Menu aria-hidden />}
            />
          </div>
        </Container>
        <CategoryBar />
      </header>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        pathname={pathname}
        user={user}
        onSignOut={handleSignOut}
      />
    </>
  );
}

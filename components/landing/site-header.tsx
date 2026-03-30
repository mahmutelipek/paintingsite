"use client"

import Link from "next/link"

import { NAV_LINKS, scrollToSection } from "@/lib/site"
import { TEKLIF_AL_PATH } from "@/lib/teklif-al"
import { buttonVariants } from "@/lib/button-variants"
import { cn } from "@/lib/utils"

function NavLink({
  href,
  children,
  className,
}: {
  href: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      className={cn(
        "text-sm font-medium text-muted-foreground transition-colors hover:text-foreground",
        className
      )}
      onClick={() => scrollToSection(href)}
    >
      {children}
    </button>
  )
}

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex h-fit max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:h-16 sm:py-0 sm:px-6">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <span className="size-8 rounded-lg bg-primary sm:size-9" aria-hidden />
          <span className="font-heading text-lg font-bold tracking-tight text-foreground sm:text-xl">
            Papera Paint
          </span>
        </Link>

        <nav
          className="hidden lg:flex flex-1 items-center justify-center gap-6 xl:gap-7"
          aria-label="Ana menü"
        >
          {NAV_LINKS.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={TEKLIF_AL_PATH}
            className={cn(
              buttonVariants(),
              "inline-flex shrink-0 justify-center text-sm sm:text-base"
            )}
          >
            Teklif Al
          </Link>
        </div>
      </div>
    </header>
  )
}

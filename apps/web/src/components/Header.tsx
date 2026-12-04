"use client";

import { useState, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useCart } from "@/lib/cart-context";
import { categoryHref } from "@/lib/category-urls";
import {
  navItems,
  locationMenuLinks,
  cityNavHref,
  cityNavMenuLabel,
  rakhiSetsMenu,
  valentinesWeek,
  valentinesWeekHref,
  whatsappChatUrl,
} from "@/lib/site";
import { SearchBar } from "@/components/SearchBar";
import { SiteLogoLink } from "@/components/SiteLogo";
import { MobileCurrencyToggle } from "@/components/CurrencySwitcher";

function CitiesMenu({ onNavigate }: { onNavigate?: () => void }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, right: 8 });

  const placeMenu = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({
      top: rect.bottom,
      right: Math.max(8, window.innerWidth - rect.right),
    });
  };

  useEffect(() => {
    if (!open) return;
    placeMenu();
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);
    return () => {
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open]);

  const hovered = useRef(false);

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => {
        hovered.current = true;
        placeMenu();
        setOpen(true);
      }}
      onMouseLeave={() => {
        hovered.current = false;
        setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          placeMenu();
          if (hovered.current) return;
          setOpen((v) => !v);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition xl:px-2.5 xl:text-sm ${
          open ? "bg-white text-primary" : "text-white hover:bg-white/15"
        }`}
      >
        Location
        <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open && (
        <div className="fixed z-[100] pt-1.5" style={{ top: menuPos.top, right: menuPos.right }}>
          <div className="max-h-[min(70vh,560px)] w-[min(92vw,560px)] overflow-y-auto rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
            <div className="grid sm:grid-cols-2">
            {locationMenuLinks().map((c) => (
              <Link
                key={c.slug}
                href={cityNavHref(c)}
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-nav whitespace-nowrap"
                onClick={() => {
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                {cityNavMenuLabel(c)}
              </Link>
            ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function ValentinesMenu({
  active,
  onNavigate,
}: {
  active: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const placeMenu = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({ top: rect.bottom, left: rect.left });
  };

  useEffect(() => {
    if (!open) return;
    placeMenu();
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);
    return () => {
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open]);

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => {
        placeMenu();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (pinned.current) return;
        setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          placeMenu();
          if (pinned.current && open) {
            pinned.current = false;
            setOpen(false);
            return;
          }
          pinned.current = true;
          setOpen(true);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition xl:px-2.5 xl:text-sm ${
          active || open ? "bg-white text-primary" : "text-white hover:bg-white/15"
        }`}
      >
        Valentine's
        <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open && (
        <div className="fixed z-[100] pt-1.5" style={{ top: menuPos.top, left: menuPos.left }}>
          <div className="min-w-[220px] rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
            {valentinesWeek.map((day) => (
              <Link
                key={day.id}
                href={valentinesWeekHref(day.id)}
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-nav whitespace-nowrap"
                onClick={() => {
                  pinned.current = false;
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                {day.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function RakhiSetsMenu({
  active,
  onNavigate,
}: {
  active: boolean;
  onNavigate?: () => void;
}) {
  const [open, setOpen] = useState(false);
  const pinned = useRef(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0 });

  const placeMenu = () => {
    const rect = buttonRef.current?.getBoundingClientRect();
    if (!rect) return;
    setMenuPos({ top: rect.bottom, left: rect.left });
  };

  useEffect(() => {
    if (!open) return;
    placeMenu();
    window.addEventListener("resize", placeMenu);
    window.addEventListener("scroll", placeMenu, true);
    return () => {
      window.removeEventListener("resize", placeMenu);
      window.removeEventListener("scroll", placeMenu, true);
    };
  }, [open]);

  return (
    <div
      className="relative shrink-0"
      onMouseEnter={() => {
        placeMenu();
        setOpen(true);
      }}
      onMouseLeave={() => {
        if (pinned.current) return;
        setOpen(false);
      }}
    >
      <button
        ref={buttonRef}
        type="button"
        onClick={() => {
          placeMenu();
          if (pinned.current && open) {
            pinned.current = false;
            setOpen(false);
            return;
          }
          pinned.current = true;
          setOpen(true);
        }}
        aria-expanded={open}
        aria-haspopup="true"
        className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-full px-1.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition xl:px-2.5 xl:text-sm ${
          active || open ? "bg-white text-primary" : "text-white hover:bg-white/15"
        }`}
      >
        {rakhiSetsMenu.label}
        <span className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open && (
        <div className="fixed z-[100] pt-1.5" style={{ top: menuPos.top, left: menuPos.left }}>
          <div className="min-w-[220px] rounded-lg border border-slate-200 bg-white py-1 shadow-xl">
            {rakhiSetsMenu.items.map((item) => (
              <Link
                key={item.category}
                href={item.href}
                className="block px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-nav whitespace-nowrap"
                onClick={() => {
                  pinned.current = false;
                  setOpen(false);
                  onNavigate?.();
                }}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function BurgerIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function AccountLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/account" className={`p-2 text-primary hover:text-nav ${className}`} aria-label="Account">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
        />
      </svg>
    </Link>
  );
}

function WishlistLink({ className = "" }: { className?: string }) {
  return (
    <Link href="/wishlist" className={`p-2 text-primary hover:text-nav ${className}`} aria-label="Wishlist">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </Link>
  );
}

function CartLink({ className = "" }: { className?: string }) {
  const { itemCount } = useCart();

  return (
    <Link href="/cart" className={`relative p-2 text-primary hover:text-nav ${className}`} aria-label="Cart">
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
        />
      </svg>
      {itemCount > 0 && (
        <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
          {itemCount}
        </span>
      )}
    </Link>
  );
}

function DesktopHeaderAction({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="flex flex-col items-center gap-1 px-3 text-primary hover:text-nav min-w-[4.5rem]">
      {children}
      <span className="text-xs font-medium leading-none">{label}</span>
    </Link>
  );
}

function DesktopCartAction() {
  const { itemCount } = useCart();

  return (
    <Link href="/cart" className="relative flex flex-col items-center gap-1 px-3 text-primary hover:text-nav min-w-[4.5rem]">
      <span className="relative">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        {itemCount > 0 && (
          <span className="absolute -top-1.5 -right-2 bg-accent text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">
            {itemCount}
          </span>
        )}
      </span>
      <span className="text-xs font-medium leading-none">Cart</span>
    </Link>
  );
}

export function Header() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeCategory = searchParams.get("category");
  const headerRef = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [citiesOpen, setCitiesOpen] = useState(false);
  const [rakhiSetsOpen, setRakhiSetsOpen] = useState(false);
  const [valentinesOpen, setValentinesOpen] = useState(false);

  const isActive = (href: string, category?: string) => {
    if (href === "/") return pathname === "/" && !activeCategory;
    if (category) {
      return (
        (pathname === "/products" && activeCategory === category) ||
        pathname === categoryHref(category)
      );
    }
    return pathname.startsWith(href.split("?")[0]) && href !== "/";
  };

  const isRakhiSetsActive = rakhiSetsMenu.items.some((item) => isActive(item.href, item.category));

  const closeMenu = () => {
    setMenuOpen(false);
    setCitiesOpen(false);
    setRakhiSetsOpen(false);
    setValentinesOpen(false);
  };

  useEffect(() => {
    setMenuOpen(false);
    setCitiesOpen(false);
    setRakhiSetsOpen(false);
    setValentinesOpen(false);
  }, [pathname, activeCategory]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useLayoutEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    const apply = () => {
      document.documentElement.style.setProperty("--site-header-height", `${header.offsetHeight}px`);
    };
    apply();
    const observer = new ResizeObserver(apply);
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <header
      ref={headerRef}
      className="border-b border-slate-200 bg-white sticky top-0 z-50 shadow-sm overflow-visible"
    >
      {/* Mobile top bar */}
      <div className="md:hidden max-w-7xl mx-auto px-3 py-3 flex items-center gap-2">
        <button
          type="button"
          className="p-1.5 text-nav hover:text-primary shrink-0"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <BurgerIcon />
        </button>

        <SiteLogoLink size="mobile" priority onClick={closeMenu} />

        <div className="flex-1" />

        <div className="flex items-center shrink-0">
          <MobileCurrencyToggle />
          <AccountLink className="text-nav hover:text-primary p-1.5" />
          <WishlistLink className="text-nav hover:text-primary p-1.5" />
          <CartLink className="p-1.5" />
        </div>
      </div>

      {/* Desktop top bar */}
      <div className="hidden md:grid max-w-7xl mx-auto px-4 py-3 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-6">
        <SiteLogoLink size="desktop" priority />

        <div className="w-full max-w-2xl mx-auto">
          <SearchBar />
        </div>

        <div className="flex items-start justify-end shrink-0">
          <DesktopHeaderAction href="/account" label="Account">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </DesktopHeaderAction>
          <DesktopHeaderAction href="/wishlist" label="Wish Lists">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </DesktopHeaderAction>
          <DesktopCartAction />
        </div>
      </div>

      <div className="md:hidden border-t border-slate-100 bg-white px-4 py-2.5">
        <div className="max-w-7xl mx-auto">
          <SearchBar />
        </div>
      </div>

      {/* Desktop nav — one row. Narrower desktops scroll sideways instead of wrapping. */}
      <nav className="hidden md:block bg-primary" aria-label="Shop">
        <div className="overflow-x-auto overscroll-x-contain [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.45)_transparent] [&::-webkit-scrollbar]:h-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-white/40">
          <div className="mx-auto flex w-max min-w-full flex-nowrap items-center justify-center gap-0.5 px-1.5 py-1.5 xl:gap-1 xl:px-3">
            {navItems.map((item) => {
              const active = isActive(item.href);
              const linkClass = `inline-flex shrink-0 items-center justify-center rounded-full px-1.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition xl:px-2.5 xl:text-sm ${
                active ? "bg-white text-primary" : "text-white hover:bg-white/15"
              }`;
              if (item.href === "/") {
                return (
                  <Link key={item.href} href={item.href} className={linkClass}>
                    {item.label}
                  </Link>
                );
              }
              if (item.href === "/raksha-bandhan") {
                return (
                  <RakhiSetsMenu key={item.href} active={isRakhiSetsActive || active} />
                );
              }
              if (item.href === "/valentines-day-gifts-to-usa") {
                return <ValentinesMenu key={item.href} active={active} />;
              }
              return (
                <Link key={item.href} href={item.href} className={linkClass}>
                  {item.label}
                </Link>
              );
            })}
            <CitiesMenu />
          </div>
        </div>
      </nav>

      {/* Mobile slide-out menu */}
      {menuOpen && (
        <>
          <button
            type="button"
            className="md:hidden fixed inset-0 bg-black/40 z-40"
            aria-label="Close menu"
            onClick={closeMenu}
          />
          <aside className="md:hidden fixed top-0 left-0 bottom-0 w-[min(85vw,320px)] z-50 bg-white shadow-xl flex flex-col">
            <div className="flex items-center justify-between px-4 py-4 border-b border-slate-100">
              <span className="font-semibold text-primary">Menu</span>
              <button
                type="button"
                className="p-1 text-slate-500 hover:text-nav"
                aria-label="Close menu"
                onClick={closeMenu}
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
              {navItems.map((item) => {
                if (item.href === "/") {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={closeMenu}
                      className={`block rounded-lg px-4 py-3 text-sm font-semibold ${
                        isActive(item.href)
                          ? "bg-nav text-white"
                          : "text-primary hover:bg-blue-50 hover:text-nav"
                      }`}
                    >
                      {item.label}
                    </Link>
                  );
                }
                if (item.href === "/raksha-bandhan") {
                  return (
                    <div key={item.href}>
                      <button
                        type="button"
                        onClick={() => setRakhiSetsOpen((v) => !v)}
                        aria-expanded={rakhiSetsOpen}
                        className={`w-full flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold ${
                          isRakhiSetsActive || isActive(item.href) || rakhiSetsOpen
                            ? "bg-nav text-white"
                            : "text-primary hover:bg-blue-50 hover:text-nav"
                        }`}
                      >
                        {rakhiSetsMenu.label}
                        <span className={`text-xs transition-transform ${rakhiSetsOpen ? "rotate-180" : ""}`}>
                          ▼
                        </span>
                      </button>
                      {rakhiSetsOpen && (
                        <div className="mt-1 ml-2 border-l-2 border-slate-100 pl-2 space-y-1">
                          {rakhiSetsMenu.items.map((setItem) => (
                            <Link
                              key={setItem.category}
                              href={setItem.href}
                              onClick={closeMenu}
                              className={`block rounded-lg px-4 py-2.5 text-sm ${
                                isActive(setItem.href, setItem.category)
                                  ? "bg-blue-50 text-nav font-semibold"
                                  : "text-slate-700 hover:bg-blue-50 hover:text-nav"
                              }`}
                            >
                              {setItem.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                if (item.href === "/valentines-day-gifts-to-usa") {
                  return (
                    <div key={item.href}>
                      <button
                        type="button"
                        onClick={() => setValentinesOpen((v) => !v)}
                        aria-expanded={valentinesOpen}
                        className={`w-full flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold ${
                          isActive(item.href) || valentinesOpen
                            ? "bg-nav text-white"
                            : "text-primary hover:bg-blue-50 hover:text-nav"
                        }`}
                      >
                        Valentine's
                        <span className={`text-xs transition-transform ${valentinesOpen ? "rotate-180" : ""}`}>▼</span>
                      </button>
                      {valentinesOpen && (
                        <div className="mt-1 ml-2 border-l-2 border-slate-100 pl-2 space-y-1">
                          {valentinesWeek.map((day) => (
                            <Link
                              key={day.id}
                              href={valentinesWeekHref(day.id)}
                              onClick={closeMenu}
                              className="block rounded-lg px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-nav"
                            >
                              {day.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    className={`block rounded-lg px-4 py-3 text-sm font-semibold ${
                      isActive(item.href)
                        ? "bg-nav text-white"
                        : "text-primary hover:bg-blue-50 hover:text-nav"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}

              <div>
                <button
                  type="button"
                  onClick={() => setCitiesOpen((v) => !v)}
                  className={`w-full flex items-center justify-between rounded-lg px-4 py-3 text-sm font-semibold ${
                    citiesOpen ? "bg-nav text-white" : "text-primary hover:bg-blue-50 hover:text-nav"
                  }`}
                >
                  Location
                  <span className={`text-xs transition-transform ${citiesOpen ? "rotate-180" : ""}`}>▼</span>
                </button>
                {citiesOpen && (
                  <div className="mt-1 ml-2 border-l-2 border-slate-100 pl-2 space-y-1">
                    {locationMenuLinks().map((c) => (
                      <Link
                        key={c.slug}
                        href={cityNavHref(c)}
                        onClick={closeMenu}
                        className="block rounded-lg px-4 py-2.5 text-sm text-slate-700 hover:bg-blue-50 hover:text-nav"
                      >
                        {cityNavMenuLabel(c)}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 px-1 pb-2">
                <button
                  type="button"
                  className="rounded-lg bg-primary px-3 py-3 text-sm font-semibold text-white"
                  onClick={() => {
                    closeMenu();
                    window.dispatchEvent(new Event("usarakhi-open-chat"));
                  }}
                >
                  Chat
                </button>
                <a
                  href={whatsappChatUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMenu}
                  className="rounded-lg bg-[#25D366] px-3 py-3 text-center text-sm font-semibold text-white"
                >
                  WhatsApp
                </a>
              </div>
            </nav>
          </aside>
        </>
      )}
    </header>
  );
}

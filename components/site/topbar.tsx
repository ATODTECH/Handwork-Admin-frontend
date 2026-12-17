"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { ChevronDown, ChevronUp, LogOut, Menu, UserRound, X } from "lucide-react"
import { LogoWordmark } from "@/components/logo"
import { Button } from "@/components/ui/button"
import { useAccountProfile, useSignOut } from "@/hooks/site/use-auth"
import { authDialog, useAuthDialog } from "@/hooks/site/use-auth-dialog"
import { ACCOUNT_ROUTES, accountArea } from "@/lib/routes"
import { CATEGORY_LINKS } from "@/modules/site/categories-details/data"
import { DropdownButton, DropdownRegister } from "./dropdown"
import { DialogRegister } from "./dialog-register"
import { LoginFormField, RegisterFormField } from "./form/field-form"

const links = [
  { title: "About Us", route: "/about-us" },
  { title: "Contact Us", route: "/contact" },
  { title: "FAQs", route: "/faq" },
]

export const TopBar = () => {
  const pathname = usePathname()
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [hasScrolled, setHasScrolled] = useState(false)
  // Shared, so the hero's buttons can open the same dialogs
  const dialog = useAuthDialog()
  const profile = useAccountProfile()
  const signOut = useSignOut()
  const isRegisteringUser = dialog.role === "USER"

  // From the dropdowns: "login" with any mode, or "register" with "Become a User" / "Become a Professional"
  const handleDialog = (val: string, mode?: string) => {
    if (val === "register") authDialog.register(mode === "Become a User" ? "USER" : "ARTISAN")
    else authDialog.login()
  }
  // Inside the dialogs: switching between them keeps where to land afterwards
  const switchDialog = (val: string, mode?: string) =>
    val === "register" ? authDialog.switchTo("register", mode === "Become a User" ? "USER" : "ARTISAN") : authDialog.switchTo("login")
  // category detail pages have no dark hero behind the bar, so it starts solid
  const isSolid = pathname.startsWith("/categories/")
  const isCategories = pathname.startsWith("/categories")

  useEffect(() => {
    const handleScroll = () => {
      // Compares scroll position to the full viewport height
      setIsScrolled(window.scrollY >= window.innerHeight)
      // blur + shadow kick in as soon as the page leaves the top
      setHasScrolled(window.scrollY > 0)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const closeDrawer = () => setDrawerOpen(false)

  const desktopLinkClass = (active: boolean) =>
    active ? "text-secondary-orange font-bold" : ""

  return (
    <>
      <header id="topbar" className={`fixed top-0 inset-x-0 mx-auto max-w-[1920px] py-3 px-4 sm:px-16 xl:px-28 z-20 transition-[box-shadow,backdrop-filter] duration-300 ${hasScrolled ? "backdrop-blur-[6px] shadow-md" : isSolid ? "shadow-md" : ""} ${isScrolled ? "bg-secondary-blue" : isSolid ? "bg-primary-white" : ""}`}>
        <nav className="flex flex-row w-full items-center justify-between">
          <Link href="/" className="outline-0" aria-label="Handwork Expert home">
            <LogoWordmark className={`h-10 ${isSolid && !isScrolled ? "text-secondary-blue" : "text-white"}`} />
          </Link>
          {/* Desktop nav */}
          <div className={`hidden lg:flex items-center text-sm font-medium gap-8 ${isSolid && !isScrolled ? "text-gray-900" : "text-primary-white"}`}>
            <Link href="/" className={desktopLinkClass(pathname === "/")}>Home</Link>
            <Link href="/categories" className={`flex items-center gap-1 ${desktopLinkClass(isCategories)}`}>
              <span>Categories</span>
            </Link>
            {links.map((link) =>
              <Link key={link.route} href={link.route} className={desktopLinkClass(pathname === link.route)}>{link.title}</Link>
            )}
          </div>
          {profile ? (
            <div className="hidden lg:flex items-center gap-2">
              <Button
                variant="secondary"
                render={<Link href={ACCOUNT_ROUTES.dashboard} />}
                nativeButton={false}
                className="h-8 py-2 px-2.5 text-hw-grey-text-900"
              >
                <UserRound />
                <span className="max-w-40 truncate">{profile.name || "My account"}</span>
              </Button>
              <Button
                variant="ghost"
                onClick={signOut}
                className={`h-8 py-2 px-2.5 ${isSolid && !isScrolled ? "text-gray-900" : "text-primary-white hover:text-hw-grey-text-900"}`}
              >
                <LogOut />
                <span>Sign out</span>
              </Button>
            </div>
          ) : (
          <div className="hidden lg:flex items-center gap-2">
            <DropdownRegister
              action="login"
              content={["As a Professional", "As a User"]}
              button={<DropdownButton title="Log In" className="text-hw-base-white bg-transparent " />}
              className="min-w-38"
              // format action & content[x]
              onclick={(val, mode)=> handleDialog(val, mode)}
            />
            <DropdownRegister
              action="register"
              content={["Become a Professional", "Become a User"]}
              button={<DropdownButton title="Sign up" className="text-hw-grey-text-900" />}
              // format action & content[x]
              onclick={(val, mode)=> handleDialog(val, mode)}
            />
          </div>
          )}

          {/* Mobile hamburger menu */}
          <button
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
            className={`flex lg:hidden ml-2 ${isScrolled ? "text-primary-white" : "text-primary-text"}`}
          >
            <Menu />
          </button>
        </nav>
      </header>

      {/* Dialog Login */}
      <DialogRegister
        title={"Welcome Back"}
        desc={"Enter your email and password to access your account"}
        open={dialog.open === "login"}
        onOpenChange={(isOpen) => !isOpen && authDialog.close()}
        content={<LoginFormField onclick={switchDialog} />}
      />

      {/* Dialog Register */}
      <DialogRegister
        title={`Join As A ${isRegisteringUser ? 'User': 'Professional'}`}
        desc={`Registration for ${isRegisteringUser ? 'Customer': 'Artisan'}`}
        open={dialog.open === "register"}
        onOpenChange={(isOpen) => !isOpen && authDialog.close()}
        content={<RegisterFormField role={dialog.role} onLogin={() => authDialog.switchTo("login", dialog.role, dialog.next ?? accountArea(dialog.role))} />}
      />

      {/* Mobile drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true">
          <div className="absolute inset-0 bg-black/50" onClick={closeDrawer} />
          <div className="relative h-full w-fit min-w-70 flex flex-col gap-2 bg-primary-white shadow-xl overflow-y-auto">
            <div className="flex justify-between items-center p-4 bg-secondary-blue">
              <Link href="/" onClick={closeDrawer} aria-label="Handwork Expert home">
                <LogoWordmark className="h-10 text-white" />
              </Link>
              <button
                onClick={closeDrawer}
                aria-label="Close menu"
                className="text-primary-white cursor-pointer">
                <X />
              </button>
            </div>
            <ul className="flex flex-col">
              <li>
                <Link
                  href="/"
                  onClick={closeDrawer}
                  className={`flex px-4 py-2 ${pathname === "/" ? "text-secondary-orange" : "text-primary-text"}`}
                >
                  Home
                </Link>
              </li>

              <li>
                <button
                  onClick={() => setServicesOpen(!servicesOpen)}
                  className={`flex justify-between items-center w-full px-4 py-2 cursor-pointer text-left ${isCategories ? "text-secondary-orange" : "text-primary-text"}`}
                >
                  <span>Categories</span>
                  {servicesOpen ? <ChevronUp /> : <ChevronDown />}
                </button>
              </li>

              {servicesOpen && (
                <ul>
                  {CATEGORY_LINKS.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`/categories/${service.id}`}
                        onClick={closeDrawer}
                        className="flex pl-8 py-2 text-[0.9rem] text-primary-text"
                      >
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}

              {links.map((item) => (
                <li key={item.route}>
                  <Link
                    href={item.route}
                    onClick={closeDrawer}
                    className={`flex px-4 py-2 ${pathname === item.route ? "text-secondary-orange" : "text-primary-text"}`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="flex flex-col gap-2 border-t border-hw-grey-200 p-4">
              {profile ? (
                <>
                  <Link
                    href={ACCOUNT_ROUTES.dashboard}
                    onClick={closeDrawer}
                    className="flex items-center gap-2 py-2 text-primary-text"
                  >
                    <UserRound className="h-4 w-4" />
                    {profile.name || "My account"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => { closeDrawer(); signOut() }}
                    className="flex items-center gap-2 py-2 text-left text-primary-text cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <button type="button" onClick={() => { closeDrawer(); authDialog.login() }} className="py-2 text-left text-primary-text cursor-pointer">Log In</button>
                  <button type="button" onClick={() => { closeDrawer(); authDialog.register("USER") }} className="py-2 text-left text-primary-text cursor-pointer">Sign up as a User</button>
                  <button type="button" onClick={() => { closeDrawer(); authDialog.register("ARTISAN") }} className="py-2 text-left text-primary-text cursor-pointer">Become a Professional</button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}

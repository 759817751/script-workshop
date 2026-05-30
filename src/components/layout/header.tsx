"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu } from "lucide-react"
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet"
import {
  Home,
  FileText,
  RefreshCw,
  LayoutTemplate,
  Workflow,
} from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "工作台", icon: Home },
  { href: "/scripts", label: "脚本管理", icon: FileText },
  { href: "/convert", label: "智能转换", icon: RefreshCw },
  { href: "/templates", label: "案例模板", icon: LayoutTemplate },
  { href: "/workflow", label: "工作流程", icon: Workflow },
]

export function Header() {
  const pathname = usePathname()

  return (
    <header className="md:hidden flex items-center justify-between border-b px-4 h-14">
      <Link href="/" className="font-bold text-lg">
        剧本工坊
      </Link>
      <Sheet>
        <SheetTrigger className="inline-flex items-center justify-center rounded-md h-9 w-9 hover:bg-muted">
          <Menu className="h-5 w-5" />
        </SheetTrigger>
        <SheetContent side="left" className="w-60 p-0">
          <SheetTitle className="p-4 border-b font-bold">剧本工坊</SheetTitle>
          <nav className="p-3 space-y-1">
            {navItems.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href))
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <item.icon className="h-4 w-4" />
                  {item.label}
                </Link>
              )
            })}
          </nav>
        </SheetContent>
      </Sheet>
    </header>
  )
}

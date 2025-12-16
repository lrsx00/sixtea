import type { ReactNode } from "react";
import Link from "next/link";
import { Globe2, ImageIcon, LayoutDashboard, LogOut, Menu } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItemClass =
  "flex items-center gap-2 rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground transition-colors";

function SidebarNav() {
  return (
    <nav className="flex-1 px-2 py-4 space-y-1">
      <Link href="/admin" className={navItemClass}>
        <LayoutDashboard className="h-4 w-4" />
        <span>仪表盘</span>
      </Link>
      <Link href="/admin/sites" className={navItemClass}>
        <Globe2 className="h-4 w-4" />
        <span>站点管理</span>
      </Link>
      <Link href="/admin/media" className={navItemClass}>
        <ImageIcon className="h-4 w-4" />
        <span>媒体库</span>
      </Link>
    </nav>
  );
}

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground md:flex-row">
      {/* 移动端顶部导航栏 */}
      <header className="flex h-14 items-center justify-between border-b px-4 md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" aria-label="打开菜单">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent>
            <SheetHeader>
              <SheetTitle>SixTea Admin</SheetTitle>
              <SheetDescription className="sr-only">移动端管理导航</SheetDescription>
            </SheetHeader>
            <SidebarNav />
          </SheetContent>
        </Sheet>
        <span className="font-semibold text-base">Admin 控制台</span>
        <form action={logoutAction}>
          <Button variant="ghost" size="icon" aria-label="退出登录">
            <LogOut className="h-5 w-5" />
          </Button>
        </form>
      </header>

      {/* 桌面端侧边栏 */}
      <aside className="hidden h-screen w-64 flex-col border-r bg-card md:flex">
        <div className="px-4 py-4 border-b">
          <span className="font-semibold text-lg">Admin 控制台</span>
        </div>
        <SidebarNav />
        <form action={logoutAction} className="p-4 border-t">
          <Button
            type="submit"
            variant="outline"
            size="sm"
            className="w-full justify-start gap-2"
          >
            <LogOut className="h-4 w-4" />
            <span>退出登录</span>
          </Button>
        </form>
      </aside>

      {/* 主内容区域 */}
      <main className="flex-1 p-4 md:p-6">{children}</main>
    </div>
  );
}


'use client';
import type { ReactNode } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { BotMessageSquare, FileText, Home } from 'lucide-react';

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();

  const menuItems = [
    { href: '/admin', label: 'Analytics', icon: <BotMessageSquare /> },
    { href: '/admin/content', label: 'Content', icon: <FileText /> },
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="font-mono text-lg font-bold text-center text-glow">
            ADMIN_PANEL
          </div>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {menuItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} className="w-full">
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    className="w-full"
                  >
                    {item.icon}
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <div className="p-4 sm:p-6 lg:p-8">
          <header className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-primary text-glow">
              {menuItems.find(item => item.href === pathname)?.label || 'Admin Panel'}
            </h1>
            <Button variant="outline" asChild>
                <Link href="/"> <Home className="mr-2 h-4 w-4"/> Back to Site</Link>
            </Button>
          </header>
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  );
}

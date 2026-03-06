"use client";

import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bell, BookOpen, Search, User, Zap } from "lucide-react"; // Ajout de Zap
import { ModeToggle } from "@/components/mode-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SheetMenu } from "@/components/admin-panel/sheet-menu";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 w-full bg-background/95 shadow backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-14 items-center px-4">
        {/* Logo et menu principal */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-teal-500 to-cyan-500 p-2 text-white">
            <Zap className="w-full h-full" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground">Living Lab</h1>
            <p className="text-xs text-muted-foreground">
              Plateforme d'exploration participative
            </p>
          </div>
        </div>

        {/* Barre de recherche */}
        <div className="flex items-center w-full max-w-sm mx-auto">
          <div className="relative w-full">
            <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search..." className="w-full pl-8 bg-gray-200" />
          </div>
        </div>

        {/* Actions utilisateur */}
        <div className="flex items-center space-x-4 ml-auto">
          <ModeToggle />
          <Button variant="ghost" size="icon">
            <Bell className="h-5 w-5 text-muted-foreground" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="rounded-full">
                <User className="h-5 w-5 text-muted-foreground" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem>Profile</DropdownMenuItem>
              <DropdownMenuItem>Settings</DropdownMenuItem>
              <DropdownMenuItem>Logout</DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
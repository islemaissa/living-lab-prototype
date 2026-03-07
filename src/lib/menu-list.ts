import {
  Users,
  GraduationCap,
  Calendar,
  Clipboard,
  Settings,
  LayoutGrid,
  LucideIcon,
  LogOut,
} from "lucide-react";

type Submenu = {
  href: string;
  label: string;
};

type Menu = {
  href: string;
  label: string;
  active: boolean;
  icon: LucideIcon;
  submenus: Submenu[];
};

type Group = {
  groupLabel: string;
  menus: Menu[];
};

export function getMenuList(pathname: string): Group[] {
  return [
    {
      groupLabel: "",
      menus: [
        {
          href: "/dashboard",
          label: "Dashboard",
          active: pathname.includes("/dashboard"),
          icon: LayoutGrid,
          submenus: [],
        },
      ],
    },
    {
      groupLabel: "",
      menus: [
        {
          href: "/exploration",
          label: "Exploration",
          active: pathname.includes("/exploration"),
          icon: Calendar,
          submenus: [],
        },
        {
          href: "/ideation",
          label: "Ideation collaboratif",
          active: pathname.includes("/CoDefinition"),
          icon: Clipboard,
          submenus: [],
        },
        {
          href: "/brainstorming",
          label: "Idéation",
          active: pathname.includes("/brainstorming"),
          icon: Users,
          submenus: [],
        },
        {
          href: "/co-conception",
          label: "Co-conception",
          active: pathname.includes("/co-conception"),
          icon: GraduationCap,
          submenus: [
          ],
        },
        {
          href: "#",
          label: "Évaluation",
          active: pathname.includes("/evaluation"),
          icon: GraduationCap,
          submenus: [],
        },
      ],
    },
    {
      groupLabel: "",
      menus: [
        {
          href: "/settings",
          label: "Paramètres",
          active: pathname.includes("/settings"),
          icon: Settings,
          submenus: [],
        },
        {
          href: "/logout",
          label: "Logout",
          active: pathname.includes("/logout"),
          icon: LogOut,
          submenus: [],
        },
      ],
    },
  ];
}
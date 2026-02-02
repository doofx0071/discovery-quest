import {
  LayoutDashboard,
  FolderKanban,
  FileText,
  History,
  Settings,
  LucideIcon
} from "lucide-react";

type Submenu = {
  href: string;
  label: string;
  active?: boolean;
};

type Menu = {
  href: string;
  label: string;
  active?: boolean;
  icon: LucideIcon;
  submenus?: Submenu[];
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
          href: "/",
          label: "Dashboard",
          icon: LayoutDashboard,
          submenus: []
        }
      ]
    },
    {
      groupLabel: "Content",
      menus: [
        {
          href: "/projects",
          label: "Projects",
          icon: FolderKanban,
          submenus: []
        },
        {
          href: "/documents",
          label: "Documents",
          icon: FileText,
          submenus: []
        },
        {
          href: "/history",
          label: "History",
          icon: History,
          submenus: []
        }
      ]
    },
    {
      groupLabel: "Settings",
      menus: [
        {
          href: "/settings",
          label: "Settings",
          icon: Settings,
          submenus: []
        }
      ]
    }
  ];
}

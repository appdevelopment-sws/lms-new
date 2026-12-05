"use client";
import React, { useEffect, useState } from "react";
import {
  Home,
  ShoppingBag,
  Package,
  Users,
  Banknote,
  Section,
  SeparatorVertical,
  Menu,
  X,
  LogOut,
  PackagePlusIcon,
  Video,
  PaintBucket,
  Pen,
  Camera,
  Star,
  ChartNoAxesGanttIcon,
  ChevronDown,
  Coins,
  PersonStanding,
  HeartHandshake,
  User,
  Settings,
  Briefcase,
  BookOpen,
  PhoneCall,
  LayoutTemplate,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/lib/store/features/authSlice";
// import { logout } from "@/app/lib/store/features/authSlice"; // make sure path is correct

// menuItems can contain children for collapsible menus
const menuItems = [
  { name: "Dashboard", icon: Home, href: "/admin/dashboard" },
  {
    name: "Courses",
    icon: Package,
    children: [
      { name: "All Courses", href: "/admin/dashboard/courses/my-courses" },
      {
        name: "Add Course",
        href: "/admin/dashboard/courses/add-course",
      },
    ],
  },
  // { name: "Total Sales", icon: Coins, href: "/admin/dashboard/earning" },
  {
    name: "Users",
    icon: Package,
    children: [
      { name: "All Users", href: "/admin/dashboard/users" },
      {
        name: "Create Users",
        href: "/admin/dashboard/users/add-user",
      },
    ],
  },

  // { name: "Student Details", icon: HeartHandshake, href: "/admin/dashboard/students_details" },
  { name: "Callbacks", icon: PhoneCall, href: "/admin/dashboard/callbacks" },
  // { name: "Careers", icon: Briefcase, href: "/admin/dashboard/careers" },
  { name: "Support", icon: HeartHandshake, href: "/admin/dashboard/support" },
  { name: "Categories", icon: Coins, href: "/admin/dashboard/categories" },
  { name: "Blogs", icon: BookOpen, href: "/admin/dashboard/blogs" },
  { name: "Banners", icon: LayoutTemplate, href: "/admin/dashboard/banners" },
  { name: "Gallery", icon: Camera, href: "/admin/dashboard/gallery" },
  { name: "Settings", icon: Settings, href: "/admin/dashboard/settings" },

  // {<HeartHandshake />
  //   name: "Orders",
  //   icon: ShoppingBag,
  //   children: [
  //     { name: "All Orders", href: "/admin/orders" },
  //     { name: "Refunds", href: "/admin/orders/refunds" },
  //   ],
  // },
  // { name: "Users", icon: Users, href: "/admin/users" },
  {
    name: "Logout",
    icon: LogOut,
    href: "/authentication/login",
    isLogout: true,
  },
];

export default function AdminSidebar() {
  const [open, setOpen] = useState(true);
  const [openMenus, setOpenMenus] = useState([]); // track collapsible menus
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const { settings } = useSelector((state) => state.appSettings);

  const isLinkActive = (href) => {
    if (!href || !pathname) return false;
    if (href === "/admin/dashboard") {
      return pathname === "/admin/dashboard";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    const activeParents = menuItems
      .filter((item) => item.children?.some((sub) => isLinkActive(sub.href)))
      .map((item) => item.name);
    if (activeParents.length > 0) {
      setOpenMenus((prev) => Array.from(new Set([...prev, ...activeParents])));
    }
  }, [pathname]);

  // ✅ Logout handler
  const handleLogout = async () => {
    try {
      await dispatch(logout());
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const toggleMenu = (name) => {
    setOpenMenus((prev) =>
      prev.includes(name) ? prev.filter((m) => m !== name) : [...prev, name]
    );
  };

  return (
    <aside className="h-full shrink-0 flex text-gray-100 z-30">
      <div
        className={`${
          open ? "w-64" : "w-20"
        } bg-primary p-4 pt-6 relative duration-300 flex flex-col h-full`}
      >
        {/* Toggle Sidebar */}
        <button
          onClick={() => setOpen(!open)}
          className="absolute -right-3 top-8 z-40 w-7 h-7 bg-gray-800 border border-gray-700 rounded-full flex items-center justify-center cursor-pointer"
        >
          {open ? <X size={16} /> : <Menu size={16} />}
        </button>

        {/* Logo */}
        <h1
          className={`text-xl font-bold mb-6 text-center transition-all shrink-0 ${
            !open && "scale-0 h-0 mb-0 overflow-hidden"
          }`}
        >
          {settings?.platformName} ADMIN
        </h1>

        {/* Menu Items */}
        <ul className="sidebar-scrollbar flex-1 overflow-y-auto space-y-1.5 text-base pr-1">
          {menuItems.map((item, idx) => (
            <li key={idx}>
              {item.isLogout ? (
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-3 p-4 rounded-md hover:bg-gray-800 transition text-left"
                >
                  <item.icon size={20} />
                  <span
                    className={`${!open && "hidden"} origin-left duration-200`}
                  >
                    {item.name}
                  </span>
                </button>
              ) : item.children ? (
                <div>
                  <button
                    onClick={() => toggleMenu(item.name)}
                    className={`flex w-full items-center justify-between p-4 rounded-md transition ${
                      item.children.some((sub) => isLinkActive(sub.href))
                        ? "bg-white/15 text-white font-semibold"
                        : "hover:bg-white/10"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon size={20} />
                      <span
                        className={`${
                          !open && "hidden"
                        } origin-left duration-200`}
                      >
                        {item.name}
                      </span>
                    </div>
                    {open && (
                      <ChevronDown
                        size={16}
                        className={`transition-transform ${
                          openMenus.includes(item.name) ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </button>
                  {openMenus.includes(item.name) && open && (
                    <ul className="ml-8 mt-1 space-y-1">
                      {item.children.map((sub, subIdx) => {
                        const subActive = isLinkActive(sub.href);
                        return (
                          <li key={subIdx}>
                            <Link
                              href={sub.href}
                              className={`flex items-center gap-2 px-4 py-3 rounded-md transition text-base ${
                                subActive
                                  ? "bg-white text-primary font-semibold shadow-sm"
                                  : "hover:bg-white/10 text-gray-100"
                              }`}
                            >
                              <span>{sub.name}</span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              ) : (
                <Link
                  href={item.href}
                  className={`flex items-center gap-3 p-4 rounded-md transition ${
                    isLinkActive(item.href)
                      ? "bg-white text-primary font-semibold shadow-sm"
                      : "hover:bg-white/10"
                  }`}
                >
                  <item.icon size={20} />
                  <span
                    className={`${!open && "hidden"} origin-left duration-200`}
                  >
                    {item.name}
                  </span>
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}

import React from "react";
import {
  motion,
  LayoutGroup,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Search,
  CirclePlus,
  Sparkles,
  BookOpen,
  Settings,
  ListTodo,
  ArrowRight,
  LogOut,
} from "lucide-react";
import { SidebarToggleIcon } from "../icons/SidebarToggle";
import {
  easings,
  springGentle,
  reducedMotion as reduced,
} from "../../utils/animations";

export function Sidebar({ isOpen, onToggle, isDesktop }) {
  const menuItems = [
    { icon: Search, label: "Search", active: false },
    { icon: CirclePlus, label: "New Invoice", active: true },
    { icon: Sparkles, label: "Jinna", active: false },
    { icon: BookOpen, label: "My Invoices", active: false },
    { icon: Settings, label: "Settings", active: false },
  ];

  const [activeLabel, setActiveLabel] = React.useState("New Invoice");

  const prefersReducedMotion = useReducedMotion();

  // Expanded/collapsed widths (desktop)
  const EXPANDED_WIDTH = 280;
  const COLLAPSED_WIDTH = 64;
  const isCollapsed = isDesktop && !isOpen;

  const sidebarTransition = {
    duration: 0.25,
    ease: easings.easeOutCubic,
  };

  const showSidebar = isDesktop ? true : isOpen;

  return (
    <AnimatePresence initial={false}>
      {showSidebar && (
        <motion.aside
          key="sidebar"
          initial={
            prefersReducedMotion
              ? reduced.initial
              : isDesktop
              ? { opacity: 0, width: EXPANDED_WIDTH }
              : { opacity: 0, x: -16 }
          }
          animate={
            prefersReducedMotion
              ? reduced.animate
              : isDesktop
              ? {
                  opacity: 1,
                  width: isCollapsed ? COLLAPSED_WIDTH : EXPANDED_WIDTH,
                }
              : { opacity: 1, x: 0 }
          }
          exit={
            prefersReducedMotion
              ? reduced.exit
              : isDesktop
              ? { opacity: 0, width: COLLAPSED_WIDTH }
              : { opacity: 0, x: -16 }
          }
          transition={
            prefersReducedMotion ? reduced.transition : sidebarTransition
          }
          className={`border-r border-gray-200 bg-white h-screen ${
            isDesktop ? "relative" : "fixed inset-y-0 left-0 z-50"
          }`}
        >
          <div className="flex flex-col h-full px-4">
            {/* Header: workspace + toggle */}
            <div
              className={
                isCollapsed
                  ? "flex flex-col items-center gap-3 py-4"
                  : "flex items-center justify-between gap-2 py-4"
              }
            >
              <div
                className={
                  isCollapsed
                    ? "flex flex-col items-center gap-2"
                    : "flex items-center gap-2"
                }
              >
                <div className="w-7 h-7 bg-amber-400 rounded-full" />
                {!isCollapsed && (
                  <motion.span
                    className="font-medium text-gray-900 whitespace-nowrap"
                    animate={{ opacity: isCollapsed ? 0 : 1 }}
                    transition={{ duration: 0.18, ease: easings.easeOutCubic }}
                  >
                    Alex's Workspace
                  </motion.span>
                )}
              </div>
              <motion.button
                type="button"
                onClick={onToggle}
                aria-label={isOpen ? "Collapse sidebar" : "Expand sidebar"}
                className={
                  isCollapsed
                    ? "rounded-full p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                    : "rounded-full p-1.5 text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                }
                animate={
                  prefersReducedMotion
                    ? { rotate: 0 }
                    : { rotate: isOpen ? 0 : 180 }
                }
                transition={springGentle}
              >
                <SidebarToggleIcon className="w-5 h-5" />
              </motion.button>
            </div>

            {/* Navigation */}
            <nav className="flex-1 py-4">
              <LayoutGroup>
                <div className="space-y-1">
                  {menuItems.map((item) => {
                    const isActive = activeLabel === item.label;
                    const Icon = item.icon;
                    return (
                      <motion.button
                        key={item.label}
                        type="button"
                        onClick={() => setActiveLabel(item.label)}
                        className={`relative w-full flex items-center ${
                          isCollapsed ? "justify-center" : "justify-start gap-3"
                        } py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
                          isActive
                            ? "text-gray-900"
                            : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
                        }`}
                        whileHover={
                          prefersReducedMotion ? undefined : { scale: 1.01 }
                        }
                        transition={springGentle}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="sidebar-active-bg"
                            className="absolute inset-0 rounded-lg bg-gray-100"
                            transition={springGentle}
                          />
                        )}
                        <span className="relative z-10 flex items-center justify-center">
                          <Icon size={18} strokeWidth={1.5} />
                          {!isCollapsed && (
                            <motion.span
                              className="ml-3"
                              animate={{ opacity: isCollapsed ? 0 : 1 }}
                              transition={{
                                duration: 0.18,
                                ease: easings.easeOutCubic,
                              }}
                            >
                              {item.label}
                            </motion.span>
                          )}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </nav>

            {/* Bottom section */}
            <div className="pt-4 pb-4 border-t border-gray-200">
              {/* Onboarding card */}
              {!isCollapsed && (
                <div className="bg-neutral-200 rounded-xl p-2 mb-4">
                  {/* Inner white card */}
                  <div className="bg-white border border-gray-100 rounded-lg p-3 mb-3">
                    {/* Icon */}
                    <div className="mb-2">
                      <ListTodo
                        size={18}
                        strokeWidth={1.5}
                        className="text-gray-400"
                      />
                    </div>

                    {/* Description */}
                    <p className="text-sm font-medium text-gray-900 mb-3">
                      Complete the remaining steps in the checklist to get
                      started
                    </p>

                    {/* Progress bar */}
                    <div className="w-full h-1.5 bg-gray-100 rounded-full">
                      <div className="h-1.5 bg-gray-900 rounded-full w-1/3" />
                    </div>
                  </div>

                  {/* Button - outside inner card */}
                  <button className="flex items-center justify-between w-full text-sm font-medium text-gray-900 hover:text-gray-600 transition-colors duration-200">
                    <span>Get started</span>
                    <ArrowRight size={16} strokeWidth={1.5} />
                  </button>
                </div>
              )}

              {/* User section */}
              {isCollapsed ? (
                <div className="flex items-center justify-center">
                  <div className="w-8 h-8 bg-amber-400 rounded-full" />
                </div>
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-amber-400 rounded-full" />
                    <div className="flex-1">
                      <div className="text-sm font-medium text-gray-900">
                        Alex Yeskolov
                      </div>
                      <div className="text-xs text-gray-500">
                        alexyeskolov@gmail.com
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="text-gray-400 hover:text-gray-700 transition-colors duration-200"
                  >
                    <LogOut size={16} strokeWidth={1.5} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

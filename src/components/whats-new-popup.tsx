"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Sparkles,
  X,
  Bot,
  Layers,
  ShieldCheck,
  ArrowRight,
  Zap,
} from "lucide-react";

interface UpdateItem {
  id: number;
  date: string;
  category: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ size?: number; className?: string }>;
  color: "emerald" | "blue" | "purple" | "orange";
  tag: string;
}

const updates: UpdateItem[] = [
  {
    id: 1,
    date: "DEC 21, 2026",
    category: "UI/UX",
    title: "Project Cards & New Projects",
    description:
      "Redesigned dark project cards with clean typography, full detail pages, and added VEDA Resume, Veda-Agent, and Card Portfolio.",
    icon: Layers,
    color: "orange",
    tag: "Featured",
  },
  {
    id: 2,
    date: "DEC 21, 2026",
    category: "NEW FEATURE",
    title: "Toast & Bento Grid What's New",
    description:
      "Upgraded release notifications into a non-blocking top-right toast with an expandable Bento Grid.",
    icon: Sparkles,
    color: "emerald",
    tag: "Updated",
  },
  {
    id: 3,
    date: "NOV 01, 2026",
    category: "AI ENGINE",
    title: "Dual AI Runner & Secure Storage",
    description:
      "Tab-isolated sessionStorage with 30-min timeout and high-availability dual LLM pipeline.",
    icon: Bot,
    color: "blue",
    tag: "Improved",
  },
];

const colors = {
  emerald: {
    icon: "text-[#00D9A5]",
    iconBg: "bg-[#00D9A5]/10",
    iconBorder: "border-[#00D9A5]/25",
    dot: "bg-[#00D9A5]",
    badge: "text-[#00D9A5] bg-[#00D9A5]/10 border-[#00D9A5]/25",
    hoverBorder: "hover:border-[#00D9A5]/45 hover:shadow-[0_0_24px_-6px_rgba(0,217,165,0.25)]",
  },
  blue: {
    icon: "text-blue-400",
    iconBg: "bg-blue-400/10",
    iconBorder: "border-blue-400/25",
    dot: "bg-blue-400",
    badge: "text-blue-400 bg-blue-400/10 border-blue-400/25",
    hoverBorder: "hover:border-blue-400/45 hover:shadow-[0_0_24px_-6px_rgba(96,165,250,0.25)]",
  },
  purple: {
    icon: "text-purple-400",
    iconBg: "bg-purple-400/10",
    iconBorder: "border-purple-400/25",
    dot: "bg-purple-400",
    badge: "text-purple-400 bg-purple-400/10 border-purple-400/25",
    hoverBorder: "hover:border-purple-400/45 hover:shadow-[0_0_24px_-6px_rgba(192,132,252,0.25)]",
  },
  orange: {
    icon: "text-orange-400",
    iconBg: "bg-orange-400/10",
    iconBorder: "border-orange-400/25",
    dot: "bg-orange-400",
    badge: "text-orange-400 bg-orange-400/10 border-orange-400/25",
    hoverBorder: "hover:border-orange-400/45 hover:shadow-[0_0_24px_-6px_rgba(251,146,60,0.25)]",
  },
};

type ViewState = "toast" | "bento" | "minimized";

const TOAST_DURATION_MS = 6000;

export function WhatsNewPopup() {
  const [viewState, setViewState] = useState<ViewState>("toast");
  const [progress, setProgress] = useState(100);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-dismiss toast after 6 seconds with smooth countdown progress
  useEffect(() => {
    if (viewState !== "toast") return;

    const intervalMs = 50;
    const step = (intervalMs / TOAST_DURATION_MS) * 100;

    const timer = setInterval(() => {
      if (isPaused) return;
      setProgress((prev) => {
        if (prev <= step) {
          clearInterval(timer);
          setViewState("minimized");
          return 0;
        }
        return prev - step;
      });
    }, intervalMs);

    return () => clearInterval(timer);
  }, [viewState, isPaused]);

  // Escape key to close Bento Grid or dismiss Toast
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && (viewState === "bento" || viewState === "toast")) {
        setViewState("minimized");
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [viewState]);

  const handleOpenBento = () => {
    setViewState("bento");
  };

  const handleClose = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setViewState("minimized");
  };

  return (
    <>
      {/* 1. Top-Right Toast Notification */}
      {viewState === "toast" && (
        <div
          role="status"
          aria-live="polite"
          aria-label="What's New release notification"
          tabIndex={0}
          onClick={handleOpenBento}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleOpenBento();
            }
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="fixed top-4 right-4 z-50 w-[calc(100vw-2rem)] sm:w-[370px] md:w-[400px] cursor-pointer overflow-hidden rounded-2xl border border-[#00D9A5]/35 bg-[#090d12]/90 text-zinc-100 shadow-[0_12px_40px_-10px_rgba(0,217,165,0.28)] backdrop-blur-xl transition-all duration-300 hover:border-[#00D9A5]/60 hover:-translate-y-0.5 animate-in fade-in slide-in-from-top-3"
        >
          <div className="flex items-center justify-between gap-3 p-3.5 sm:p-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-[#00D9A5]/30 bg-[#00D9A5]/15 text-[#00D9A5]">
                <Sparkles size={18} />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm md:text-base font-bold tracking-tight text-white">
                    What&apos;s New
                  </span>
                  <span className="rounded-md border border-[#00D9A5]/30 bg-[#00D9A5]/15 px-1.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#00D9A5]">
                    V2.0.2
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] sm:text-xs md:text-[13px] text-zinc-400 truncate">
                  {updates.length} recent updates • Click to explore
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Dismiss notification"
              className="shrink-0 rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={15} />
            </button>
          </div>

          {/* Subtle Countdown Progress Bar */}
          <div className="h-[2px] w-full bg-white/10">
            <div
              className="h-full bg-[#00D9A5] transition-all duration-75 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      )}

      {/* 2. Expandable Bento Grid Panel */}
      {viewState === "bento" && (
        <div
          role="dialog"
          aria-label="What's New release updates"
          className="fixed top-4 right-4 z-50 flex max-h-[calc(100vh-2rem)] w-[calc(100vw-2rem)] sm:w-[540px] flex-col overflow-hidden rounded-2xl border border-[#00D9A5]/30 bg-[#090d12]/95 text-zinc-100 shadow-[0_24px_64px_-12px_rgba(0,0,0,0.85),0_0_32px_-8px_rgba(0,217,165,0.2)] backdrop-blur-2xl animate-in fade-in zoom-in-95 duration-200"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] px-4 py-3.5">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-[#00D9A5]/30 bg-[#00D9A5]/15 text-[#00D9A5]">
                <Sparkles size={16} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold tracking-tight text-white">
                    What&apos;s New
                  </h2>
                  <span className="rounded-md border border-[#00D9A5]/30 bg-[#00D9A5]/15 px-1.5 py-0.5 font-mono text-[10px] sm:text-[11px] font-bold text-[#00D9A5]">
                    V2.0.2
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs text-zinc-400">
                  Latest portfolio &amp; AI engine releases
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Close What's New panel"
              className="rounded-lg p-1.5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white"
            >
              <X size={16} />
            </button>
          </div>

          {/* Scrollable Bento Grid */}
          <div className="overflow-y-auto p-4 no-scrollbar">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {updates.map((item, idx) => {
                const Icon = item.icon;
                const theme = colors[item.color];
                const isFeatured = idx === 0;

                return (
                  <div
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5 transition-all duration-300 hover:bg-white/[0.05] hover:-translate-y-0.5 ${theme.hoverBorder} ${
                      isFeatured ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div>
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div
                            className={`flex h-7 w-7 items-center justify-center rounded-lg border ${theme.iconBg} ${theme.iconBorder}`}
                          >
                            <Icon size={14} className={theme.icon} />
                          </div>
                          <span
                            className={`rounded-full border px-2 py-0.5 text-[9px] font-bold tracking-wider ${theme.badge}`}
                          >
                            {item.category}
                          </span>
                        </div>
                        <span className="font-mono text-[10px] text-zinc-500">
                          {item.date}
                        </span>
                      </div>

                      <h3 className="text-xs sm:text-sm md:text-[15px] font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs md:text-[13px] leading-relaxed text-zinc-400">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-white/[0.06] pt-2">
                      <span className="inline-flex items-center gap-1.5 text-[10px] font-medium text-zinc-300">
                        <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                        {item.tag}
                      </span>
                      <Zap size={12} className={`${theme.icon} opacity-60 group-hover:opacity-100 transition-opacity`} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between border-t border-white/[0.08] bg-white/[0.02] px-4 py-3">
            <Link
              href="/changelog"
              onClick={handleClose}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00D9A5] transition-colors hover:text-[#34f5c5]"
            >
              <span>View Changelog</span>
              <ArrowRight size={13} />
            </Link>

            <button
              type="button"
              onClick={handleClose}
              className="rounded-lg border border-[#00D9A5]/30 bg-[#00D9A5]/15 px-3.5 py-1.5 text-xs font-semibold text-[#00D9A5] transition-colors hover:bg-[#00D9A5]/25 hover:text-white"
            >
              Got it
            </button>
          </div>
        </div>
      )}

    </>
  );
}

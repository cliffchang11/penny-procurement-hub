import {
  Award,
  Briefcase,
  Calculator,
  Cpu,
  Database,
  FileText,
  Globe,
  Handshake,
  Languages,
  LayoutGrid,
  Star,
  Truck,
  Users,
  X,
} from 'lucide-react';
import React from 'react';
import { SECTIONS } from '../data/sections';
import type { SectionId } from '../types/hub';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (id: SectionId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  favoriteCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
}

const SECTION_ICONS: Record<SectionId, React.FC<{ className?: string }>> = {
  dashboard: LayoutGrid,
  'procurement-process': FileText,
  'electronic-components': Cpu,
  'cost-analysis': Calculator,
  'supplier-management': Users,
  'supply-chain': Truck,
  negotiation: Handshake,
  'international-trade': Globe,
  'tools-systems': Database,
  'business-english': Languages,
  'case-studies': Briefcase,
  'career-development': Award,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onSelectSection,
  isOpenMobile,
  onCloseMobile,
  favoriteCount,
  showFavoritesOnly,
  onToggleFavoritesOnly,
}) => {
  const handleSelect = (id: SectionId) => {
    onSelectSection(id);
    onCloseMobile();
  };

  return (
    <>
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-slate-900/40 z-30 lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      <aside
        aria-label="主導覽列"
        className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-[#E4E2DD] flex flex-col transition-transform duration-200 ease-in-out ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex items-center justify-between px-4 py-3 border-b border-[#E4E2DD] lg:hidden">
          <span className="font-semibold text-sm text-[#1E3A5F]">知識庫導覽</span>
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100"
            aria-label="關閉導覽列"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-3 border-b border-[#E4E2DD]">
          <button
            type="button"
            onClick={onToggleFavoritesOnly}
            className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
              showFavoritesOnly
                ? 'bg-amber-50 text-amber-800 border border-amber-200'
                : 'bg-[#F8F7F4] text-slate-700 hover:bg-slate-100 border border-transparent'
            }`}
          >
            <span className="flex items-center gap-2">
              <Star
                className={`w-4 h-4 ${
                  showFavoritesOnly ? 'fill-amber-500 text-amber-500' : 'text-slate-400'
                }`}
              />
              <span>只看收藏項目</span>
            </span>
            <span className="text-xs px-1.5 py-0.5 rounded-full bg-white border border-[#E4E2DD] text-slate-600">
              {favoriteCount}
            </span>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-2.5 space-y-0.5">
          {SECTIONS.map((section) => {
            const Icon = SECTION_ICONS[section.id];
            const isActive = activeSection === section.id;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => handleSelect(section.id)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-sm transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#1E3A5F] text-white font-medium shadow-xs'
                    : 'text-slate-700 hover:bg-[#F8F7F4]'
                }`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      isActive ? 'text-sky-200' : 'text-slate-400'
                    }`}
                  />
                  <span className="truncate">{section.titleZh}</span>
                </span>
                {section.phase > 1 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded font-medium shrink-0 ${
                      isActive
                        ? 'bg-white/15 text-slate-200'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    P{section.phase}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-[#E4E2DD] text-[11px] text-slate-400 text-center">
          去識別化原則：勿存機密報價與 BOM
        </div>
      </aside>
    </>
  );
};


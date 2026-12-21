import {
  BookOpen,
  Briefcase,
  Calculator,
  Clock,
  Cpu,
  FileText,
  Star,
  Users,
} from 'lucide-react';
import React from 'react';
import { LEARNING_STATUS_LABELS } from '../data/sections';
import type { Article, GlossaryTerm, SectionId, StarCase } from '../types/hub';

interface DashboardViewProps {
  articles: Article[];
  glossary: GlossaryTerm[];
  starCases: StarCase[];
  onNavigate: (sectionId: SectionId) => void;
  onOpenSearch: () => void;
}

const QUICK_CARDS: {
  id: SectionId;
  title: string;
  subtitle: string;
  icon: React.FC<{ className?: string }>;
}[] = [
  { id: 'procurement-process', title: '採購流程', subtitle: 'SOP 與工作規範', icon: FileText },
  { id: 'electronic-components', title: '料件知識', subtitle: '電子零組件百科', icon: Cpu },
  { id: 'cost-analysis', title: '成本分析', subtitle: '報價與議價策略', icon: Calculator },
  { id: 'supplier-management', title: '供應商管理', subtitle: '評鑑與績效', icon: Users },
  { id: 'business-english', title: '專業術語', subtitle: '中英文對照與搜尋', icon: BookOpen },
  { id: 'case-studies', title: '案例紀錄', subtitle: 'STAR 成果與實務', icon: Briefcase },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  articles,
  glossary,
  starCases,
  onNavigate,
  onOpenSearch,
}) => {
  const calcProgress = (sectionIds: SectionId[]) => {
    const scoped = articles.filter((a) => sectionIds.includes(a.sectionId));
    if (scoped.length === 0) return { pct: 0, mastered: 0, total: 0 };
    const score = scoped.reduce((acc, a) => {
      if (a.learningStatus === 'mastered') return acc + 1;
      if (a.learningStatus === 'in_progress') return acc + 0.5;
      return acc;
    }, 0);
    const mastered = scoped.filter((a) => a.learningStatus === 'mastered').length;
    return { pct: Math.round((score / scoped.length) * 100), mastered, total: scoped.length };
  };

  const componentsProg = calcProgress(['electronic-components']);
  const costProg = calcProgress(['cost-analysis', 'negotiation']);
  const overallProg = calcProgress(
    articles.map((a) => a.sectionId)
  );

  const favoriteArticles = articles.filter((a) => a.isFavorite).slice(0, 4);
  const toReviewArticles = articles.filter((a) => a.learningStatus === 'to_review').slice(0, 4);
  const recentArticles = [...articles]
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, 4);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-[#E4E2DD] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[#1E3A5F]">Welcome, Penny</h2>
            <p className="text-sm text-slate-500 mt-1">
              讓每一次工作經驗，都成為下一份工作的專業資產。
            </p>
          </div>
          <div className="flex items-center gap-3 text-xs">
            <div className="px-3 py-2 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
              <span className="text-slate-500">知識文章</span>
              <span className="ml-1.5 font-bold text-[#1E3A5F]">{articles.length}</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
              <span className="text-slate-500">中英術語</span>
              <span className="ml-1.5 font-bold text-[#1E3A5F]">{glossary.length}</span>
            </div>
            <div className="px-3 py-2 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
              <span className="text-slate-500">STAR 案例</span>
              <span className="ml-1.5 font-bold text-[#1E3A5F]">{starCases.length}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5 mt-6">
          {QUICK_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => onNavigate(card.id)}
                className="group text-left p-4 rounded-xl border border-[#E4E2DD] bg-white hover:border-[#2B5B84] hover:bg-[#FAF9F6] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-[#F1F4F8] text-[#1E3A5F] group-hover:bg-[#1E3A5F] group-hover:text-white transition-colors">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-[#1E3A5F]">{card.title}</div>
                    <div className="text-xs text-slate-500">{card.subtitle}</div>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1E3A5F] text-base">近期學習目標</h3>
            <span className="text-xs text-slate-400">依文章複習狀態即時計算</span>
          </div>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700">電子零組件與 BOM</span>
                <span className="text-xs text-slate-500">{componentsProg.pct}%</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2B5B84] rounded-full transition-all duration-300"
                  style={{ width: `${componentsProg.pct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700">採購成本與議價分析</span>
                <span className="text-xs text-slate-500">{costProg.pct}%</span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#2B5B84] rounded-full transition-all duration-300"
                  style={{ width: `${costProg.pct}%` }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <span className="font-medium text-slate-700">整體知識庫精熟度</span>
                <span className="text-xs text-slate-500">
                  {overallProg.pct}%（已精熟 {overallProg.mastered}/{overallProg.total} 篇）
                </span>
              </div>
              <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#1E3A5F] rounded-full transition-all duration-300"
                  style={{ width: `${overallProg.pct}%` }}
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSearch}
            className="w-full py-2.5 px-4 rounded-xl bg-[#F8F7F4] hover:bg-slate-100 border border-[#E4E2DD] text-xs font-medium text-slate-700 transition-colors cursor-pointer"
          >
            快速搜尋全站知識、中英術語與 STAR 案例 →
          </button>
        </div>

        <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1E3A5F] text-base flex items-center gap-1.5">
              <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
              <span>收藏精選與待複習</span>
            </h3>
            <span className="text-xs text-slate-400">點擊即可前往</span>
          </div>

          <div className="space-y-2">
            {favoriteArticles.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">尚未收藏任何文章，點擊文章右上角星號即可加入。</p>
            ) : (
              favoriteArticles.map((art) => (
                <button
                  key={art.id}
                  type="button"
                  onClick={() => onNavigate(art.sectionId)}
                  className="w-full flex items-center justify-between p-2.5 rounded-xl bg-[#F8F7F4] hover:bg-slate-100 text-left transition-colors cursor-pointer"
                >
                  <span className="text-sm font-medium text-slate-800 truncate pr-2">
                    {art.title}
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-white border border-[#E4E2DD] text-slate-600 shrink-0">
                    {LEARNING_STATUS_LABELS[art.learningStatus]}
                  </span>
                </button>
              ))
            )}
          </div>

          {toReviewArticles.length > 0 && (
            <div className="pt-2 border-t border-[#E4E2DD]">
              <div className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                <span>待複習重點（{toReviewArticles.length}）</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {toReviewArticles.map((art) => (
                  <button
                    key={art.id}
                    type="button"
                    onClick={() => onNavigate(art.sectionId)}
                    className="text-xs px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 hover:bg-amber-100 cursor-pointer"
                  >
                    {art.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {recentArticles.length > 0 && (
            <div className="pt-2 border-t border-[#E4E2DD]">
              <div className="text-xs font-semibold text-slate-500 mb-1.5">最近更新</div>
              <div className="text-xs text-slate-600 truncate">
                {recentArticles.map((r) => r.title).join(' · ')}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


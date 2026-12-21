import { BookOpen, Briefcase, FileText, Search, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { getSectionById } from '../data/sections';
import type { Article, GlossaryTerm, SectionId, StarCase } from '../types/hub';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  glossary: GlossaryTerm[];
  starCases: StarCase[];
  onNavigate: (sectionId: SectionId) => void;
}

export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  glossary,
  starCases,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        articles: [] as Article[],
        glossary: [] as GlossaryTerm[],
        starCases: [] as StarCase[],
      };
    }

    return {
      articles: articles.filter(
        (a) =>
          a.title.toLowerCase().includes(q) ||
          a.content.toLowerCase().includes(q) ||
          a.subTopic.toLowerCase().includes(q) ||
          a.tags.some((t) => t.toLowerCase().includes(q))
      ),
      glossary: glossary.filter(
        (g) =>
          g.termEn.toLowerCase().includes(q) ||
          g.termZh.toLowerCase().includes(q) ||
          (g.acronym && g.acronym.toLowerCase().includes(q)) ||
          g.definition.toLowerCase().includes(q)
      ),
      starCases: starCases.filter(
        (s) =>
          s.title.toLowerCase().includes(q) ||
          s.situation.toLowerCase().includes(q) ||
          s.task.toLowerCase().includes(q) ||
          s.action.toLowerCase().includes(q) ||
          s.result.toLowerCase().includes(q) ||
          s.tags.some((t) => t.toLowerCase().includes(q))
      ),
    };
  }, [query, articles, glossary, starCases]);

  if (!isOpen) return null;

  const totalCount =
    results.articles.length + results.glossary.length + results.starCases.length;

  const go = (sectionId: SectionId) => {
    onNavigate(sectionId);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="全站搜尋"
      className="fixed inset-0 z-50 bg-slate-900/50 flex items-start justify-center pt-16 px-4"
    >
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-[#E4E2DD] overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#E4E2DD]">
          <Search className="w-5 h-5 text-[#2B5B84] shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="輸入中文、英文縮寫（如 RFQ, NCNR, MLCC）或標籤搜尋全站..."
            className="flex-1 text-sm text-[#112236] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉搜尋"
            className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-4">
          {!query.trim() ? (
            <div className="text-center py-8 text-xs text-slate-400">
              可搜尋知識文章標題與內文、中英文專業術語，以及 STAR 工作成果案例。
            </div>
          ) : totalCount === 0 ? (
            <div className="text-center py-8 text-sm text-slate-500">
              找不到符合「{query}」的內容。
            </div>
          ) : (
            <>
              {results.glossary.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>中英文術語（{results.glossary.length}）</span>
                  </div>
                  {results.glossary.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => go('business-english')}
                      className="w-full text-left p-3 rounded-xl bg-[#F8F7F4] hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-2">
                        {g.acronym && (
                          <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-[#112236] text-white">
                            {g.acronym}
                          </span>
                        )}
                        <span className="text-sm font-semibold text-[#112236]">{g.termZh}</span>
                        <span className="text-xs text-[#2B5B84]">{g.termEn}</span>
                      </div>
                      <div className="text-xs text-slate-600 mt-1 line-clamp-1">{g.definition}</div>
                    </button>
                  ))}
                </div>
              )}

              {results.articles.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <FileText className="w-3.5 h-3.5" />
                    <span>知識文章（{results.articles.length}）</span>
                  </div>
                  {results.articles.map((a) => {
                    const sec = getSectionById(a.sectionId);
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => go(a.sectionId)}
                        className="w-full text-left p-3 rounded-xl bg-[#F8F7F4] hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-[#112236]">{a.title}</span>
                          <span className="text-[11px] text-slate-500 shrink-0">
                            {sec.titleZh}
                          </span>
                        </div>
                        <div className="text-xs text-slate-600 mt-1 line-clamp-1">{a.content}</div>
                      </button>
                    );
                  })}
                </div>
              )}

              {results.starCases.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>STAR 工作成果（{results.starCases.length}）</span>
                  </div>
                  {results.starCases.map((s) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => go('case-studies')}
                      className="w-full text-left p-3 rounded-xl bg-[#F8F7F4] hover:bg-slate-100 transition-colors cursor-pointer"
                    >
                      <div className="text-sm font-semibold text-[#112236]">{s.title}</div>
                      <div className="text-xs text-emerald-700 mt-1 line-clamp-1">
                        成果：{s.result}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};


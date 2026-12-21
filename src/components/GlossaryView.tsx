import { Check, Edit3, Plus, Search, Star, Trash2, X } from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { GlossaryTerm } from '../types/hub';

interface GlossaryViewProps {
  terms: GlossaryTerm[];
  showFavoritesOnly: boolean;
  onSaveTerm: (term: GlossaryTerm) => Promise<void>;
  onDeleteTerm: (id: string) => Promise<void>;
}

export const GlossaryView: React.FC<GlossaryViewProps> = ({
  terms,
  showFavoritesOnly,
  onSaveTerm,
  onDeleteTerm,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('全部');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formEn, setFormEn] = useState('');
  const [formAcronym, setFormAcronym] = useState('');
  const [formZh, setFormZh] = useState('');
  const [formCategory, setFormCategory] = useState('採購流程');
  const [formDef, setFormDef] = useState('');

  const categories = useMemo(() => {
    const set = new Set(terms.map((t) => t.category));
    return ['全部', ...Array.from(set)];
  }, [terms]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (showFavoritesOnly && !t.isFavorite) return false;
      if (selectedCategory !== '全部' && t.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        t.termEn.toLowerCase().includes(q) ||
        t.termZh.toLowerCase().includes(q) ||
        (t.acronym && t.acronym.toLowerCase().includes(q)) ||
        t.definition.toLowerCase().includes(q)
      );
    });
  }, [terms, showFavoritesOnly, selectedCategory, query]);

  const openNew = () => {
    setEditingId(null);
    setFormEn('');
    setFormAcronym('');
    setFormZh('');
    setFormCategory('採購流程');
    setFormDef('');
    setIsEditorOpen(true);
  };

  const openEdit = (term: GlossaryTerm) => {
    setEditingId(term.id);
    setFormEn(term.termEn);
    setFormAcronym(term.acronym ?? '');
    setFormZh(term.termZh);
    setFormCategory(term.category);
    setFormDef(term.definition);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEn.trim() || !formZh.trim() || !formDef.trim()) return;
    const existing = editingId ? terms.find((t) => t.id === editingId) : undefined;
    await onSaveTerm({
      id: existing ? existing.id : `gl-${Date.now()}`,
      termEn: formEn.trim(),
      acronym: formAcronym.trim() || undefined,
      termZh: formZh.trim(),
      category: formCategory.trim() || '一般採購',
      definition: formDef.trim(),
      isFavorite: existing ? existing.isFavorite : false,
      updatedAt: new Date().toISOString(),
    });
    setIsEditorOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="搜尋英文、縮寫（如 RFQ, TCO, NCNR）或中文翻譯..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-[#E4E2DD] text-sm bg-[#F8F7F4] focus:bg-white focus:outline-none focus:border-[#2B5B84]"
            />
          </div>
          <button
            type="button"
            onClick={openNew}
            className="inline-flex items-center justify-center gap-1.5 bg-[#112236] hover:bg-[#1C3554] text-white text-sm font-medium px-4 py-2.5 rounded-xl cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>新增術語</span>
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`text-xs px-3 py-1 rounded-lg border cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#112236] text-white border-[#112236]'
                  : 'bg-[#F8F7F4] text-slate-600 border-[#E4E2DD] hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {isEditorOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-[#2B5B84] p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-[#112236]">
              {editingId ? '編輯採購術語' : '新增採購術語'}
            </h4>
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="p-1 text-slate-400 hover:bg-slate-100 rounded"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">縮寫（選填）</label>
              <input
                type="text"
                value={formAcronym}
                onChange={(e) => setFormAcronym(e.target.value)}
                placeholder="例如：MOQ"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">英文全稱 *</label>
              <input
                type="text"
                required
                value={formEn}
                onChange={(e) => setFormEn(e.target.value)}
                placeholder="Minimum Order Quantity"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">中文名稱 *</label>
              <input
                type="text"
                required
                value={formZh}
                onChange={(e) => setFormZh(e.target.value)}
                placeholder="最小訂購量"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">所屬領域</label>
              <input
                type="text"
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">白話定義 *</label>
              <input
                type="text"
                required
                value={formDef}
                onChange={(e) => setFormDef(e.target.value)}
                placeholder="簡潔說明此術語在採購實務上的意義..."
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E4E2DD] text-sm text-slate-600"
            >
              取消
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#112236] text-white text-sm font-medium cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>儲存術語</span>
            </button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filtered.map((term) => (
          <div
            key={term.id}
            className="bg-white rounded-2xl border border-[#E4E2DD] p-4 flex flex-col justify-between gap-2.5"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  {term.acronym && (
                    <span className="px-2 py-0.5 rounded-md bg-[#112236] text-white text-xs font-bold tracking-wide">
                      {term.acronym}
                    </span>
                  )}
                  <span className="font-bold text-sm text-[#112236]">{term.termZh}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-[#F8F7F4] border border-[#E4E2DD] text-slate-500">
                    {term.category}
                  </span>
                </div>
                <div className="flex items-center gap-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      onSaveTerm({
                        ...term,
                        isFavorite: !term.isFavorite,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    aria-label={term.isFavorite ? '取消收藏術語' : '收藏術語'}
                    className="p-1.5 rounded hover:bg-amber-50 text-slate-400 cursor-pointer"
                  >
                    <Star
                      className={`w-3.5 h-3.5 ${
                        term.isFavorite ? 'fill-amber-500 text-amber-500' : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(term)}
                    aria-label={`編輯術語 ${term.termZh}`}
                    className="p-1.5 rounded hover:bg-slate-100 text-slate-400 cursor-pointer"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  {confirmDeleteId === term.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteTerm(term.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-2 py-0.5 rounded bg-red-600 text-white text-[11px] cursor-pointer"
                    >
                      確認
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(term.id)}
                      aria-label={`刪除術語 ${term.termZh}`}
                      className="p-1.5 rounded hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
              <div className="text-xs font-medium text-[#2B5B84] mt-1">{term.termEn}</div>
              <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{term.definition}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};


import {
  Check,
  Copy,
  Edit3,
  Plus,
  ShieldCheck,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import type { StarCase } from '../types/hub';

interface StarCaseViewProps {
  starCases: StarCase[];
  showFavoritesOnly: boolean;
  onSaveStarCase: (starCase: StarCase) => Promise<void>;
  onDeleteStarCase: (id: string) => Promise<void>;
}

export function formatStarMarkdown(c: StarCase): string {
  return `### ${c.title}（${c.category}）
- **Situation｜情境**：${c.situation}
- **Task｜任務**：${c.task}
- **Action｜行動**：
${c.action}
- **Result｜成果**：${c.result}`;
}

export const StarCaseView: React.FC<StarCaseViewProps> = ({
  starCases,
  showFavoritesOnly,
  onSaveStarCase,
  onDeleteStarCase,
}) => {
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [exportedPreview, setExportedPreview] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formCategory, setFormCategory] = useState('成本與議價');
  const [formTags, setFormTags] = useState('');
  const [formS, setFormS] = useState('');
  const [formT, setFormT] = useState('');
  const [formA, setFormA] = useState('');
  const [formR, setFormR] = useState('');

  const visibleCases = useMemo(
    () => (showFavoritesOnly ? starCases.filter((c) => c.isFavorite) : starCases),
    [starCases, showFavoritesOnly]
  );

  const openNew = () => {
    setEditingId(null);
    setFormTitle('');
    setFormCategory('成本與議價');
    setFormTags('');
    setFormS('');
    setFormT('');
    setFormA('');
    setFormR('');
    setIsEditorOpen(true);
  };

  const openEdit = (c: StarCase) => {
    setEditingId(c.id);
    setFormTitle(c.title);
    setFormCategory(c.category);
    setFormTags(c.tags.join(', '));
    setFormS(c.situation);
    setFormT(c.task);
    setFormA(c.action);
    setFormR(c.result);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formS.trim() || !formT.trim() || !formA.trim() || !formR.trim()) {
      return;
    }
    const existing = editingId ? starCases.find((c) => c.id === editingId) : undefined;
    const now = new Date().toISOString();
    const parsedTags = formTags
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);

    await onSaveStarCase({
      id: existing ? existing.id : `star-${Date.now()}`,
      title: formTitle.trim(),
      category: formCategory.trim() || '個人工作成果',
      tags: parsedTags,
      situation: formS.trim(),
      task: formT.trim(),
      action: formA.trim(),
      result: formR.trim(),
      isFavorite: existing ? existing.isFavorite : false,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
    });
    setIsEditorOpen(false);
  };

  const handleCopyResume = async (c: StarCase) => {
    const md = formatStarMarkdown(c);
    setExportedPreview(md);
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(md);
      }
    } catch {
      // Clipboard may be blocked in restricted contexts; preview modal still lets user copy
    }
    setCopiedId(c.id);
    setTimeout(() => setCopiedId((prev) => (prev === c.id ? null : prev)), 2500);
  };

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-emerald-50 text-emerald-700 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-[#112236]">
              STAR 個人工作成果紀錄（去識別化原則）
            </h3>
            <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
              記錄自己創造的價值與量化改善比例（例如「漲幅控制在 2%」），切勿放入現任公司的機密報價、客戶資料、供應商合約或內部 BOM。
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-1.5 bg-[#112236] hover:bg-[#1C3554] text-white text-sm font-medium px-4 py-2.5 rounded-xl cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>新增 STAR 成果</span>
        </button>
      </div>

      {exportedPreview && (
        <div className="bg-[#112236] text-slate-100 rounded-2xl p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-sky-200">
              履歷用 Markdown 匯出預覽（已嘗試複製到剪貼簿）
            </span>
            <button
              type="button"
              onClick={() => setExportedPreview(null)}
              className="text-xs text-slate-300 hover:text-white cursor-pointer"
              aria-label="關閉匯出預覽"
            >
              關閉
            </button>
          </div>
          <pre className="text-xs whitespace-pre-wrap font-mono bg-slate-900/60 p-3 rounded-xl border border-white/10">
            {exportedPreview}
          </pre>
        </div>
      )}

      {isEditorOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-[#2B5B84] p-6 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-[#112236]">
              {editingId ? '編輯 STAR 成果案例' : '新增 STAR 成果案例'}
            </h4>
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-slate-600 mb-1">案例標題 *</label>
              <input
                type="text"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="例如：原廠價格調漲協商"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">案例分類</label>
              <input
                type="text"
                value={formCategory}
                onChange={(e) => setFormCategory(e.target.value)}
                placeholder="成本與議價"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              標籤（以逗號分隔）
            </label>
            <input
              type="text"
              value={formTags}
              onChange={(e) => setFormTags(e.target.value)}
              placeholder="例如：Cost Down, 價格談判, 跨部門協作"
              className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#112236] mb-1">
                S｜Situation（情境）*
              </label>
              <textarea
                required
                rows={3}
                value={formS}
                onChange={(e) => setFormS(e.target.value)}
                placeholder="當時面臨什麼市場變化、急單或供應問題？"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#112236] mb-1">
                T｜Task（任務目標）*
              </label>
              <textarea
                required
                rows={3}
                value={formT}
                onChange={(e) => setFormT(e.target.value)}
                placeholder="你需要達成什麼採購目標或守住什麼指標？"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#112236] mb-1">
                A｜Action（具體行動）*
              </label>
              <textarea
                required
                rows={4}
                value={formA}
                onChange={(e) => setFormA(e.target.value)}
                placeholder="你分析哪些數據、準備什麼替代方案、如何談判？"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#112236] mb-1">
                R｜Result（量化成果）*
              </label>
              <textarea
                required
                rows={4}
                value={formR}
                onChange={(e) => setFormR(e.target.value)}
                placeholder="最終省下多少比例成本、縮短幾週交期？"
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
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#112236] text-white text-sm font-medium cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>儲存 STAR 案例</span>
            </button>
          </div>
        </form>
      )}

      {visibleCases.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E4E2DD] p-10 text-center text-sm text-slate-500">
          尚無符合條件的 STAR 案例，點擊右上角「新增 STAR 成果」開始累積您的履歷亮點！
        </div>
      ) : (
        <div className="space-y-4">
          {visibleCases.map((c) => (
            <div
              key={c.id}
              className="bg-white rounded-2xl border border-[#E4E2DD] p-5 space-y-4"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-md bg-[#F1F4F8] text-[#112236]">
                    {c.category}
                  </span>
                  <h3 className="text-base font-bold text-[#112236] mt-1">{c.title}</h3>
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleCopyResume(c)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F8F7F4] hover:bg-slate-100 border border-[#E4E2DD] text-xs font-medium text-[#112236] cursor-pointer"
                  >
                    {copiedId === c.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>已複製履歷文字</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>複製履歷用文字</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onSaveStarCase({
                        ...c,
                        isFavorite: !c.isFavorite,
                        updatedAt: new Date().toISOString(),
                      })
                    }
                    aria-label={c.isFavorite ? '取消收藏案例' : '收藏案例'}
                    className="p-2 rounded-lg hover:bg-amber-50 text-slate-400 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        c.isFavorite ? 'fill-amber-500 text-amber-500' : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(c)}
                    aria-label={`編輯案例 ${c.title}`}
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {confirmDeleteId === c.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteStarCase(c.id);
                        setConfirmDeleteId(null);
                      }}
                      className="px-2.5 py-1 rounded bg-red-600 text-white text-xs cursor-pointer"
                    >
                      確認刪除
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(c.id)}
                      aria-label={`刪除案例 ${c.title}`}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded bg-[#112236] text-white text-xs font-bold flex items-center justify-center">
                      S
                    </span>
                    <span className="text-xs font-bold text-[#112236]">Situation｜情境</span>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-line">{c.situation}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded bg-[#2B5B84] text-white text-xs font-bold flex items-center justify-center">
                      T
                    </span>
                    <span className="text-xs font-bold text-[#112236]">Task｜任務</span>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-line">{c.task}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD]">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded bg-slate-700 text-white text-xs font-bold flex items-center justify-center">
                      A
                    </span>
                    <span className="text-xs font-bold text-[#112236]">Action｜行動</span>
                  </div>
                  <p className="text-sm text-slate-700 whitespace-pre-line">{c.action}</p>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-50/60 border border-emerald-200">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="w-5 h-5 rounded bg-emerald-700 text-white text-xs font-bold flex items-center justify-center">
                      R
                    </span>
                    <span className="text-xs font-bold text-emerald-900">Result｜成果</span>
                  </div>
                  <p className="text-sm text-slate-800 whitespace-pre-line font-medium">
                    {c.result}
                  </p>
                </div>
              </div>

              {c.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5">
                  {c.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full bg-[#F8F7F4] border border-[#E4E2DD] text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};


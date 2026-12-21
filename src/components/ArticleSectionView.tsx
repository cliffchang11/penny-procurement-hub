import {
  Check,
  Edit3,
  Plus,
  Sparkles,
  Star,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import React, { useMemo, useState } from 'react';
import { LEARNING_STATUS_LABELS, type SectionConfig } from '../data/sections';
import type { Article, LearningStatus } from '../types/hub';

interface ArticleSectionViewProps {
  section: SectionConfig;
  articles: Article[];
  showFavoritesOnly: boolean;
  onSaveArticle: (article: Article) => Promise<void>;
  onDeleteArticle: (id: string) => Promise<void>;
}

const STATUS_BADGE_CLASS: Record<LearningStatus, string> = {
  to_review: 'bg-amber-50 text-amber-800 border-amber-200',
  in_progress: 'bg-sky-50 text-sky-800 border-sky-200',
  mastered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
};

export const ArticleSectionView: React.FC<ArticleSectionViewProps> = ({
  section,
  articles,
  showFavoritesOnly,
  onSaveArticle,
  onDeleteArticle,
}) => {
  const [selectedSubTopic, setSelectedSubTopic] = useState<string>('全部');
  const [selectedTag, setSelectedTag] = useState<string>('全部');
  const [selectedStatus, setSelectedStatus] = useState<'all' | LearningStatus>('all');
  const [isEditorOpen, setIsEditorOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formSubTopic, setFormSubTopic] = useState(section.subTopics[0] ?? '');
  const [formTags, setFormTags] = useState('');
  const [formStatus, setFormStatus] = useState<LearningStatus>('to_review');
  const [formContent, setFormContent] = useState('');

  const sectionArticles = useMemo(
    () => articles.filter((a) => a.sectionId === section.id),
    [articles, section.id]
  );

  const availableTags = useMemo(() => {
    const set = new Set<string>();
    sectionArticles.forEach((a) => a.tags.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [sectionArticles]);

  const filteredArticles = useMemo(() => {
    return sectionArticles.filter((a) => {
      if (showFavoritesOnly && !a.isFavorite) return false;
      if (selectedSubTopic !== '全部' && a.subTopic !== selectedSubTopic) return false;
      if (selectedTag !== '全部' && !a.tags.includes(selectedTag)) return false;
      if (selectedStatus !== 'all' && a.learningStatus !== selectedStatus) return false;
      return true;
    });
  }, [sectionArticles, showFavoritesOnly, selectedSubTopic, selectedTag, selectedStatus]);

  const openNewEditor = () => {
    setEditingId(null);
    setFormTitle('');
    setFormSubTopic(selectedSubTopic !== '全部' ? selectedSubTopic : section.subTopics[0] ?? '');
    setFormTags('');
    setFormStatus('to_review');
    setFormContent('');
    setIsEditorOpen(true);
  };

  const openEditEditor = (article: Article) => {
    setEditingId(article.id);
    setFormTitle(article.title);
    setFormSubTopic(article.subTopic);
    setFormTags(article.tags.join(', '));
    setFormStatus(article.learningStatus);
    setFormContent(article.content);
    setIsEditorOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle.trim() || !formContent.trim()) return;
    const now = new Date().toISOString();
    const existing = editingId ? sectionArticles.find((a) => a.id === editingId) : undefined;
    const parsedTags = formTags
      .split(/[,，]/)
      .map((t) => t.trim())
      .filter(Boolean);

    const payload: Article = {
      id: existing ? existing.id : `art-${Date.now()}`,
      sectionId: section.id as Exclude<typeof section.id, 'dashboard'>,
      subTopic: formSubTopic || section.subTopics[0] || '一般筆記',
      title: formTitle.trim(),
      content: formContent.trim(),
      tags: parsedTags,
      isFavorite: existing ? existing.isFavorite : false,
      learningStatus: formStatus,
      createdAt: existing ? existing.createdAt : now,
      updatedAt: now,
    };

    await onSaveArticle(payload);
    setIsEditorOpen(false);
  };

  const handleToggleFavorite = async (article: Article) => {
    await onSaveArticle({
      ...article,
      isFavorite: !article.isFavorite,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleStatusChange = async (article: Article, status: LearningStatus) => {
    await onSaveArticle({
      ...article,
      learningStatus: status,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-2xl border border-[#E4E2DD] p-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="text-xs font-semibold tracking-wider text-[#2B5B84] uppercase">
              {section.number} ｜ {section.titleEn}
            </div>
            <h2 className="text-xl font-bold text-[#1E3A5F] mt-0.5">{section.titleZh}</h2>
            <p className="text-sm text-slate-500 mt-1">{section.shortDesc}</p>
          </div>
          <button
            type="button"
            onClick={openNewEditor}
            className="inline-flex items-center justify-center gap-1.5 bg-[#1E3A5F] hover:bg-[#2A4D7A] text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>新增筆記文章</span>
          </button>
        </div>

        {section.comingSoonTools && section.comingSoonTools.length > 0 && (
          <div className="mt-4 p-4 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-2.5">
              <Sparkles className="w-4 h-4 text-[#2B5B84] mt-0.5 shrink-0" />
              <div>
                <div className="text-xs font-semibold text-[#1E3A5F]">
                  Phase {section.phase} 互動工具預留區（Coming Soon）
                </div>
                <div className="text-xs text-slate-600 mt-0.5">
                  規劃中工具：{section.comingSoonTools.join('、')}。目前可先使用下方筆記區累積相關重點！
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="mt-5 pt-4 border-t border-[#E4E2DD] space-y-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSubTopic('全部')}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                selectedSubTopic === '全部'
                  ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                  : 'bg-[#F8F7F4] text-slate-600 border-[#E4E2DD] hover:bg-slate-100'
              }`}
            >
              全部主題（{sectionArticles.length}）
            </button>
            {section.subTopics.map((topic) => (
              <button
                key={topic}
                type="button"
                onClick={() => setSelectedSubTopic(topic)}
                className={`text-xs px-3 py-1.5 rounded-lg border transition-colors cursor-pointer ${
                  selectedSubTopic === topic
                    ? 'bg-[#1E3A5F] text-white border-[#1E3A5F]'
                    : 'bg-[#F8F7F4] text-slate-600 border-[#E4E2DD] hover:bg-slate-100'
                }`}
              >
                {topic}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500">複習狀態：</span>
              {(['all', 'to_review', 'in_progress', 'mastered'] as const).map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => setSelectedStatus(st)}
                  className={`px-2.5 py-1 rounded-md border cursor-pointer ${
                    selectedStatus === st
                      ? 'bg-[#2B5B84] text-white border-[#2B5B84]'
                      : 'bg-white text-slate-600 border-[#E4E2DD] hover:bg-slate-50'
                  }`}
                >
                  {st === 'all' ? '全部' : LEARNING_STATUS_LABELS[st]}
                </button>
              ))}
            </div>

            {availableTags.length > 0 && (
              <div className="flex items-center gap-1.5 flex-wrap">
                <Tag className="w-3.5 h-3.5 text-slate-400" />
                <select
                  aria-label="依標籤篩選"
                  value={selectedTag}
                  onChange={(e) => setSelectedTag(e.target.value)}
                  className="bg-white border border-[#E4E2DD] rounded-md px-2 py-1 text-xs text-slate-700"
                >
                  <option value="全部">所有標籤</option>
                  {availableTags.map((t) => (
                    <option key={t} value={t}>
                      #{t}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        </div>
      </div>

      {isEditorOpen && (
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-2xl border-2 border-[#2B5B84] p-6 space-y-4 shadow-sm"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-[#1E3A5F]">
              {editingId ? '編輯知識文章' : '新增知識文章'}
            </h3>
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100"
              aria-label="關閉編輯器"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">文章標題 *</label>
              <input
                type="text"
                required
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
                placeholder="例如：MLCC 缺料與替代料評估要點"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm focus:outline-none focus:border-[#2B5B84]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">子分類主題</label>
              <select
                value={formSubTopic}
                onChange={(e) => setFormSubTopic(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm bg-white focus:outline-none focus:border-[#2B5B84]"
              >
                {section.subTopics.map((topic) => (
                  <option key={topic} value={topic}>
                    {topic}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">
                標籤（以逗號分隔）
              </label>
              <input
                type="text"
                value={formTags}
                onChange={(e) => setFormTags(e.target.value)}
                placeholder="例如：A.P.S.重點, 議價, 面試高頻"
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm focus:outline-none focus:border-[#2B5B84]"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-600 mb-1">學習／複習狀態</label>
              <select
                value={formStatus}
                onChange={(e) => setFormStatus(e.target.value as LearningStatus)}
                className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm bg-white focus:outline-none focus:border-[#2B5B84]"
              >
                <option value="to_review">待複習</option>
                <option value="in_progress">學習中</option>
                <option value="mastered">已精熟</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">內容筆記 *</label>
            <textarea
              required
              rows={7}
              value={formContent}
              onChange={(e) => setFormContent(e.target.value)}
              placeholder="輸入整理好的觀念、實務重點或去識別化筆記..."
              className="w-full px-3 py-2 rounded-xl border border-[#E4E2DD] text-sm leading-relaxed focus:outline-none focus:border-[#2B5B84]"
            />
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditorOpen(false)}
              className="px-4 py-2 rounded-xl border border-[#E4E2DD] text-sm text-slate-600 hover:bg-slate-50 cursor-pointer"
            >
              取消
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1E3A5F] hover:bg-[#2A4D7A] text-white text-sm font-medium cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>儲存文章</span>
            </button>
          </div>
        </form>
      )}

      {filteredArticles.length === 0 ? (
        <div className="bg-white rounded-2xl border border-[#E4E2DD] p-10 text-center text-sm text-slate-500">
          目前篩選條件下尚無文章，點擊右上角「新增筆記文章」即可開始建立！
        </div>
      ) : (
        <div className="space-y-4">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="bg-white rounded-2xl border border-[#E4E2DD] p-5 space-y-3"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F1F4F8] text-[#1E3A5F]">
                      {article.subTopic}
                    </span>
                    <select
                      aria-label={`變更「${article.title}」的學習狀態`}
                      value={article.learningStatus}
                      onChange={(e) =>
                        handleStatusChange(article, e.target.value as LearningStatus)
                      }
                      className={`text-[11px] font-medium px-2 py-0.5 rounded-md border cursor-pointer ${
                        STATUS_BADGE_CLASS[article.learningStatus]
                      }`}
                    >
                      <option value="to_review">待複習</option>
                      <option value="in_progress">學習中</option>
                      <option value="mastered">已精熟</option>
                    </select>
                  </div>
                  <h3 className="text-base font-bold text-[#1E3A5F]">{article.title}</h3>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleFavorite(article)}
                    aria-label={article.isFavorite ? '取消收藏' : '加入收藏'}
                    className="p-2 rounded-lg hover:bg-amber-50 text-slate-400 cursor-pointer"
                  >
                    <Star
                      className={`w-4 h-4 ${
                        article.isFavorite ? 'fill-amber-500 text-amber-500' : ''
                      }`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => openEditEditor(article)}
                    aria-label={`編輯 ${article.title}`}
                    className="p-2 rounded-lg hover:bg-slate-100 text-slate-500 cursor-pointer"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  {confirmDeleteId === article.id ? (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          onDeleteArticle(article.id);
                          setConfirmDeleteId(null);
                        }}
                        className="px-2 py-1 rounded bg-red-600 text-white text-xs cursor-pointer"
                      >
                        確認刪除
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(null)}
                        className="px-2 py-1 rounded bg-slate-100 text-slate-600 text-xs cursor-pointer"
                      >
                        取消
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(article.id)}
                      aria-label={`刪除 ${article.title}`}
                      className="p-2 rounded-lg hover:bg-red-50 text-slate-400 hover:text-red-600 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>

              <div className="text-sm text-slate-700 whitespace-pre-line leading-relaxed">
                {article.content}
              </div>

              {article.tags.length > 0 && (
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-2 py-0.5 rounded-full bg-[#F8F7F4] border border-[#E4E2DD] text-slate-600"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
};


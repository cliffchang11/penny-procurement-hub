import { getRedirectResult, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import { LogOut, Menu, Search } from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import { ArticleSectionView } from './components/ArticleSectionView';
import { DashboardView } from './components/DashboardView';
import { GlobalSearchModal } from './components/GlobalSearchModal';
import { GlossaryView } from './components/GlossaryView';
import { LoginGate } from './components/LoginGate';
import { Sidebar } from './components/Sidebar';
import { StarCaseView } from './components/StarCaseView';
import { getSectionById } from './data/sections';
import {
  auth,
  googleProvider,
  isEmailAllowed,
  isFirebaseConfigured,
} from './services/firebaseConfig';
import {
  FirestoreHubRepository,
  LocalDemoHubRepository,
  type HubRepository,
} from './services/hubRepository';
import type {
  Article,
  GlossaryTerm,
  HubData,
  SectionId,
  StarCase,
  UserSession,
} from './types/hub';

interface AppProps {
  repositoryOverride?: HubRepository;
  forceDemoMode?: boolean;
}

const SHARED_WORKSPACE_ID = 'penny-hub';

export const App: React.FC<AppProps> = ({ repositoryOverride, forceDemoMode = false }) => {
  const effectiveFirebaseConfigured = isFirebaseConfigured && !forceDemoMode;
  const [session, setSession] = useState<UserSession | null>(null);
  const [authLoading, setAuthLoading] = useState(effectiveFirebaseConfigured);
  const [authError, setAuthError] = useState<string | null>(null);

  const [hubData, setHubData] = useState<HubData>({
    articles: [],
    glossary: [],
    starCases: [],
    seeded: false,
  });
  const [dataLoading, setDataLoading] = useState(false);

  const [activeSection, setActiveSection] = useState<SectionId>('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [englishTab, setEnglishTab] = useState<'glossary' | 'notes'>('glossary');
  const [caseTab, setCaseTab] = useState<'star' | 'notes'>('star');

  const repository = useMemo<HubRepository>(() => {
    if (repositoryOverride) return repositoryOverride;
    if (session?.isDemoMode || !isFirebaseConfigured) {
      return new LocalDemoHubRepository();
    }
    return new FirestoreHubRepository();
  }, [repositoryOverride, session?.isDemoMode]);

  useEffect(() => {
    if (!effectiveFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return;
    }

    const firebaseAuth = auth;
    getRedirectResult(firebaseAuth).catch((err) => {
      setAuthError(err instanceof Error ? err.message : '登入驗證失敗，請重試。');
    });

    const unsub = onAuthStateChanged(firebaseAuth, async (user) => {
      if (!user) {
        setSession(null);
        setAuthLoading(false);
        return;
      }

      if (!isEmailAllowed(user.email)) {
        await signOut(firebaseAuth);
        setSession(null);
        setAuthError(`帳號 ${user.email ?? ''} 不在授權白名單內，無法存取私人知識庫。`);
        setAuthLoading(false);
        return;
      }

      setAuthError(null);
      setSession({
        uid: user.uid,
        email: user.email ?? '',
        displayName: user.displayName ?? 'Penny',
        photoURL: user.photoURL ?? undefined,
        isDemoMode: false,
      });
      setAuthLoading(false);
    });

    return () => unsub();
  }, []);

  useEffect(() => {
    if (!session) return;
    let active = true;
    setDataLoading(true);
    repository
      .loadHubData(SHARED_WORKSPACE_ID)
      .then((data) => {
        if (active) setHubData(data);
      })
      .finally(() => {
        if (active) setDataLoading(false);
      });
    return () => {
      active = false;
    };
  }, [session, repository]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleGoogleLogin = async () => {
    if (!auth || !googleProvider) return;
    setAuthError(null);
    setAuthLoading(true);
    try {
      const result = await signInWithPopup(auth, googleProvider);
      if (!isEmailAllowed(result.user.email)) {
        await signOut(auth);
        setAuthError(
          `帳號 ${result.user.email ?? ''} 不在授權白名單內，無法存取私人知識庫。`
        );
      }
    } catch (err) {
      const code = (err as { code?: string })?.code;
      if (code === 'auth/popup-blocked') {
        setAuthError(
          '瀏覽器已阻擋 Google 登入彈跳視窗，請點擊網址列右側的「封鎖彈出式視窗」圖示並改為「一律允許」，再點一次登入。'
        );
      } else if (code === 'auth/unauthorized-domain') {
        setAuthError(
          '此網域尚未加入 Firebase 授權網域，請至 Firebase Console > Authentication > Settings > Authorized domains 新增目前網域。'
        );
      } else if (code === 'auth/popup-closed-by-user') {
        setAuthError('登入視窗已關閉，若要進入請再點一次登入。');
      } else {
        setAuthError(err instanceof Error ? err.message : '登入失敗，請稍後再試。');
      }
    } finally {
      setAuthLoading(false);
    }
  };

  const handleDemoLogin = () => {
    setAuthError(null);
    setSession({
      uid: 'demo-penny',
      email: 'penny@demo.local',
      displayName: 'Penny（本機體驗模式）',
      isDemoMode: true,
    });
  };

  const handleLogout = async () => {
    if (auth && !session?.isDemoMode) {
      await signOut(auth);
    }
    setSession(null);
    setHubData({ articles: [], glossary: [], starCases: [], seeded: false });
  };

  const handleSaveArticle = async (article: Article) => {
    if (!session) return;
    await repository.saveArticle(SHARED_WORKSPACE_ID, article);
    setHubData((prev) => {
      const exists = prev.articles.some((a) => a.id === article.id);
      return {
        ...prev,
        articles: exists
          ? prev.articles.map((a) => (a.id === article.id ? article : a))
          : [article, ...prev.articles],
      };
    });
  };

  const handleDeleteArticle = async (id: string) => {
    if (!session) return;
    await repository.deleteArticle(SHARED_WORKSPACE_ID, id);
    setHubData((prev) => ({
      ...prev,
      articles: prev.articles.filter((a) => a.id !== id),
    }));
  };

  const handleSaveGlossaryTerm = async (term: GlossaryTerm) => {
    if (!session) return;
    await repository.saveGlossaryTerm(SHARED_WORKSPACE_ID, term);
    setHubData((prev) => {
      const exists = prev.glossary.some((g) => g.id === term.id);
      return {
        ...prev,
        glossary: exists
          ? prev.glossary.map((g) => (g.id === term.id ? term : g))
          : [term, ...prev.glossary],
      };
    });
  };

  const handleDeleteGlossaryTerm = async (id: string) => {
    if (!session) return;
    await repository.deleteGlossaryTerm(SHARED_WORKSPACE_ID, id);
    setHubData((prev) => ({
      ...prev,
      glossary: prev.glossary.filter((g) => g.id !== id),
    }));
  };

  const handleSaveStarCase = async (starCase: StarCase) => {
    if (!session) return;
    await repository.saveStarCase(SHARED_WORKSPACE_ID, starCase);
    setHubData((prev) => {
      const exists = prev.starCases.some((s) => s.id === starCase.id);
      return {
        ...prev,
        starCases: exists
          ? prev.starCases.map((s) => (s.id === starCase.id ? starCase : s))
          : [starCase, ...prev.starCases],
      };
    });
  };

  const handleDeleteStarCase = async (id: string) => {
    if (!session) return;
    await repository.deleteStarCase(SHARED_WORKSPACE_ID, id);
    setHubData((prev) => ({
      ...prev,
      starCases: prev.starCases.filter((s) => s.id !== id),
    }));
  };

  if (!session) {
    return (
      <LoginGate
        isFirebaseConfigured={effectiveFirebaseConfigured}
        authError={authError}
        isLoading={authLoading}
        onGoogleLogin={handleGoogleLogin}
        onDemoLogin={handleDemoLogin}
      />
    );
  }

  const favoriteCount =
    hubData.articles.filter((a) => a.isFavorite).length +
    hubData.glossary.filter((g) => g.isFavorite).length +
    hubData.starCases.filter((s) => s.isFavorite).length;

  const currentSectionConfig = getSectionById(activeSection);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2]">
      <header className="bg-[#112236] text-white sticky top-0 z-30 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setIsMobileNavOpen(true)}
              className="p-2 rounded-lg hover:bg-white/10 lg:hidden cursor-pointer"
              aria-label="開啟導覽選單"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-bold tracking-tight truncate">
                Penny&apos;s Procurement Hub
              </h1>
              <p className="text-[11px] text-slate-300 hidden sm:block">
                Procurement · Sourcing · Supply Chain
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="開啟全站搜尋"
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/15 text-xs sm:text-sm text-slate-200 transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden sm:inline">全站搜尋（Ctrl+K）</span>
            </button>

            <div className="hidden md:flex items-center gap-2 text-xs text-slate-300 pl-2 border-l border-white/15">
              <span>{session.displayName}</span>
            </div>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="登出"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs text-slate-200 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">登出</span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1 max-w-7xl w-full mx-auto flex">
        <Sidebar
          activeSection={activeSection}
          onSelectSection={setActiveSection}
          isOpenMobile={isMobileNavOpen}
          onCloseMobile={() => setIsMobileNavOpen(false)}
          favoriteCount={favoriteCount}
          showFavoritesOnly={showFavoritesOnly}
          onToggleFavoritesOnly={() => setShowFavoritesOnly((v) => !v)}
        />

        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8">
          {dataLoading ? (
            <div className="bg-white rounded-2xl border border-[#E4E2DD] p-12 text-center text-sm text-slate-500">
              正在同步知識庫資料...
            </div>
          ) : activeSection === 'dashboard' ? (
            <DashboardView
              articles={hubData.articles}
              glossary={hubData.glossary}
              starCases={hubData.starCases}
              onNavigate={setActiveSection}
              onOpenSearch={() => setIsSearchOpen(true)}
            />
          ) : activeSection === 'business-english' ? (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#2B5B84] uppercase">
                    10 ｜ Business English
                  </div>
                  <h2 className="text-xl font-bold text-[#112236] mt-0.5">採購英文與專業術語</h2>
                </div>
                <div className="flex bg-[#F8F7F4] p-1 rounded-xl border border-[#E4E2DD]">
                  <button
                    type="button"
                    onClick={() => setEnglishTab('glossary')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      englishTab === 'glossary'
                        ? 'bg-[#112236] text-white'
                        : 'text-slate-600 hover:text-[#112236]'
                    }`}
                  >
                    中英文專業術語表（{hubData.glossary.length}）
                  </button>
                  <button
                    type="button"
                    onClick={() => setEnglishTab('notes')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      englishTab === 'notes'
                        ? 'bg-[#112236] text-white'
                        : 'text-slate-600 hover:text-[#112236]'
                    }`}
                  >
                    採購英文筆記／Email
                  </button>
                </div>
              </div>

              {englishTab === 'glossary' ? (
                <GlossaryView
                  terms={hubData.glossary}
                  showFavoritesOnly={showFavoritesOnly}
                  onSaveTerm={handleSaveGlossaryTerm}
                  onDeleteTerm={handleDeleteGlossaryTerm}
                />
              ) : (
                <ArticleSectionView
                  section={currentSectionConfig}
                  articles={hubData.articles}
                  showFavoritesOnly={showFavoritesOnly}
                  onSaveArticle={handleSaveArticle}
                  onDeleteArticle={handleDeleteArticle}
                />
              )}
            </div>
          ) : activeSection === 'case-studies' ? (
            <div className="space-y-5">
              <div className="bg-white rounded-2xl border border-[#E4E2DD] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold tracking-wider text-[#2B5B84] uppercase">
                    11 ｜ Case Studies
                  </div>
                  <h2 className="text-xl font-bold text-[#112236] mt-0.5">
                    實務案例與 STAR 個人工作成果
                  </h2>
                </div>
                <div className="flex bg-[#F8F7F4] p-1 rounded-xl border border-[#E4E2DD]">
                  <button
                    type="button"
                    onClick={() => setCaseTab('star')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      caseTab === 'star'
                        ? 'bg-[#112236] text-white'
                        : 'text-slate-600 hover:text-[#112236]'
                    }`}
                  >
                    STAR 成果紀錄（{hubData.starCases.length}）
                  </button>
                  <button
                    type="button"
                    onClick={() => setCaseTab('notes')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-medium cursor-pointer ${
                      caseTab === 'notes'
                        ? 'bg-[#112236] text-white'
                        : 'text-slate-600 hover:text-[#112236]'
                    }`}
                  >
                    一般案例筆記
                  </button>
                </div>
              </div>

              {caseTab === 'star' ? (
                <StarCaseView
                  starCases={hubData.starCases}
                  showFavoritesOnly={showFavoritesOnly}
                  onSaveStarCase={handleSaveStarCase}
                  onDeleteStarCase={handleDeleteStarCase}
                />
              ) : (
                <ArticleSectionView
                  section={currentSectionConfig}
                  articles={hubData.articles}
                  showFavoritesOnly={showFavoritesOnly}
                  onSaveArticle={handleSaveArticle}
                  onDeleteArticle={handleDeleteArticle}
                />
              )}
            </div>
          ) : (
            <ArticleSectionView
              key={currentSectionConfig.id}
              section={currentSectionConfig}
              articles={hubData.articles}
              showFavoritesOnly={showFavoritesOnly}
              onSaveArticle={handleSaveArticle}
              onDeleteArticle={handleDeleteArticle}
            />
          )}
        </main>
      </div>

      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={hubData.articles}
        glossary={hubData.glossary}
        starCases={hubData.starCases}
        onNavigate={setActiveSection}
      />
    </div>
  );
};

export default App;

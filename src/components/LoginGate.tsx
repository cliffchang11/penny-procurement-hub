import { Lock, LogIn, ShieldAlert, Sparkles } from 'lucide-react';
import React from 'react';
import { BrandLogo } from './BrandLogo';

interface LoginGateProps {
  isFirebaseConfigured: boolean;
  authError: string | null;
  isLoading: boolean;
  onGoogleLogin: () => void;
  onDemoLogin: () => void;
}

export const LoginGate: React.FC<LoginGateProps> = ({
  isFirebaseConfigured,
  authError,
  isLoading,
  onGoogleLogin,
  onDemoLogin,
}) => {
  return (
    <div className="min-h-screen bg-[#F7F6F2] flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-[#E4E2DD] overflow-hidden">
        <div className="bg-[#1E3A5F] px-6 py-7 text-white flex items-center gap-3.5">
          <BrandLogo size="md" />
          <div>
            <div className="flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-300 mb-1">
              <Lock className="w-3 h-3" />
              <span>Private Knowledge Workspace</span>
            </div>
            <h1 className="text-xl font-bold tracking-tight">Penny&apos;s Procurement Hub</h1>
            <p className="text-xs text-slate-300 mt-0.5">Procurement · Sourcing · Supply Chain</p>
          </div>
        </div>

        <div className="p-6 space-y-5">
          <div className="text-sm text-slate-600 leading-relaxed">
            歡迎來到採購專業知識庫。為保護個人學習筆記、A.P.S. 檢定整理與 STAR 工作成果隱私，本網站採用<strong>全站私人模式</strong>，僅限授權的白名單帳號登入存取。
          </div>

          {authError && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
            >
              <ShieldAlert className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          {isFirebaseConfigured ? (
            <button
              type="button"
              disabled={isLoading}
              onClick={onGoogleLogin}
              className="w-full flex items-center justify-center gap-2.5 bg-[#1E3A5F] hover:bg-[#2A4D7A] disabled:opacity-60 text-white font-medium py-3 px-4 rounded-xl transition-colors cursor-pointer"
            >
              <LogIn className="w-4 h-4" />
              <span>{isLoading ? '驗證中...' : '使用 Google 帳號登入'}</span>
            </button>
          ) : (
            <div className="space-y-3">
              <div className="p-3.5 rounded-xl bg-[#F8F7F4] border border-[#E4E2DD] text-xs text-slate-600 leading-relaxed">
                偵測到尚未填入 Firebase 金鑰設定（<code>.env</code>）。您可以先使用本機體驗模式完整試用所有功能，資料將暫存於此瀏覽器中。
              </div>
              <button
                type="button"
                disabled={isLoading}
                onClick={onDemoLogin}
                className="w-full flex items-center justify-center gap-2 bg-[#1E3A5F] hover:bg-[#2A4D7A] disabled:opacity-60 text-white font-medium py-3 px-4 rounded-xl transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isLoading ? '載入中...' : '進入本機體驗模式（Penny）'}</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


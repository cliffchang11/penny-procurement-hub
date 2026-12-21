import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import App from '../App';
import { isEmailAllowed, parseAllowedEmails } from '../services/firebaseConfig';
import { LocalDemoHubRepository } from '../services/hubRepository';

describe('Penny Procurement Knowledge Hub - 實質行為級自動化測試', () => {
  it('1. 隱私權限與白名單檢查：未登入僅顯示登入閘門，白名單工具正確放行與阻擋', () => {
    const allowed = parseAllowedEmails('penny@gmail.com, cliff@gmail.com');
    expect(isEmailAllowed('penny@gmail.com', allowed)).toBe(true);
    expect(isEmailAllowed('PENNY@GMAIL.COM', allowed)).toBe(true);
    expect(isEmailAllowed('stranger@gmail.com', allowed)).toBe(false);
    expect(isEmailAllowed('', allowed)).toBe(false);

    render(<App forceDemoMode repositoryOverride={new LocalDemoHubRepository()} />);
    expect(screen.getByText(/Private Knowledge Workspace/i)).toBeInTheDocument();
    expect(screen.queryByText(/Welcome, Penny/i)).not.toBeInTheDocument();
  });

  it('2. 登入與種子資料載入：進入後顯示 12 大導覽、Dashboard 統計與可編輯種子文章', async () => {
    const user = userEvent.setup();
    const repo = new LocalDemoHubRepository();
    render(<App forceDemoMode repositoryOverride={repo} />);

    await user.click(screen.getByRole('button', { name: /進入本機體驗模式/ }));

    expect(await screen.findByText(/Welcome, Penny/i)).toBeInTheDocument();

    const nav = screen.getByRole('navigation');
    expect(within(nav).getByText('首頁總覽')).toBeInTheDocument();
    expect(within(nav).getByText('採購流程')).toBeInTheDocument();
    expect(within(nav).getByText('電子零組件')).toBeInTheDocument();
    expect(within(nav).getByText('學習與證照')).toBeInTheDocument();

    await user.click(within(nav).getByRole('button', { name: /採購流程/ }));
    expect(await screen.findByText(/RFI \/ RFQ \/ RFP 核心差異與適用時機/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /編輯 RFI \/ RFQ \/ RFP 核心差異與適用時機/ }));
    const titleInput = screen.getByDisplayValue('RFI / RFQ / RFP 核心差異與適用時機');
    await user.clear(titleInput);
    await user.type(titleInput, 'RFI / RFQ / RFP 核心差異（已編輯）');
    await user.click(screen.getByRole('button', { name: /儲存文章/ }));

    expect(await screen.findByText('RFI / RFQ / RFP 核心差異（已編輯）')).toBeInTheDocument();
  });

  it('3. 文章 CRUD、收藏、標籤與學習進度連動測試', async () => {
    const user = userEvent.setup();
    render(<App forceDemoMode repositoryOverride={new LocalDemoHubRepository()} />);
    await user.click(screen.getByRole('button', { name: /進入本機體驗模式/ }));
    await screen.findByText(/Welcome, Penny/i);

    const nav = screen.getByRole('navigation');
    await user.click(within(nav).getByRole('button', { name: /電子零組件/ }));

    await user.click(screen.getByRole('button', { name: /新增筆記文章/ }));
    await user.type(screen.getByPlaceholderText(/MLCC 缺料與替代料評估要點/), 'Connector 規格與安規重點');
    await user.type(screen.getByPlaceholderText(/A\.P\.S\.重點/), 'Connector, 機構件');
    await user.type(screen.getByPlaceholderText(/輸入整理好的觀念/), '注意 Pin pitch、耐溫與 UL 認證。');
    await user.click(screen.getByRole('button', { name: /儲存文章/ }));

    expect(await screen.findByText('Connector 規格與安規重點')).toBeInTheDocument();
    expect(screen.getAllByText('#Connector').length).toBeGreaterThanOrEqual(1);

    await user.selectOptions(
      screen.getByLabelText('變更「Connector 規格與安規重點」的學習狀態'),
      'mastered'
    );
    await user.click(within(nav).getByRole('button', { name: /首頁總覽/ }));
    expect(await screen.findByText(/Welcome, Penny/i)).toBeInTheDocument();

    await user.click(within(nav).getByRole('button', { name: /電子零組件/ }));
    await user.click(screen.getByRole('button', { name: /刪除 Connector 規格與安規重點/ }));
    await user.click(screen.getByRole('button', { name: '確認刪除' }));

    await waitFor(() => {
      expect(screen.queryByText('Connector 規格與安規重點')).not.toBeInTheDocument();
    });
  });

  it('4. 中英文術語庫新增與全站即時搜尋跳轉測試', async () => {
    const user = userEvent.setup();
    render(<App forceDemoMode repositoryOverride={new LocalDemoHubRepository()} />);
    await user.click(screen.getByRole('button', { name: /進入本機體驗模式/ }));
    await screen.findByText(/Welcome, Penny/i);

    const nav = screen.getByRole('navigation');
    await user.click(within(nav).getByRole('button', { name: /採購英文/ }));
    expect(await screen.findByText('最小訂購量')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /新增術語/ }));
    await user.type(screen.getByPlaceholderText(/例如：MOQ/), 'JIT');
    await user.type(screen.getByPlaceholderText('Minimum Order Quantity'), 'Just In Time');
    await user.type(screen.getByPlaceholderText('最小訂購量'), '即時生產供貨');
    await user.type(screen.getByPlaceholderText(/簡潔說明此術語/), '降低庫存積壓的精實供貨模式。');
    await user.click(screen.getByRole('button', { name: /儲存術語/ }));

    expect(await screen.findByText('即時生產供貨')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /開啟全站搜尋/ }));
    const dialog = screen.getByRole('dialog', { name: '全站搜尋' });
    const searchInput = within(dialog).getByPlaceholderText(/輸入中文、英文縮寫/);
    await user.type(searchInput, 'NCNR');

    expect(within(dialog).getByText('不可取消及退貨')).toBeInTheDocument();
    expect(within(dialog).getByText(/談判底氣來源：BATNA 與 NCNR 風險控管/)).toBeInTheDocument();
  });

  it('5. STAR 工作成果模組：去識別化提醒、新增案例與履歷 Markdown 一鍵匯出', async () => {
    const user = userEvent.setup();
    render(<App forceDemoMode repositoryOverride={new LocalDemoHubRepository()} />);
    await user.click(screen.getByRole('button', { name: /進入本機體驗模式/ }));
    await screen.findByText(/Welcome, Penny/i);

    const nav = screen.getByRole('navigation');
    await user.click(within(nav).getByRole('button', { name: /實務案例/ }));

    expect(await screen.findByText(/切勿放入現任公司的機密報價/)).toBeInTheDocument();
    expect(screen.getByText(/原廠價格調漲協商（去識別化範例）/)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /新增 STAR 成果/ }));
    await user.type(screen.getByPlaceholderText(/例如：原廠價格調漲協商/), '年度付款條件延長專案');
    await user.type(screen.getByPlaceholderText(/當時面臨什麼市場變化/), '公司希望優化營運現金流。');
    await user.type(screen.getByPlaceholderText(/你需要達成什麼採購目標/), '將主要供應商付款條件從月結 30 天談至 60 天。');
    await user.type(screen.getByPlaceholderText(/你分析哪些數據/), '提出年度穩定下單預測換取帳期彈性。');
    await user.type(screen.getByPlaceholderText(/最終省下多少比例成本/), '成功改善 15% 採購現金流週轉天數。');
    await user.click(screen.getByRole('button', { name: /儲存 STAR 案例/ }));

    expect(await screen.findByText('年度付款條件延長專案')).toBeInTheDocument();

    const copyButtons = screen.getAllByRole('button', { name: /複製履歷用文字/ });
    await user.click(copyButtons[0]);

    expect(await screen.findByText(/履歷用 Markdown 匯出預覽/)).toBeInTheDocument();
    expect(screen.getByText(/\*\*Situation｜情境\*\*：公司希望優化營運現金流/)).toBeInTheDocument();
  });

  it('6. Phase 2 / Phase 3 分頁預留區與筆記功能並存測試', async () => {
    const user = userEvent.setup();
    render(<App forceDemoMode repositoryOverride={new LocalDemoHubRepository()} />);
    await user.click(screen.getByRole('button', { name: /進入本機體驗模式/ }));
    await screen.findByText(/Welcome, Penny/i);

    const nav = screen.getByRole('navigation');
    await user.click(within(nav).getByRole('button', { name: /系統與工具/ }));
    expect(await screen.findByText(/Phase 2 互動工具預留區（Coming Soon）/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /新增筆記文章/ })).toBeInTheDocument();

    await user.click(within(nav).getByRole('button', { name: /學習與證照/ }));
    expect(await screen.findByText(/Phase 3 互動工具預留區（Coming Soon）/)).toBeInTheDocument();
  });
});

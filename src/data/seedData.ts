import type { Article, GlossaryTerm, StarCase } from '../types/hub';

const now = '2026-12-21T09:00:00.000Z';

export const INITIAL_ARTICLES: Article[] = [
  {
    id: 'art-rfi-rfq-rfp',
    sectionId: 'procurement-process',
    subTopic: 'RFI／RFQ／RFP 差異',
    title: 'RFI / RFQ / RFP 核心差異與適用時機',
    content: `在策略採購與新供應商開發階段，需依據需求明確度選擇正確的詢價文件：

1. RFI（Request for Information｜資訊徵詢書）
- 目的：探索市場有哪些潛在供應商、技術能力、產能與認證狀態。
- 時機：新專案初期、尋找替代料或開發新供應商（AVL 擴充前）。

2. RFQ（Request for Quotation｜報價邀請書）
- 目的：規格、圖面與料號已完全明確，邀請供應商針對單價、MOQ、Lead Time 與付款條件報價。
- 時機：比價、議價、標準電子零組件或機構件量產採購。

3. RFP（Request for Proposal｜建議徵求書）
- 目的：問題或目標明確，但解決方案尚待供應商提出完整計畫（含技術架構、導入時程、售後服務與總成本）。
- 時機：系統導入、委外加工或大型整合專案。`,
    tags: ['採購流程', 'RFI/RFQ/RFP', 'A.P.S.重點'],
    isFavorite: true,
    learningStatus: 'mastered',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-npi-mp-eol',
    sectionId: 'procurement-process',
    subTopic: 'NPI 新產品導入',
    title: 'NPI 新產品導入至 EOL 停產的採購管理重點',
    content: `科技業硬體採購需橫跨產品完整生命週期：

- NPI（EVT / DVT / PVT 階段）：
  - 重點：樣品交期（Sample Lead Time）、小量多樣採購、確認關鍵料件無停產風險、建立初步 AVL。
- MP（Mass Production 量產階段）：
  - 重點：確保穩定供貨（OTD）、執行 Cost Down、依 Forecast 備料與管理安全庫存、管控 MOQ 與 PPV。
- EOL（End of Life 停產階段）：
  - 收到原廠 PCN / PDN（產品變更／停產通知）時，立即盤點在製與售後維修需求，計算 LTB（Last Time Buy 最後下單量）並同步評估替代料（Second Source）。`,
    tags: ['NPI', 'EOL', 'LTB', '科技業實務'],
    isFavorite: true,
    learningStatus: 'in_progress',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-active-passive',
    sectionId: 'electronic-components',
    subTopic: '主動元件與被動元件',
    title: '電子零組件基礎：主動元件與被動元件分類',
    content: `電子製造業 BOM 表中最常見的兩大類元件：

1. 主動元件（Active Components）
- 特性：需要外部電源驅動，可進行訊號放大、開關或運算。
- 常見品項：IC（MCU、CPU、PMIC 電源管理 IC、Memory DRAM/Flash）、MOSFET、二極體（Diode）、電晶體（Transistor）。
- 採購特性：單價較高、原廠主導性強、交期波動大（需關注晶圓廠與封測產能）。

2. 被動元件（Passive Components）
- 特性：不需額外電源即可工作，主要用於濾波、儲能、分壓或保護電路。
- 常見品項：電阻（Resistor）、電容（Capacitor，如 MLCC）、電感（Inductor）、石英振盪器（Crystal）。
- 採購特性：用量大、單價低、常受包材與 MOQ / SPQ（最小包裝量）影響，適合導入 VMI 或集中採購。`,
    tags: ['電子零組件', 'MLCC', 'IC', 'BOM'],
    isFavorite: false,
    learningStatus: 'in_progress',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-cost-tco',
    sectionId: 'cost-analysis',
    subTopic: 'TCO 整體擁有成本',
    title: 'Cost Breakdown 成本拆解與 TCO 整體擁有成本',
    content: `科技業面試常考：「最低報價（Unit Price）等於最低成本嗎？」答案是否定的，應以 TCO（Total Cost of Ownership）評估。

TCO 組成面向：
1. 取得成本：單價、模具費（NRE / Tooling）、運費與關稅（依 Incoterms 而定）。
2. 持有與營運成本：MOQ 過高造成的庫存積壓資金成本、E&O 呆滯風險、倉儲費用。
3. 品質與異常成本：不良率造成的重工（Rework）、產線停線損失（Line Down）、RMA 退換貨處理成本。

Cost Breakdown（CBD）議價實務：
拆解「材料費 + 人工費 + 製造費用（Overhead） + 管銷與利潤」，針對占比最高或市場原物料已跌價的項目進行精準議價。`,
    tags: ['TCO', 'Cost Breakdown', '議價', '面試高頻'],
    isFavorite: true,
    learningStatus: 'to_review',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-ppv-moq',
    sectionId: 'cost-analysis',
    subTopic: 'PPV 採購價格差異',
    title: 'PPV 採購價格差異與價格級距管理',
    content: `PPV（Purchase Price Variance）用來衡量實際採購單價與標準成本（Standard Cost）之間的差異：
- 公式：PPV = (實際採購單價 - 標準成本) × 實際採購數量
- 負值（Favorable PPV）：實際買得比標準成本便宜，代表 Cost Down 成果。
- 正值（Unfavorable PPV）：代表漲價、急單空運或小量採購導致成本上升，需向主管說明原因（如現貨市場調貨、匯率波動）。

實務上可透過「價格級距（Price Break）」談判，將跨專案或跨季度的需求合併（Volume Consolidation），爭取下一級距的單價折扣。`,
    tags: ['PPV', 'MOQ', '成本分析'],
    isFavorite: false,
    learningStatus: 'to_review',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-qcds-avl',
    sectionId: 'supplier-management',
    subTopic: 'QCDS 品質、成本、交期、服務',
    title: '供應商績效評估（QCDS）與 AVL 管理原則',
    content: `AVL（Approved Vendor List｜合格供應商清單）是確保產品品質與供貨穩定的第一道防線。

Supplier Scorecard 四大構面（QCDS）：
- Q（Quality 品質）：進料檢驗合格率（IQC Pass Rate）、異常回覆速度（8D Report）。
- C（Cost 成本）：報價競爭力、年度 Cost Down 配合度、付款條件彈性。
- D（Delivery 交期）：OTD（On-Time Delivery 準時交貨率）、Lead Time 縮短能力、急單支援度。
- S（Service 服務）：業務/窗口配合度、技術支援、ESG 與合規文件配合。

Single Source vs. Dual Source：
關鍵料件應避免長期單一供應商（Single Source），建議至少建立 1 家替代料或第二供應商（Dual Source，例如 70% / 30% 分配），降低斷鏈與議價受制風險。`,
    tags: ['QCDS', 'AVL', 'Dual Source', '供應商管理'],
    isFavorite: false,
    learningStatus: 'in_progress',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-leadtime-safety-stock',
    sectionId: 'supply-chain',
    subTopic: 'Lead Time 交期',
    title: 'Lead Time 拆解與 Safety Stock 安全庫存觀念',
    content: `採購在看 Lead Time（L/T）時，不能只看供應商口頭報的週數，應拆解為：
1. 訂單處理與備料時間（Administrative + Material Prep）
2. 生產製造時間（Manufacturing L/T）
3. 運輸與報關時間（Transit + Customs Clearance）

安全庫存（Safety Stock）目的在於緩衝「需求預測誤差（Forecast Error）」與「供應商交期波動（Lead Time Variability）」。
若能透過 VMI（Vendor Managed Inventory，供應商管理庫存）或寄售（Consignment）模式，可將部分備料壓力轉移至供應商端 Hub 倉，兼顧供貨彈性與公司現金流。`,
    tags: ['Lead Time', 'Safety Stock', 'VMI', '交期管理'],
    isFavorite: false,
    learningStatus: 'to_review',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-batna-ncnr',
    sectionId: 'negotiation',
    subTopic: 'BATNA 最佳替代方案',
    title: '談判底氣來源：BATNA 與 NCNR 風險控管',
    content: `1. BATNA（Best Alternative to a Negotiated Agreement｜最佳替代方案）
談判前必須先確認「如果這次談判破裂，我還有什麼退路？」
- 採購的 BATNA 包含：已認證的 Second Source、替代料號設計變更可行性、現貨市場調貨成本評估。BATNA 越強，議價籌碼越大。

2. NCNR（Non-Cancellable, Non-Returnable｜不可取消及退貨條款）
原廠或代理商常對專用料或長交期 IC 要求簽署 NCNR。
- 風險：一旦客戶砍單或設變（ECN），庫存需由買方全額吸收。
- 談判防線：要求縮短 NCNR 鎖定視窗（例如從 12 週談至 6 週）、爭取特定比例可重新排程（Reschedule）、或要求在特定條件下可轉賣／調撥。`,
    tags: ['BATNA', 'NCNR', '議價與合約'],
    isFavorite: true,
    learningStatus: 'to_review',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-incoterms',
    sectionId: 'international-trade',
    subTopic: 'Incoterms 2020 國際貿易條規',
    title: 'Incoterms 2020 採購最常用四大貿易條件速查',
    content: `選擇貿易條件時，需同時確認「費用負擔點」與「風險移轉點」：

- EXW（Ex Works｜工廠交貨）：買方責任最大，需自行派車至賣方工廠提貨並辦理出口報關。
- FOB（Free On Board｜起運港船上交貨）：賣方負責出口報關與貨物裝上指定船隻，之後海運費與風險歸買方。（海運最常用）
- CIF（Cost, Insurance and Freight｜成本、保險費加運費）：賣方支付運費與保險至目的港，但貨物過船舷後風險仍歸買方。
- DDP（Delivered Duty Paid｜完稅後交貨）：賣方責任最大，包辦運輸、進口報關與關稅送達買方指定地點。`,
    tags: ['Incoterms 2020', 'FOB', 'DDP', '國際貿易'],
    isFavorite: false,
    learningStatus: 'mastered',
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'art-email-follow-up',
    sectionId: 'business-english',
    subTopic: '交期催促 Email',
    title: '採購英文實戰：交期催促與 Pull-in 請求句型',
    content: `常用商務英文句型（去識別化範本）：

1. 詢問最新出貨排程（Status Update）：
"Could you please provide the latest delivery schedule and tracking number for PO #XXXX?"

2. 請求提前交期（Pull-in Request）：
"Due to an urgent production schedule change, we would appreciate it if you could pull in the delivery of [Part Number] from [Date A] to [Date B]."

3. 交期延遲要求改善計畫（Recovery Plan）：
"Since the delay will impact our assembly line, please share a concrete recovery plan by EOD tomorrow, including partial shipment options."`,
    tags: ['採購英文', 'Email範本', 'Pull-in'],
    isFavorite: false,
    learningStatus: 'in_progress',
    createdAt: now,
    updatedAt: now,
  },
];

export const INITIAL_GLOSSARY: GlossaryTerm[] = [
  { id: 'gl-1', termEn: 'Purchase Requisition', acronym: 'PR', termZh: '請購單', category: '採購流程', definition: '內部需求單位向採購部門提出物料或服務購買申請的內部文件。', isFavorite: false, updatedAt: now },
  { id: 'gl-2', termEn: 'Purchase Order', acronym: 'PO', termZh: '採購訂單', category: '採購流程', definition: '買方開立給供應商具法律效力的正式訂購文件，載明品項、數量、單價與交期。', isFavorite: true, updatedAt: now },
  { id: 'gl-3', termEn: 'Request for Information', acronym: 'RFI', termZh: '資訊徵詢書', category: '採購流程', definition: '專案初期向潛在供應商蒐集公司背景、產能與技術能力的文件。', isFavorite: false, updatedAt: now },
  { id: 'gl-4', termEn: 'Request for Quotation', acronym: 'RFQ', termZh: '報價邀請書', category: '採購流程', definition: '規格已確定時，邀請供應商提供正式報價、MOQ 與交期。', isFavorite: true, updatedAt: now },
  { id: 'gl-5', termEn: 'Request for Proposal', acronym: 'RFP', termZh: '建議徵求書', category: '採購流程', definition: '針對複雜專案邀請供應商提出完整解決方案與報價的文件。', isFavorite: false, updatedAt: now },
  { id: 'gl-6', termEn: 'Bill of Materials', acronym: 'BOM', termZh: '物料清單', category: '電子零組件', definition: '組成單一產品所需的所有零組件、原材料、料號與用量的結構清單。', isFavorite: true, updatedAt: now },
  { id: 'gl-7', termEn: 'Approved Vendor List', acronym: 'AVL', termZh: '合格供應商清單', category: '供應商管理', definition: '經品質、技術與採購部門評鑑認證通過，允許採購下單的供應商名單。', isFavorite: true, updatedAt: now },
  { id: 'gl-8', termEn: 'Minimum Order Quantity', acronym: 'MOQ', termZh: '最小訂購量', category: '成本與價格', definition: '供應商單次接單所要求的最低訂購數量門檻。', isFavorite: false, updatedAt: now },
  { id: 'gl-9', termEn: 'Standard Package Quantity', acronym: 'SPQ', termZh: '最小包裝量', category: '電子零組件', definition: '電子元件原廠出貨的標準捲帶或包裝單位（如一捲 3,000 顆）。', isFavorite: false, updatedAt: now },
  { id: 'gl-10', termEn: 'Lead Time', acronym: 'L/T', termZh: '前置時間／交期', category: '交期與庫存', definition: '從下達採購訂單到貨物送達並完成收料所需的總時間。', isFavorite: true, updatedAt: now },
  { id: 'gl-11', termEn: 'Total Cost of Ownership', acronym: 'TCO', termZh: '整體擁有成本', category: '成本與價格', definition: '涵蓋採購單價、運輸關稅、庫存持有、品質異常與報廢等全生命週期成本。', isFavorite: true, updatedAt: now },
  { id: 'gl-12', termEn: 'Purchase Price Variance', acronym: 'PPV', termZh: '採購價格差異', category: '成本與價格', definition: '實際採購單價與系統標準成本之間的差額乘以採購數量。', isFavorite: false, updatedAt: now },
  { id: 'gl-13', termEn: 'On-Time Delivery', acronym: 'OTD', termZh: '準時交貨率', category: '交期與庫存', definition: '供應商依約定交期準時送達的訂單比例，為 KPI 核心指標之一。', isFavorite: false, updatedAt: now },
  { id: 'gl-14', termEn: 'Excess and Obsolete', acronym: 'E&O', termZh: '呆滯與過剩庫存', category: '交期與庫存', definition: '超過預期需求且短期內無法消耗，或因設變／停產而面臨報廢風險的庫存。', isFavorite: false, updatedAt: now },
  { id: 'gl-15', termEn: 'Vendor Managed Inventory', acronym: 'VMI', termZh: '供應商管理庫存', category: '交期與庫存', definition: '由供應商依據買方共享的消耗預測主動補貨，買方依實際領用結算。', isFavorite: false, updatedAt: now },
  { id: 'gl-16', termEn: 'Material Requirements Planning', acronym: 'MRP', termZh: '物料需求規劃', category: '交期與庫存', definition: '依據生產排程、BOM 與現有庫存，自動計算各料號淨需求與建議下單時間的系統邏輯。', isFavorite: false, updatedAt: now },
  { id: 'gl-17', termEn: 'New Product Introduction', acronym: 'NPI', termZh: '新產品導入', category: '採購流程', definition: '產品從研發試產（EVT/DVT/PVT）過渡到正式量產（MP）的關鍵階段。', isFavorite: false, updatedAt: now },
  { id: 'gl-18', termEn: 'End of Life', acronym: 'EOL', termZh: '產品停產', category: '採購流程', definition: '原廠宣布停止生產與供應特定料號，通常伴隨 LTB 通知。', isFavorite: false, updatedAt: now },
  { id: 'gl-19', termEn: 'Last Time Buy', acronym: 'LTB', termZh: '最後一次購買', category: '採購流程', definition: '料號停產前，原廠開放客戶下達最終備貨訂單的最後期限。', isFavorite: false, updatedAt: now },
  { id: 'gl-20', termEn: 'Non-Cancellable Non-Returnable', acronym: 'NCNR', termZh: '不可取消及退貨', category: '議價與合約', definition: '下單後買方不得取消訂單亦不得退貨的嚴格條款，常用於專用料或短缺時期。', isFavorite: true, updatedAt: now },
  { id: 'gl-21', termEn: 'Best Alternative to a Negotiated Agreement', acronym: 'BATNA', termZh: '最佳替代方案', category: '議價與合約', definition: '當談判無法達成協議時，己方所能採取的最佳備案，決定談判底氣。', isFavorite: false, updatedAt: now },
  { id: 'gl-22', termEn: 'Non-Disclosure Agreement', acronym: 'NDA', termZh: '保密協議', category: '議價與合約', definition: '雙方交換技術圖面、價格或商業機密前簽署的法律保密合約。', isFavorite: false, updatedAt: now },
  { id: 'gl-23', termEn: 'Engineering Change Notice', acronym: 'ECN', termZh: '工程變更通知', category: '電子零組件', definition: '研發或工程部門對產品規格、BOM 料號或製程進行修改的正式通知。', isFavorite: false, updatedAt: now },
  { id: 'gl-24', termEn: 'Return Merchandise Authorization', acronym: 'RMA', termZh: '退貨授權', category: '供應商管理', definition: '針對不良品向供應商申請退貨、維修或換貨的正式流程與編號。', isFavorite: false, updatedAt: now },
  { id: 'gl-25', termEn: 'Quality, Cost, Delivery, Service', acronym: 'QCDS', termZh: '品質、成本、交期、服務', category: '供應商管理', definition: '評量供應商綜合績效的四大黃金維度。', isFavorite: true, updatedAt: now },
];

export const INITIAL_STAR_CASES: StarCase[] = [
  {
    id: 'star-price-hike',
    title: '原廠價格調漲協商（去識別化範例）',
    category: '成本與議價',
    tags: ['原廠漲價', '價格談判', '年度合約'],
    situation: '上游半導體原廠因晶圓成本上升，通知下一季度核心控制料件價格全面調漲 8%。',
    task: '在不影響產線交期與供貨穩定的前提下，將季度採購成本漲幅壓至最低，守住年度 PPV 目標。',
    action: '1. 整理過去 12 個月歷史採購單價、年度預測採購量（Forecast）及同業市場行情。\n2. 同步盤點 AVL 中第二供應商（Second Source）的認證進度作為談判 BATNA。\n3. 與原廠業務及 PM 會議協商，提出「以年度總量承諾（Volume Commitment）換取價格緩衝」的階梯方案。',
    result: '最終將下一季度漲幅成功控制在 2%（較原通知減少 6% 漲幅），並爭取到現有在途訂單維持原價，顯著降低預期增加的採購支出。',
    isFavorite: true,
    createdAt: now,
    updatedAt: now,
  },
  {
    id: 'star-shortage-second-source',
    title: '關鍵 IC 交期延長與替代料緊急導入（去識別化範例）',
    category: '缺料與交期危機',
    tags: ['缺料處理', 'Second Source', '跨部門協作'],
    situation: '量產主力產品使用的電源管理 IC 原廠交期突然由 12 週延長至 26 週，若未及時處理將導致兩個月後產線停線（Line Down）。',
    task: '確保未來兩季生產排程不斷料，同時避免為搶現貨而支付過高的溢價成本。',
    action: '1. 立即與代理商鎖定剩餘在途庫存，並盤點現有在製工單優先順序。\n2. 主動搜尋市場 Pin-to-Pin 兼容料號，協調 RD 工程與品保部門啟動快速驗證（Fast-track Qualification）。\n3. 同步與替代料供應商談妥試產小量與後續量產價格階梯。',
    result: '於 4 週內完成替代料導入並取得工程承認，成功化解停線風險，維持 OTD 達標且整體料件成本維持與原物料持平。',
    isFavorite: false,
    createdAt: now,
    updatedAt: now,
  },
];


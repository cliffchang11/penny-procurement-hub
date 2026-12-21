import type { SectionId } from '../types/hub';

export interface SectionConfig {
  id: SectionId;
  number: string;
  titleZh: string;
  titleEn: string;
  shortDesc: string;
  phase: 1 | 2 | 3;
  subTopics: string[];
  comingSoonTools?: string[];
}

export const SECTIONS: SectionConfig[] = [
  {
    id: 'dashboard',
    number: '01',
    titleZh: '首頁總覽',
    titleEn: 'Dashboard',
    shortDesc: '快速搜尋、學習進度與收藏精選',
    phase: 1,
    subTopics: ['快速搜尋專業知識', '常用工具與文件', '近期學習進度', '待研究問題', '最近更新紀錄'],
  },
  {
    id: 'procurement-process',
    number: '02',
    titleZh: '採購流程',
    titleEn: 'Procurement Process',
    shortDesc: 'SOP 與工作規範',
    phase: 1,
    subTopics: [
      'PR／PO 請購與採購流程',
      'RFI／RFQ／RFP 差異',
      '詢價、比價、議價',
      'NPI 新產品導入',
      'MP 量產階段',
      'EOL 停產與 Last Time Buy',
      '採購 SOP 及流程圖',
    ],
  },
  {
    id: 'electronic-components',
    number: '03',
    titleZh: '電子零組件',
    titleEn: 'Electronic Components',
    shortDesc: '電子零組件百科',
    phase: 1,
    subTopics: [
      '主動元件與被動元件',
      'IC 與半導體',
      'PCB／PCBA',
      'Connector 與 Cable',
      '機構件與包材',
      '原廠及代理商分類',
      'BOM 與料號管理',
    ],
  },
  {
    id: 'cost-analysis',
    number: '04',
    titleZh: '成本與價格',
    titleEn: 'Cost Analysis',
    shortDesc: '報價與議價策略',
    phase: 1,
    subTopics: [
      'Cost Breakdown 成本拆解',
      'Cost Down 降價策略',
      'TCO 整體擁有成本',
      'MOQ 與價格級距',
      'PPV 採購價格差異',
      'Rebate 折讓與 Commission 佣金',
      '匯率與價格趨勢分析',
    ],
  },
  {
    id: 'supplier-management',
    number: '05',
    titleZh: '供應商管理',
    titleEn: 'Supplier Management',
    shortDesc: '評鑑與績效',
    phase: 1,
    subTopics: [
      '供應商開發與評選',
      'AVL 合格供應商清單',
      'Supplier Scorecard 績效評估',
      'QCDS 品質、成本、交期、服務',
      '供應商稽核',
      'Single／Dual Source 策略',
      '供應商風險管理',
    ],
  },
  {
    id: 'supply-chain',
    number: '06',
    titleZh: '交期與庫存',
    titleEn: 'Supply Chain',
    shortDesc: '交期、MRP 與庫存控制',
    phase: 1,
    subTopics: [
      'Lead Time 交期',
      'Forecast 需求預測',
      'Safety Stock 安全庫存',
      'MRP 物料需求規劃',
      'Shortage 缺料管理',
      'E&O 呆滯與過剩庫存',
      'VMI 與 JIT 管理',
      'OTD 準時交貨率',
    ],
  },
  {
    id: 'negotiation',
    number: '07',
    titleZh: '議價與合約',
    titleEn: 'Negotiation',
    shortDesc: '談判策略與合約條款',
    phase: 1,
    subTopics: [
      '議價技巧與策略',
      'BATNA 最佳替代方案',
      'Payment Terms 付款條件',
      'NDA 保密協議',
      'Purchase Agreement 採購合約',
      '品質及保固條款',
      'NCNR 不可取消及退貨條款',
    ],
  },
  {
    id: 'international-trade',
    number: '08',
    titleZh: '國際貿易',
    titleEn: 'International Trade',
    shortDesc: 'Incoterms 與進出口實務',
    phase: 1,
    subTopics: [
      'Incoterms 2020 國際貿易條規',
      'T/T、L/C、O/A 付款方式',
      'Invoice 與 Packing List',
      '進出口報關',
      '空運與海運',
      '關稅及運輸成本',
    ],
  },
  {
    id: 'tools-systems',
    number: '09',
    titleZh: '系統與工具',
    titleEn: 'Tools & Systems',
    shortDesc: 'ERP、Excel 與日常工具',
    phase: 2,
    subTopics: [
      'SAP MM／ERP',
      'Excel 常用公式',
      'Pivot Table 樞紐分析',
      'Power Query',
      'Power BI',
      '採購成本計算器',
      '供應商評分表',
      '常用工作範本',
    ],
    comingSoonTools: ['採購成本計算器', '多廠商報價比較矩陣', '供應商評分互動表', 'Excel / Email 範本庫'],
  },
  {
    id: 'business-english',
    number: '10',
    titleZh: '採購英文',
    titleEn: 'Business English',
    shortDesc: '中英文專業術語與書信',
    phase: 1,
    subTopics: [
      '採購專業術語中英文對照',
      '詢價及報價 Email',
      '議價 Email',
      '交期催促 Email',
      '異常處理 Email',
      '商務會議及談判用語',
    ],
  },
  {
    id: 'case-studies',
    number: '11',
    titleZh: '實務案例',
    titleEn: 'Case Studies',
    shortDesc: 'STAR 個人工作成果與案例分析',
    phase: 1,
    subTopics: [
      '個人工作成果紀錄（STAR）',
      '成本降低案例',
      '原廠價格調漲',
      '付款條件改善',
      '供應商交期異常',
      '缺料及替代料處理',
      '跨部門溝通與管理',
    ],
  },
  {
    id: 'career-development',
    number: '12',
    titleZh: '學習與證照',
    titleEn: 'Career Development',
    shortDesc: 'A.P.S. 檢定與轉職科技業準備',
    phase: 3,
    subTopics: [
      'A.P.S. 檢定筆記',
      'CPPS／CPSM 進階認證',
      '課程學習紀錄',
      '採購專業書籍',
      '大型科技公司職缺分析',
      '面試題庫',
      '個人能力盤點',
    ],
    comingSoonTools: ['A.P.S. 證照章節進度追蹤器', '科技業職缺能力比對表', '模擬面試題庫抽題器'],
  },
];

export const LEARNING_STATUS_LABELS: Record<'to_review' | 'in_progress' | 'mastered', string> = {
  to_review: '待複習',
  in_progress: '學習中',
  mastered: '已精熟',
};

export function getSectionById(id: SectionId): SectionConfig {
  return SECTIONS.find((s) => s.id === id) ?? SECTIONS[0];
}


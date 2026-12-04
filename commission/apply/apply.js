import { prepareBrand } from "/home/brand.js";
import { copyToClipboard } from "/home/clipboard.js";

prepareBrand();
window.lucide?.createIcons();
window.addEventListener("load", () => window.lucide?.createIcons(), { once: true });

const I18N = {
  en: {
    pageTitle: "Direct Application | 東雲 Megumi",
    brandHome: "東雲 Megumi Home",
    siteNav: "Site navigation",
    language: "Language",
    namePlaceholder: "e.g. Akira (@akira_vt)",
    startPlaceholder: "e.g. Ready now / January 2027",
    notesPlaceholder: "Target app, preferred shading style, extra outfits, or questions...",
    decreaseExpressions: "Decrease expressions",
    expressionCount: "Custom expression count",
    increaseExpressions: "Increase expressions",
    copyingMsg: "Copying...",
    copyFailedMsg: "Copy failed. Select the text below and copy it manually.",
    manualCopyLabel: "Text to copy manually",
    skip: "Skip to booking form",
    navHome: "Home",
    navModels: "Models",
    navCommissions: "Commissions",
    breadcrumbApply: "Direct Application",
    heroSub: "Direct 3D VTuber Model Application · Quote Builder, Contract & Email Booking",
    directBanner: "Official Direct Booking Form — Build your itemized estimate below, send via Gmail / email to dongyunmegumi@gmail.com, and sign the PDF Commission Agreement before transferring. Need buyer card protection? Book via VGen instead.",
    bookingTitle: "Direct Booking & Quote Builder",
    bookingLead: "Select your tier, options, and preferred payment schedule to calculate an itemized estimate, send via Gmail / email, or preview a printable Commission Agreement (PDF).",
    fTierLabel: "1. Quality Tier",
    optTierHP: "Hand-Painted 2D Style",
    optTierGR: "Game-Ready High-Detail",
    fFormatLabel: "2. Primary Delivery Format (1 Included)",
    includedLabel: "Included ($0)",
    fAddonsLabel: "3. Optional Add-ons",
    addDual: "Dual-Format Delivery (Both VRM & VRChat)",
    addMC2: "Magica Cloth 2 Physics (Hair & Cloth for Unity/VRChat/Warudo)",
    addArkit: "In-House 52 ARKit / Perfect Sync Blendshapes",
    addMmd: "MMD Blendshapes Support",
    addQuad: "Separate Quad-Topology Face Mesh (for external ARKit rigger)",
    addOutfit: "Extra Outfit (Starting rate)",
    addHair: "Extra Hairstyle (Starting rate)",
    addExpr: "Custom Facial Expressions (+$10 / each, 5 already free)",
    addBlend: "Complete Original Blender (.blend) Source File",
    addNoRef: "No Existing Character Reference Sheet (Concept Help)",
    addRush: "Faster Delivery (2–3 weeks, subject to slot confirmation)",
    fRightsLabel: "4. Rights, Privacy & Payment Schedule",
    subLicense: "License Scope",
    licContent: "Personal + Commercial Digital Content (Streams, YouTube, TikTok LIVE, MVs)",
    licMerch: "Commercial Merchandising (Physical / Digital Goods)",
    subPrivacy: "Privacy & Showcase",
    privPublic: "WIP & Final Showcase OK",
    privDebut: "Private Until Official 3D Debut",
    privNda: "Permanent Portfolio NDA",
    subPayment: "Payment Schedule & Transfer Method",
    pay4Stage: "4-Stage Milestones (30% / 25% / 25% / 20%)",
    pay2Stage: "50 / 50 Split (50% Deposit + 50% Final)",
    payFull: "100% Upfront Payment",
    methodWise: "Cross-Border Bank Transfer (Wise / HK Multi-Currency / SWIFT)",
    methodWire: "PayPal (Backup option if bank transfer is unavailable)",
    fClientLabel: "5. Your Contact & Character Info",
    lblName: "Your Name / VTuber Handle *",
    lblEmail: "Your Email Address *",
    lblStart: "Preferred Kickoff / Material Date",
    lblRef: "Reference Sheet Link (Google Drive / PNG / PSD)",
    lblNotes: "Style Preferences, Extra Details or Questions",
    sumKicker: "ESTIMATED DIRECT QUOTE",
    sumMilestones: "Selected Payment Schedule",
    sumFootnote: "Final exact price is confirmed by email after reviewing your character reference sheet. Contract (PDF) is signed before any deposit is sent.",
    btnGmail: "Open in Gmail (Web)",
    btnCopy: "Copy Inquiry Summary",
    btnCopyEmail: "Copy Email: dongyunmegumi@gmail.com",
    btnEmail: "Open Local Mail App (Mailto)",
    btnContract: "Preview / Print Contract (PDF)",
    backCommission: "← Back to Commission Info & Terms",
    backCommissionShort: "Back to Commission Info",
    vgenFallback: "Prefer card payment & VGen platform protection? Book on VGen →",
    contractHint: "Commission Agreement Preview (Print → Save as PDF)",
    btnPrintContract: "Print / Save PDF",
    btnClose: "Close",
    footerModels: "All Models",
    copiedMsg: "Copied! Paste it into your email to dongyunmegumi@gmail.com.",
    copiedEmailMsg: "Email address dongyunmegumi@gmail.com copied!",
    mailtoToast: "Inquiry summary copied! Trying to open your mail app — if nothing opens, use Gmail (Web) above or send to dongyunmegumi@gmail.com.",
    tlHP: "Estimated turnaround: ~6–8 weeks (~1.5–2 months)",
    tlGR: "Estimated turnaround: ~2 months+ (8–10 weeks)",
    tlRush: "Estimated turnaround: 2–3 weeks (Rush — confirm availability by email)",
    mStage4: ["Stage 1 · Deposit (30%)", "Stage 2 · Clay Mesh Approved (25%)", "Stage 3 · Textures Complete (25%)", "Stage 4 · Engine/Rigging & Final Delivery (20%)"],
    mStage2: ["Stage 1 · Deposit (50%)", "Stage 2 · Final Delivery (50%)"],
    mStage1: ["Full Upfront Payment (100%)"],
    emailSubject: "[3D VTuber Direct Commission Inquiry]"
  },
  ja: {
    pageTitle: "直接ご依頼フォーム | 東雲 Megumi",
    brandHome: "東雲 Megumi ホーム",
    siteNav: "サイトナビゲーション",
    language: "表示言語",
    namePlaceholder: "例：晶（@akira_vt）",
    startPlaceholder: "例：資料提出可能 / 2027年1月希望",
    notesPlaceholder: "使用予定のアプリ、塗りの好み、追加衣装、ご質問など",
    decreaseExpressions: "追加表情を減らす",
    expressionCount: "追加表情の数",
    increaseExpressions: "追加表情を増やす",
    copyingMsg: "コピー中…",
    copyFailedMsg: "コピーできませんでした。下のテキストを選択して手動でコピーしてください。",
    manualCopyLabel: "手動コピー用テキスト",
    skip: "予約フォームへ移動",
    navHome: "ホーム",
    navModels: "作品一覧",
    navCommissions: "ご依頼・お見積り",
    breadcrumbApply: "直接ご依頼フォーム",
    heroSub: "3D VTuberモデル直接ご依頼フォーム · 見積作成・契約書・メール予約",
    directBanner: "公式ダイレクトお申し込みフォーム — 下の項目から概算見積もりを作成し、Gmailまたはメールで dongyunmegumi@gmail.com へお送りください。ご入金前にPDF契約書を取り交わします。カード決済をご希望の場合はVGenをご利用ください。",
    bookingTitle: "お見積り＆直接予約フォーム",
    bookingLead: "プラン・オプション・お支払い方法を選ぶと概算見積もりと分割金額が計算されます。Gmail送信・内容コピー・契約書（PDF）プレビューが可能です。",
    fTierLabel: "1. クオリティプラン",
    optTierHP: "ピュア手描き2D調",
    optTierGR: "超高品質ゲーム水準",
    fFormatLabel: "2. 基本納品フォーマット（1種込み）",
    includedLabel: "基本料金込み（$0）",
    fAddonsLabel: "3. オプション追加",
    addDual: "両方納品（VRM ＋ VRChat Dual-Format）",
    addMC2: "Magica Cloth 2 物理対応（Unity/VRChat/Warudo用 髪・衣装）",
    addArkit: "ARKit 52種 / パーフェクトシンク制作（当方担当）",
    addMmd: "MMDモーフ対応",
    addQuad: "外部フェイシャル担当者向け 四角面頭部メッシュ単体渡し",
    addOutfit: "追加衣装（基本目安）",
    addHair: "追加髪型（基本目安）",
    addExpr: "追加表情（+$10 / 1種・基本5種無料）",
    addBlend: "Blender（.blend）元プロジェクトファイル一式",
    addNoRef: "デザイン三面図なし（デザイン補助込み）",
    addRush: "お急ぎ対応（2〜3週間・要スケジュール確認）",
    fRightsLabel: "4. 利用許諾・公開設定・お支払い",
    subLicense: "商用利用範囲",
    licContent: "個人利用 ＋ 商用デジタルコンテンツ（収益化配信・YouTube・TikTok LIVE・MV）",
    licMerch: "商用マーチャンダイジング（グッズ販売・再販製品）",
    subPrivacy: "実績公開・機密保持",
    privPublic: "制作過程・完成後の公開OK",
    privDebut: "正式3Dデビューまで非公開待機",
    privNda: "完全非公開NDA（ポートフォリオ掲載不可）",
    subPayment: "お支払いプラン・送金方法",
    pay4Stage: "4段階マイルストーン（30% / 25% / 25% / 20%）",
    pay2Stage: "2分割払い（前金50% ＋ 納品前50%）",
    payFull: "一括前払い（100%）",
    methodWise: "海外送金（Wise / 香港銀行マルチカレンシー / SWIFT電信送金）",
    methodWire: "PayPal（銀行送金が難しい場合の予備手段）",
    fClientLabel: "5. ご連絡先・キャラクター情報",
    lblName: "お名前 / 活動名・ID *",
    lblEmail: "メールアドレス *",
    lblStart: "ご希望の資料提出日・着手時期",
    lblRef: "設定資料リンク（Google Drive / PNG / PSD）",
    lblNotes: "理想のテイスト・ご要望・ご質問など",
    sumKicker: "ダイレクト概算お見積り",
    sumMilestones: "お支払いスケジュール",
    sumFootnote: "正確な最終お見積りは三面図を拝見後にメールで確定いたします。ご入金前にPDF契約書を取り交わします。",
    btnGmail: "Gmail（ブラウザ版）で作成",
    btnCopy: "見積・予約内容をコピー",
    btnCopyEmail: "メールアドレスをコピー（dongyunmegumi@gmail.com）",
    btnEmail: "標準メールアプリを開く",
    btnContract: "契約書（PDF）をプレビュー / 印刷",
    backCommission: "← 委託説明・利用規約ページへ戻る",
    backCommissionShort: "委託説明へ戻る",
    vgenFallback: "カード決済やVGen仲介をご希望の方はこちら（VGenへ）→",
    contractHint: "業務委託契約書プレビュー（印刷 → PDFとして保存）",
    btnPrintContract: "印刷 / PDF保存",
    btnClose: "閉じる",
    footerModels: "作品一覧",
    copiedMsg: "コピーしました！dongyunmegumi@gmail.com 宛てのメールに貼り付けてお送りください。",
    copiedEmailMsg: "メールアドレス（dongyunmegumi@gmail.com）をコピーしました！",
    mailtoToast: "内容をコピーしました。メールアプリの起動を試みます。開かない場合は「Gmail（ブラウザ版）」をご利用ください。",
    tlHP: "制作期間目安：着手から約6〜8週間（約1.5〜2ヶ月）",
    tlGR: "制作期間目安：着手から約2ヶ月〜（8〜10週間）",
    tlRush: "制作期間目安：2〜3週間（お急ぎ便・要事前確認）",
    mStage4: ["第1回 · 着手前金 (30%)", "第2回 · 白モデル承認時 (25%)", "第3回 · テクスチャ完成時 (25%)", "第4回 · エンジン設定・最終納品前 (20%)"],
    mStage2: ["第1回 · 着手前金 (50%)", "第2回 · 最終納品前 (50%)"],
    mStage1: ["一括前払い (100%)"],
    emailSubject: "[3D VTuber 直接制作のご相談]"
  },
  zh: {
    pageTitle: "直接委托申请 | 東雲 Megumi",
    brandHome: "東雲 Megumi 首页",
    siteNav: "站点导航",
    language: "显示语言",
    namePlaceholder: "例如：晶（@akira_vt）",
    startPlaceholder: "例如：资料已备齐 / 希望于 2027 年 1 月开工",
    notesPlaceholder: "使用软件、偏好渲染风格、额外服装需求或其他问题…",
    decreaseExpressions: "减少额外表情",
    expressionCount: "额外表情数量",
    increaseExpressions: "增加额外表情",
    copyingMsg: "正在复制…",
    copyFailedMsg: "复制失败，请选择下方文本并手动复制。",
    manualCopyLabel: "可手动复制的内容",
    skip: "跳到预约表单",
    navHome: "首页",
    navModels: "模型总览",
    navCommissions: "委托说明",
    breadcrumbApply: "直接委托申请",
    heroSub: "3D VTuber 模型直约申请表 · 报价估算、电子合同与邮件预约",
    directBanner: "官方直约申请表 — 在下方勾选需求算出预估总价，通过 Gmail 或复制发送至 dongyunmegumi@gmail.com，签约后再分期转账；需要平台担保刷卡也可选择 VGen。",
    bookingTitle: "直约报价计算器 & 预约表单",
    bookingLead: "勾选所需档位、加购项目和分期比例后，右侧实时算出总价与各阶段付款明细，支持一键跳 Gmail 网页版、复制文本或预览 PDF 电子合同。",
    fTierLabel: "1. 品质档位",
    optTierHP: "纯手绘 2D 风格",
    optTierGR: "超高质量游戏级",
    fFormatLabel: "2. 主交付格式（默认含 1 种）",
    includedLabel: "已包含（$0）",
    fAddonsLabel: "3. 可选加购项",
    addDual: "双格式交付（同时交付 VRM + VRChat）",
    addMC2: "Magica Cloth 2 物理配置（Unity/VRChat/Warudo 头发与服装）",
    addArkit: "我方直接制作全套 52 个 ARKit / Perfect Sync 表情",
    addMmd: "MMD 表情兼容",
    addQuad: "单独附带干净四边面头部网格（供第三方做 ARKit 面捕）",
    addOutfit: "额外服装（起步价，视复杂度确认）",
    addHair: "额外发型（起步价，视复杂度确认）",
    addExpr: "额外自定义表情（+$10 / 个，基础已免费含 5 个）",
    addBlend: "完整 Blender（.blend）原工程源文件",
    addNoRef: "暂无完整人设三视图（需辅助设定）",
    addRush: "加急制作（2–3 周，需先邮件确认档期）",
    fRightsLabel: "4. 授权范围、保密与分期方式",
    subLicense: "商用授权范围",
    licContent: "个人 + 商业数字内容（盈利直播 / YouTube / TikTok LIVE / MV）",
    licMerch: "商业周边衍生品（实体或数字商品售卖）",
    subPrivacy: "保密与作品展示",
    privPublic: "过程与成品可公开展示",
    privDebut: "正式 3D 出道前保密不透露",
    privNda: "永久保密协议 NDA（不进作品集）",
    subPayment: "付款分期与转账方式",
    pay4Stage: "四段式付款（30% 定金 / 25% 白膜 / 25% 贴图 / 20% 引擎与尾款）",
    pay2Stage: "50 / 50 两期付款（50% 定金 + 50% 尾款）",
    payFull: "一次性全款（100%）",
    methodWise: "跨境银行转账（Wise / 香港银行多币种账户 / 国际电汇 SWIFT）",
    methodWire: "PayPal（银行转账不便时的最后备用方案）",
    fClientLabel: "5. 联系信息与设定资料",
    lblName: "你的称呼 / 主播名或社交账号 *",
    lblEmail: "你的联系邮箱 *",
    lblStart: "预计提供资料日 / 期望开工时间",
    lblRef: "设定图网盘链接（PNG / JPG / PSD 皆可）",
    lblNotes: "偏好渲染风格、其他需求或想问的问题",
    sumKicker: "直约预估报价单",
    sumMilestones: "对应分期付款节点",
    sumFootnote: "最终准确报价以收到三视图评估复杂度后的邮件回复为准；双方签署电子委托合同后再付定金。",
    btnGmail: "在 Gmail 网页版打开并发送",
    btnCopy: "一键复制预约内容",
    btnCopyEmail: "复制收件邮箱 dongyunmegumi@gmail.com",
    btnEmail: "唤起系统邮件客户端 (Mailto)",
    btnContract: "预览 / 打印电子合同 (PDF)",
    backCommission: "← 返回委托说明与服务条款",
    backCommissionShort: "返回委托说明",
    vgenFallback: "更习惯刷卡或需要 VGen 平台交易保障？点此去 VGen 下单 →",
    contractHint: "电子委托合同预览（点击打印 → 另存为 PDF 即可签字回传）",
    btnPrintContract: "打印 / 导出 PDF",
    btnClose: "关闭",
    footerModels: "模型总览",
    copiedMsg: "已复制预约内容！直接粘贴到发往 dongyunmegumi@gmail.com 的邮件里即可。",
    copiedEmailMsg: "已复制邮箱地址：dongyunmegumi@gmail.com",
    mailtoToast: "已自动复制预约内容并尝试唤起本地邮件应用；若电脑未绑定邮件客户端无反应，请点上方「Gmail 网页版」或复制邮箱手动发送。",
    tlHP: "参考工期：正式开工后约 6–8 周（1.5–2 个月）",
    tlGR: "参考工期：正式开工后约 2 个月+（8–10 周）",
    tlRush: "参考工期：加急 2–3 周（需先确认当期排期空位）",
    mStage4: ["第 1 笔 · 签约启动定金 (30%)", "第 2 笔 · 白膜验收后 (25%)", "第 3 笔 · 贴图完成后 (25%)", "第 4 笔 · 引擎/绑定交付尾款 (20%)"],
    mStage2: ["第 1 笔 · 签约启动定金 (50%)", "第 2 笔 · 成品交付尾款 (50%)"],
    mStage1: ["一次性全款支付 (100%)"],
    emailSubject: "[3D VTuber 直约委托咨询]"
  }
};

const TIER_PRICE = { handpainted: 1000, gameready: 1500 };
const ADDON_FIXED = {
  dualFormat: { price: 100, labelKey: "addDual" },
  mc2: { price: 100, labelKey: "addMC2" },
  arkit: { price: 100, labelKey: "addArkit" },
  mmd: { price: 100, labelKey: "addMmd" },
  quadMesh: { price: 0, labelKey: "addQuad" },
  extraOutfit: { price: 400, plus: true, labelKey: "addOutfit" },
  extraHair: { price: 300, plus: true, labelKey: "addHair" }
};
const PERCENT_ADDONS = {
  blendFile: { rate: 0.30, labelKey: "addBlend" },
  noRef: { rate: 0.10, labelKey: "addNoRef" },
  rush: { rate: 0.40, labelKey: "addRush" }
};

let currentLang = detectInitialLang();
const form = document.getElementById("bookingForm");
const exprInput = document.getElementById("exprCount");
const dialog = document.getElementById("contractDialog");
const feedback = document.getElementById("copyFeedback");
const manualCopyBlock = document.getElementById("manualCopyBlock");
const manualCopyText = document.getElementById("manualCopyText");
let copyRequest = 0;

function detectInitialLang() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param && I18N[param]) return param;
  try {
    const saved = localStorage.getItem("megumi-commission-lang");
    if (saved && I18N[saved]) return saved;
  } catch {}
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("ja")) return "ja";
  if (nav.startsWith("zh")) return "zh";
  return "en";
}

function money(n, plus = false) {
  return `$${Math.round(n).toLocaleString("en-US")}${plus ? "+" : ""}`;
}

function computeQuote() {
  const data = new FormData(form);
  const tier = data.get("tier") || "gameready";
  const format = data.get("format") || "vrm";
  const checkedAddons = new Set(data.getAll("addon"));
  const exprCount = Math.max(0, Math.min(30, parseInt(exprInput.value || "0", 10) || 0));
  const license = data.get("license") || "content";
  const privacy = data.get("privacy") || "public";
  const paymentPlan = data.get("paymentPlan") || "fourStage";
  const payMethod = data.get("payMethod") || "direct";

  const t = I18N[currentLang];
  const base = TIER_PRICE[tier];
  let subtotal = base;
  let hasPlus = false;
  const lines = [{ label: tier === "handpainted" ? t.optTierHP : t.optTierGR, value: money(base) }];

  for (const [key, cfg] of Object.entries(ADDON_FIXED)) {
    if (!checkedAddons.has(key)) continue;
    subtotal += cfg.price;
    if (cfg.plus) hasPlus = true;
    lines.push({ label: t[cfg.labelKey], value: cfg.price === 0 ? "$0" : `+${money(cfg.price, cfg.plus)}` });
  }
  if (exprCount > 0) {
    const exprCost = exprCount * 10;
    subtotal += exprCost;
    lines.push({ label: `${t.addExpr.split(/[（(]/)[0].trim()} ×${exprCount}`, value: `+${money(exprCost)}` });
  }

  let total = subtotal;
  for (const [key, cfg] of Object.entries(PERCENT_ADDONS)) {
    if (!checkedAddons.has(key)) continue;
    const fee = Math.round(subtotal * cfg.rate);
    total += fee;
    lines.push({ label: `${t[cfg.labelKey]} (+${Math.round(cfg.rate * 100)}%)`, value: `+${money(fee)}` });
  }
  if (license === "merch") {
    const fee = Math.round(subtotal * 1.0);
    total += fee;
    lines.push({ label: `${t.licMerch} (+100%)`, value: `+${money(fee)}` });
  }
  if (privacy === "nda") {
    const fee = Math.round(subtotal * 0.15);
    total += fee;
    lines.push({ label: `${t.privNda} (+15%)`, value: `+${money(fee)}` });
  }

  const ratios =
    paymentPlan === "fourStage"
      ? [0.3, 0.25, 0.25, 0.2]
      : paymentPlan === "twoStage"
        ? [0.5, 0.5]
        : [1.0];
  const labels =
    paymentPlan === "fourStage" ? t.mStage4 : paymentPlan === "twoStage" ? t.mStage2 : t.mStage1;
  const milestones = ratios.map((r, i) => ({
    label: labels[i],
    amount: money(total * r, hasPlus)
  }));

  const timeline = checkedAddons.has("rush")
    ? t.tlRush
    : tier === "handpainted"
      ? t.tlHP
      : t.tlGR;

  return {
    tier,
    format,
    license,
    privacy,
    paymentPlan,
    payMethod,
    exprCount,
    hasPlus,
    total,
    lines,
    milestones,
    timeline,
    clientName: document.getElementById("clientName").value.trim(),
    clientEmail: document.getElementById("clientEmail").value.trim(),
    targetStart: document.getElementById("targetStart").value.trim(),
    refLink: document.getElementById("refLink").value.trim(),
    clientNotes: document.getElementById("clientNotes").value.trim()
  };
}

function formatSummaryText(q) {
  const t = I18N[currentLang];
  const fmtName = q.format === "vrm" ? "VRM (Warudo / VSeeFace / 3tene)" : "VRChat (Unitypackage + FBX)";
  const privName = q.privacy === "nda" ? t.privNda : q.privacy === "debut" ? t.privDebut : t.privPublic;
  const licName = q.license === "merch" ? t.licMerch : t.licContent;
  const methodName = q.payMethod === "paypal" ? t.methodWire : t.methodWise;

  const itemLines = q.lines.map((l) => `- ${l.label}: ${l.value}`).join("\n");
  const msLines = q.milestones.map((m) => `- ${m.label}: ${m.amount} USD`).join("\n");

  const labels = currentLang === "zh" ? {
    client: "委托人 / 主播名",
    email: "联系邮箱",
    start: "预计提供资料 / 开工时间",
    ref: "设定图链接",
    notSet: "（暂未填写）",
    flexible: "（协商确定）",
    attachEmail: "（将在发送邮件时附带图片/PSD）",
    secQuote: "--- 选择项目与报价明细 ---",
    fmt: "主交付格式",
    lic: "授权范围",
    priv: "保密与公开",
    method: "转账方式",
    total: "预估总价",
    secPay: "--- 分期付款节点 ---",
    notes: "风格偏好 / 补充说明",
    none: "（无）"
  } : currentLang === "ja" ? {
    client: "お名前 / 活動名",
    email: "メールアドレス",
    start: "ご希望の資料提出 / 着手時期",
    ref: "設定資料リンク",
    notSet: "（未記入）",
    flexible: "（要相談）",
    attachEmail: "（メールに画像を添付予定）",
    secQuote: "--- ご選択内容とお見積り内訳 ---",
    fmt: "基本納品フォーマット",
    lic: "商用利用範囲",
    priv: "公開設定",
    method: "送金方法",
    total: "概算合計金額",
    secPay: "--- お支払いスケジュール ---",
    notes: "ご要望・ご質問など",
    none: "（なし）"
  } : {
    client: "Client Name / Handle",
    email: "Client Email",
    start: "Preferred Start / Ref Date",
    ref: "Reference Sheet Link",
    notSet: "(Not provided yet)",
    flexible: "(Flexible)",
    attachEmail: "(Will attach PNG/JPG/PSD to this email)",
    secQuote: "--- Selection & Quote Breakdown ---",
    fmt: "Primary Format",
    lic: "License",
    priv: "Privacy",
    method: "Transfer Method",
    total: "Estimated Total",
    secPay: "--- Payment Schedule ---",
    notes: "Notes / Style Preferences",
    none: "(None)"
  };

  return [
    `${t.emailSubject} ${q.clientName || ""}`.trim(),
    ``,
    `${labels.client}: ${q.clientName || labels.notSet}`,
    `${labels.email}: ${q.clientEmail || labels.notSet}`,
    `${labels.start}: ${q.targetStart || labels.flexible}`,
    `${labels.ref}: ${q.refLink || labels.attachEmail}`,
    ``,
    labels.secQuote,
    `${labels.fmt}: ${fmtName}`,
    `${labels.lic}: ${licName}`,
    `${labels.priv}: ${privName}`,
    `${labels.method}: ${methodName}`,
    itemLines,
    `${labels.total}: ${money(q.total, q.hasPlus)} USD`,
    q.timeline,
    ``,
    labels.secPay,
    msLines,
    ``,
    `${labels.notes}:`,
    q.clientNotes || labels.none
  ].join("\n");
}

let lastQuoteText = "";

function renderQuote() {
  const q = computeQuote();
  const t = I18N[currentLang];
  const quoteTotalEl = document.getElementById("quoteTotal");
  const nextQuoteText = `${money(q.total, q.hasPlus)} USD`;
  quoteTotalEl.textContent = nextQuoteText;
  if (lastQuoteText && lastQuoteText !== nextQuoteText) {
    quoteTotalEl.classList.remove("is-updated");
    void quoteTotalEl.offsetWidth;
    quoteTotalEl.classList.add("is-updated");
  }
  lastQuoteText = nextQuoteText;
  document.getElementById("quoteTimeline").textContent = q.timeline;

  document.getElementById("quoteBreakdown").innerHTML = q.lines
    .map((l) => `<div><dt>${escapeHtml(l.label)}</dt><dd>${escapeHtml(l.value)}</dd></div>`)
    .join("");

  document.getElementById("milestoneList").innerHTML = q.milestones
    .map((m) => `<li>${escapeHtml(m.label)}: <strong>${escapeHtml(m.amount)} USD</strong></li>`)
    .join("");

  const subject = encodeURIComponent(`${t.emailSubject} ${q.clientName || "3D VTuber"}`);
  const body = encodeURIComponent(formatSummaryText(q));
  document.getElementById("emailBtn").href = `mailto:dongyunmegumi@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById("gmailBtn").href = `https://mail.google.com/mail/?view=cm&fs=1&to=dongyunmegumi@gmail.com&su=${subject}&body=${body}`;
}

function buildContractHtml(q) {
  const today = new Date().toISOString().slice(0, 10);
  const t = I18N[currentLang];
  const rows = q.lines
    .map((l) => `<tr><td>${escapeHtml(l.label)}</td><td>${escapeHtml(l.value)} USD</td></tr>`)
    .join("");
  const msRows = q.milestones
    .map((m) => `<tr><td>${escapeHtml(m.label)}</td><td>${escapeHtml(m.amount)} USD</td></tr>`)
    .join("");

  if (currentLang === "zh") {
    return `
      <h2>3D VTUBER 模型委托制作协议（直约电子合同）</h2>
      <p><strong>日期：</strong>${today} &nbsp;|&nbsp; <strong>制作方：</strong>東雲 Megumi (<code>dongyunmegumi@gmail.com</code> · <code>x.com/DongyunMegumi</code>)<br/>
      <strong>委托方：</strong>${escapeHtml(q.clientName || "____________________")} &nbsp;|&nbsp; <strong>委托方邮箱：</strong>${escapeHtml(q.clientEmail || "____________________")}</p>
      <h3>1. 制作范围与预估报价</h3>
      <p><strong>主交付格式：</strong>${q.format === "vrm" ? "VRM (Warudo / VSeeFace / 3tene)" : "VRChat (Unitypackage + FBX)"}<br/>
      <strong>期望开工时间：</strong>${escapeHtml(q.targetStart || "看到三视图后确认")} &nbsp;|&nbsp; <strong>${escapeHtml(q.timeline)}</strong><br/>
      <strong>设定资料链接：</strong>${escapeHtml(q.refLink || "随邮件附件提供")}</p>
      <table><thead><tr><th>项目</th><th>金额 (USD)</th></tr></thead><tbody>${rows}<tr><th>预估总价（收到三视图后最终确认）</th><th>${money(q.total, q.hasPlus)} USD</th></tr></tbody></table>
      <h3>2. 分期付款节点与转账方式</h3>
      <p><strong>付款方式：</strong>${escapeHtml(q.payMethod === "paypal" ? t.methodWire : t.methodWise)}（收款账户将在合同确认后单独提供）。</p>
      <table><thead><tr><th>阶段</th><th>金额 (USD)</th></tr></thead><tbody>${msRows}</tbody></table>
      <p>收到对应阶段款项后启动该阶段制作；已进入制作阶段的款项不予退还。若因制作方原因中止，未开始阶段的已付款项全额退还。</p>
      <h3>3. 修改、版权授权与保密约定</h3>
      <ul>
        <li><strong>修改范围：</strong>在白膜、贴图与最终调试节点包含合理修改（不包含推翻重做或新增服装设计）；交付后 7 日内免费修复漏绑定或物理问题。</li>
        <li><strong>版权与署名：</strong>制作方保留模型原始著作权及署名权（<code>@DongyunMegumi</code>）。委托方获得专属、不可转让的个人及盈利数字内容（直播/YouTube/TikTok LIVE/MV）使用权，无额外费用。${q.license === "merch" ? "已包含商业周边衍生品授权（+100%）。" : "实体或数字周边售卖需另加 +100% 商用周边授权。"}严禁转售或再分发模型文件。</li>
        <li><strong>保密选项：</strong>${q.privacy === "nda" ? "永久保密协议 NDA（+15%）：制作方不得在公开作品集展示本模型。" : q.privacy === "debut" ? "正式 3D 出道前保密（$0）：制作方在委托方正式 3D 出道前不公开过程与成品。" : "制作方可在署名委托方的前提下展示制作过程与成品。"}</li>
      </ul>
      <div class="contract-sigs">
        <div class="contract-sig-box"><strong>制作方签章与日期：</strong><br/><br/>東雲 Megumi / ${today}</div>
        <div class="contract-sig-box"><strong>委托方签字与日期：</strong><br/><br/>___________________________ / ____-__-__</div>
      </div>`;
  }

  if (currentLang === "ja") {
    return `
      <h2>3D VTuberモデル制作業務委託契約書（ダイレクト契約）</h2>
      <p><strong>作成日：</strong>${today} &nbsp;|&nbsp; <strong>制作者（乙）：</strong>東雲 Megumi (<code>dongyunmegumi@gmail.com</code> · <code>x.com/DongyunMegumi</code>)<br/>
      <strong>ご依頼者（甲）：</strong>${escapeHtml(q.clientName || "____________________")} &nbsp;|&nbsp; <strong>メール：</strong>${escapeHtml(q.clientEmail || "____________________")}</p>
      <h3>1. 制作内容および概算お見積り</h3>
      <p><strong>基本納品フォーマット：</strong>${q.format === "vrm" ? "VRM (Warudo / VSeeFace / 3tene)" : "VRChat (Unitypackage + FBX)"}<br/>
      <strong>ご希望着手時期：</strong>${escapeHtml(q.targetStart || "資料拝見後に確定")} &nbsp;|&nbsp; <strong>${escapeHtml(q.timeline)}</strong><br/>
      <strong>設定資料URL：</strong>${escapeHtml(q.refLink || "メール添付")}</p>
      <table><thead><tr><th>項目</th><th>金額 (USD)</th></tr></thead><tbody>${rows}<tr><th>概算合計（三面図確認後に確定）</th><th>${money(q.total, q.hasPlus)} USD</th></tr></tbody></table>
      <h3>2. お支払いスケジュール・送金方法</h3>
      <p><strong>送金方法：</strong>${escapeHtml(q.payMethod === "paypal" ? t.methodWire : t.methodWise)}（振込先詳細は合意後に別途ご案内します）。</p>
      <table><thead><tr><th>マイルストーン</th><th>金額 (USD)</th></tr></thead><tbody>${msRows}</tbody></table>
      <p>各工程の着金確認後に作業を開始します。着手済み工程のご返金はできません。乙の都合により中止する場合、未着手工程分は全額返金いたします。</p>
      <h3>3. 修正・著作権・機密保持</h3>
      <ul>
        <li><strong>修正対応：</strong>各チェックポイントにて合理的な範囲の修正を行います（大幅な仕様変更・新規衣装追加は別途見積り）。納品後 7 日以内の不具合は無償修正します。</li>
        <li><strong>著作権・利用許諾：</strong>モデルの原著作権は乙に帰属します（クレジット表記：<code>@DongyunMegumi</code>）。甲には譲渡不可の独占利用権（個人利用・収益化配信・YouTube・TikTok LIVE・MV 等、追加料金 $0）を付与します。${q.license === "merch" ? "グッズ等マーチャンダイジング権（+100%）を含みます。" : "グッズ販売には別途 +100% ライセンスが必要です。"}データの再配布・転売は厳禁です。</li>
        <li><strong>公開設定：</strong>${q.privacy === "nda" ? "永久非公開 NDA（+15%）：乙は本モデルをポートフォリオ等に公開しません。" : q.privacy === "debut" ? "正式 3D デビューまで非公開（$0）：甲の正式デビューまで乙は進捗・完成品を公開しません。" : "乙は甲をクレジットした上で進捗・完成品を実績として公開できるものとします。"}</li>
      </ul>
      <div class="contract-sigs">
        <div class="contract-sig-box"><strong>制作者（乙）署名・日付：</strong><br/><br/>東雲 Megumi / ${today}</div>
        <div class="contract-sig-box"><strong>ご依頼者（甲）署名・日付：</strong><br/><br/>___________________________ / ____-__-__</div>
      </div>`;
  }

  return `
    <h2>3D VTUBER MODEL COMMISSION AGREEMENT (DIRECT BOOKING)</h2>
    <p><strong>Date:</strong> ${today} &nbsp;|&nbsp; <strong>Artist:</strong> 東雲 Megumi (<code>dongyunmegumi@gmail.com</code> · <code>x.com/DongyunMegumi</code>)<br/>
    <strong>Client:</strong> ${escapeHtml(q.clientName || "____________________")} &nbsp;|&nbsp; <strong>Client Email:</strong> ${escapeHtml(q.clientEmail || "____________________")}</p>

    <h3>1. Scope of Work &amp; Estimated Quote</h3>
    <p><strong>Primary Delivery Format:</strong> ${q.format === "vrm" ? "VRM (Warudo / VSeeFace / 3tene)" : "VRChat (Unitypackage + FBX)"}<br/>
    <strong>Target Kickoff / Schedule:</strong> ${escapeHtml(q.targetStart || "To be confirmed upon ref sheet review")} &nbsp;|&nbsp; <strong>${escapeHtml(q.timeline)}</strong><br/>
    <strong>Reference Material URL:</strong> ${escapeHtml(q.refLink || "Attached via email")}</p>
    <table>
      <thead><tr><th>Item</th><th>Amount (USD)</th></tr></thead>
      <tbody>${rows}<tr><th>Estimated Total (Confirmed upon ref review)</th><th>${money(q.total, q.hasPlus)} USD</th></tr></tbody>
    </table>

    <h3>2. Payment Schedule &amp; Transfer Method</h3>
    <p><strong>Method:</strong> ${escapeHtml(q.payMethod === "paypal" ? t.methodWire : t.methodWise)} (Transfer details provided separately after agreement confirmation).</p>
    <table>
      <thead><tr><th>Milestone Stage</th><th>Amount (USD)</th></tr></thead>
      <tbody>${msRows}</tbody>
    </table>
    <p>Work on each milestone starts upon cleared receipt of that stage's payment. Once work on a stage begins, that stage's payment is non-refundable. If the Artist cancels before completion, all unworked stage funds are refunded in full.</p>

    <h3>3. Revisions, Intellectual Property &amp; Privacy</h3>
    <ul>
      <li><strong>Revisions:</strong> Reasonable feedback revisions are included at each milestone checkpoint; major redesigns after approval incur extra fees. Bug/rigging fixes are covered free within 7 days of final delivery.</li>
      <li><strong>Copyright &amp; Usage:</strong> Artist retains underlying modeling copyright and credit (<code>@DongyunMegumi</code>). Client receives exclusive, non-transferable rights for Personal use and Commercial Digital Content (monetized streaming, YouTube, TikTok LIVE, MVs) at $0 extra.${q.license === "merch" ? " Commercial Merchandising (+100%) is included for physical/digital goods." : " Commercial Merchandising requires an additional +100% license."} Redistribution or resale of model files is strictly prohibited.</li>
      <li><strong>Privacy / NDA:</strong> ${q.privacy === "nda" ? "Permanent NDA (+15%): Artist shall not showcase this model in public portfolios." : q.privacy === "debut" ? "Debut Embargo ($0): Artist will keep WIPs private and withhold public showcase until Client's official 3D debut." : "Artist may share WIPs and finished renders with credit to Client."}</li>
    </ul>

    <div class="contract-sigs">
      <div class="contract-sig-box">
        <strong>Artist Signature &amp; Date:</strong><br/><br/>東雲 Megumi / ${today}
      </div>
      <div class="contract-sig-box">
        <strong>Client Signature &amp; Date:</strong><br/><br/>___________________________ / ____-__-__
      </div>
    </div>
  `;
}

function applyLanguage(lang) {
  currentLang = I18N[lang] ? lang : "en";
  document.documentElement.lang = currentLang === "zh" ? "zh-CN" : currentLang === "ja" ? "ja" : "en";
  try {
    localStorage.setItem("megumi-commission-lang", currentLang);
  } catch {}
  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.langBtn === currentLang));
  });
  const dict = I18N[currentLang];
  document.title = dict.pageTitle;
  copyRequest++;
  feedback.textContent = "";
  manualCopyBlock.hidden = true;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) el.textContent = dict[key];
  });
  for (const attribute of ["placeholder", "aria-label"]) {
    document.querySelectorAll(`[data-i18n-${attribute}]`).forEach((el) => {
      const key = el.getAttribute(`data-i18n-${attribute}`);
      if (dict[key] !== undefined) el.setAttribute(attribute, dict[key]);
    });
  }
  document.querySelectorAll('a[href^="/commission/"]').forEach((link) => {
    if (link.getAttribute("href").startsWith("/commission/apply")) return;
    link.href = `/commission/?lang=${currentLang}`;
  });
  renderQuote();
}

function escapeHtml(str) {
  return String(str).replace(/[&<>"']/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
}

async function copyText(text, successMsg) {
  const request = ++copyRequest;
  feedback.textContent = I18N[currentLang].copyingMsg;
  manualCopyBlock.hidden = true;
  const copied = await copyToClipboard(text);
  if (request !== copyRequest) return;
  feedback.textContent = copied ? successMsg : I18N[currentLang].copyFailedMsg;
  if (!copied) {
    manualCopyText.value = text;
    manualCopyBlock.hidden = false;
    manualCopyText.focus({ preventScroll: true });
    manualCopyText.select();
  }
}

document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
  btn.addEventListener("click", () => applyLanguage(btn.dataset.langBtn));
});

form.addEventListener("input", renderQuote);
form.addEventListener("change", renderQuote);

document.getElementById("exprMinus").addEventListener("click", () => {
  exprInput.value = Math.max(0, (parseInt(exprInput.value || "0", 10) || 0) - 1);
  renderQuote();
});
document.getElementById("exprPlus").addEventListener("click", () => {
  exprInput.value = Math.min(30, (parseInt(exprInput.value || "0", 10) || 0) + 1);
  renderQuote();
});

document.getElementById("copyBtn").addEventListener("click", () => {
  copyText(formatSummaryText(computeQuote()), I18N[currentLang].copiedMsg);
});
document.getElementById("copyEmailBtn").addEventListener("click", () => {
  copyText("dongyunmegumi@gmail.com", I18N[currentLang].copiedEmailMsg);
});
document.getElementById("emailBtn").addEventListener("click", () => {
  copyText(formatSummaryText(computeQuote()), I18N[currentLang].mailtoToast);
});

document.getElementById("contractBtn").addEventListener("click", () => {
  document.getElementById("contractDocument").innerHTML = buildContractHtml(computeQuote());
  dialog.showModal();
});
document.getElementById("closeContractBtn").addEventListener("click", () => dialog.close());
document.getElementById("printContractBtn").addEventListener("click", () => window.print());

applyLanguage(currentLang);

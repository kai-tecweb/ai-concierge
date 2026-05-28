"use client";

import { useState, useMemo, useRef, useEffect } from "react";

/* ===== Types ===== */
type Status = "new" | "ai" | "done";

interface Inquiry {
  id: number;
  company: string;
  name: string;
  email: string;
  initial: string;
  color: string;
  plan: string;
  channel: string;
  subject: string;
  status: Status;
  time: string;
  receivedAt: string;
  unread: boolean;
  body: string;
  tags: string[];
  aiTime: number;
  aiDraft: string;
  confidence: number;
}

/* ===== Icons ===== */
function Icon({ name, size = 16, stroke = 1.75 }: { name: string; size?: number; stroke?: number }) {
  const p = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none" as const,
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  switch (name) {
    case "search": return <svg {...p}><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>;
    case "inbox": return <svg {...p}><path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11Z"/></svg>;
    case "sparkles": return <svg {...p}><path d="M12 3l1.6 4.2L18 9l-4.4 1.8L12 15l-1.6-4.2L6 9l4.4-1.8Z"/><path d="M19 14l.8 1.9L22 17l-2.2.8L19 20l-.8-2.1L16 17l2.2-1.1Z"/></svg>;
    case "dashboard": return <svg {...p}><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg>;
    case "mail": return <svg {...p}><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>;
    case "settings": return <svg {...p}><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z"/></svg>;
    case "bell": return <svg {...p}><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>;
    case "help": return <svg {...p}><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><path d="M12 17h.01"/></svg>;
    case "reload": return <svg {...p}><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>;
    case "send": return <svg {...p}><path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/></svg>;
    case "edit": return <svg {...p}><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4Z"/></svg>;
    case "template": return <svg {...p}><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>;
    case "more": return <svg {...p}><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>;
    case "archive": return <svg {...p}><rect x="2" y="3" width="20" height="5" rx="1"/><path d="M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"/><path d="M10 12h4"/></svg>;
    case "user-plus": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6"/><path d="M22 11h-6"/></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>;
    case "check": return <svg {...p}><polyline points="20 6 9 17 4 12"/></svg>;
    case "tag": return <svg {...p}><path d="M20.59 13.41 13.42 20.58a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82Z"/><circle cx="7" cy="7" r="1.5"/></svg>;
    case "chevron-down": return <svg {...p}><polyline points="6 9 12 15 18 9"/></svg>;
    case "file": return <svg {...p}><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><polyline points="14 2 14 8 20 8"/></svg>;
    default: return null;
  }
}

/* ===== Status Badge ===== */
function StatusBadge({ status }: { status: Status }) {
  const map: Record<Status, { cls: string; label: string }> = {
    new: { cls: "new", label: "未対応" },
    ai: { cls: "ai", label: "AI提案済" },
    done: { cls: "done", label: "対応完了" },
  };
  const s = map[status];
  return (
    <span className={`status ${s.cls}`}>
      <span className="d"></span>{s.label}
    </span>
  );
}

/* ===== Sample Data ===== */
const INQUIRIES: Inquiry[] = [
  {
    id: 1,
    company: "株式会社山田商事",
    name: "山田 健司",
    email: "yamada@yamada-shoji.co.jp",
    initial: "山",
    color: "linear-gradient(135deg,#60A5FA,#3B82F6)",
    plan: "未契約・見込客",
    channel: "問い合わせフォーム",
    subject: "サービス料金について",
    status: "ai",
    time: "本日 10:23",
    receivedAt: "2026/05/28 (木) 10:23",
    unread: false,
    body: "お世話になっております。料金プランについて詳しく知りたいのですが、月額費用と年間契約の場合の違いを教えていただけますでしょうか。\nまた、複数名での利用を想定しているのですが、ユーザー追加の費用も教えてください。",
    tags: ["料金", "新規問い合わせ"],
    aiTime: 1.8,
    aiDraft: "山田商事 ご担当者様\n\nお問い合わせいただきありがとうございます。AI Concierge 営業担当でございます。\n\n料金プランにつきましては、月額スタンダードプランが 19,800円（税別） 、年間契約の場合は2ヶ月分お得な 198,000円（税別） でご利用いただけます。\nユーザー追加は1名あたり月額 2,200円（税別） となっております。\n\n詳細な資料をお送りすることも可能ですので、お気軽にご連絡ください。\nまた、貴社のご利用人数・ご利用シーンをお伺いできましたら、最適なプランをご提案差し上げます。\n\n引き続きどうぞよろしくお願いいたします。",
    confidence: 96,
  },
  {
    id: 2,
    company: "田中 恵美子 様",
    name: "田中 恵美子",
    email: "tanaka.emiko@example.jp",
    initial: "田",
    color: "linear-gradient(135deg,#F472B6,#EC4899)",
    plan: "Standard",
    channel: "メール",
    subject: "解約手続きの方法を教えてください",
    status: "new",
    time: "本日 09:41",
    receivedAt: "2026/05/28 (木) 09:41",
    unread: true,
    body: "いつもお世話になっております。\n諸事情によりサービスの利用を停止することになりました。\n解約手続きの方法と、解約後のデータの取り扱いについて教えてください。\n月末までに手続きを終えたいと考えております。",
    tags: ["解約"],
    aiTime: 2.1,
    aiDraft: "田中様\n\nこの度はサービスをご利用いただきありがとうございました。解約手続きについてご案内いたします。\n\n【手続き方法】\n  1. 管理画面右上のアカウントメニューより「設定」を開く\n  2. 「プラン・契約」タブの最下部「解約申請」をクリック\n  3. 確認画面でパスワードを入力し確定\n\n【解約後のデータ】\n  ・解約後30日間は復元が可能です\n  ・31日目以降は全データを完全に削除いたします\n  ・解約前に CSV / JSON でのエクスポートが可能です\n\n月末までのご希望、承知いたしました。お手続きでご不明点がございましたらいつでもお問い合わせください。\nまたのご利用を心よりお待ちしております。",
    confidence: 94,
  },
  {
    id: 3,
    company: "有限会社 木村設計",
    name: "木村 拓也",
    email: "kimura@kimura-design.jp",
    initial: "木",
    color: "linear-gradient(135deg,#34D399,#10B981)",
    plan: "Business",
    channel: "メール",
    subject: "請求書の送付先変更のお願い",
    status: "done",
    time: "昨日 17:12",
    receivedAt: "2026/05/27 (水) 17:12",
    unread: false,
    body: "お世話になっております。\n7月分以降の請求書を、経理部門のメールアドレスに送付先を変更していただきたく、ご連絡いたしました。\n新しい送付先は accounting@kimura-design.jp です。\nお手数ですがよろしくお願いいたします。",
    tags: ["請求", "情報変更"],
    aiTime: 1.4,
    aiDraft: "木村様\n\nご連絡いただきありがとうございます。請求書の送付先変更について、対応いたしました。\n\n7月分のご請求より、新しい送付先 accounting@kimura-design.jp 宛にお送りいたします。\n念のため、初回送付時に元のメールアドレスにも CC でお送りいたしますので、着信をご確認ください。\n\n今後ともよろしくお願いいたします。",
    confidence: 98,
  },
  {
    id: 4,
    company: "佐藤 義和 様",
    name: "佐藤 義和",
    email: "y.sato@example.com",
    initial: "佐",
    color: "linear-gradient(135deg,#FBBF24,#F59E0B)",
    plan: "未契約・見込客",
    channel: "問い合わせフォーム",
    subject: "導入事例を資料でほしい",
    status: "ai",
    time: "昨日 15:30",
    receivedAt: "2026/05/27 (水) 15:30",
    unread: false,
    body: "はじめまして。\n貴社サービスの導入を検討しております。\n他社での導入事例をまとめた資料があれば、PDFなどでお送りいただけますでしょうか。\n弊社は社員数およそ80名の製造業です。",
    tags: ["資料請求", "導入検討"],
    aiTime: 1.6,
    aiDraft: "佐藤様\n\nお問い合わせいただきありがとうございます。AI Concierge セールス担当でございます。\n\n導入事例集（2026年最新版・PDF）をご用意しております。製造業のお客様の事例も多数掲載しておりますので、佐藤様のご検討に役立つかと存じます。\n\n本メールに添付してお送りいたしましたので、ご確認ください。\nまた、貴社の業務内容に近い事例をピックアップした個別資料の作成も承っております。30分程度のオンラインミーティングでヒアリングさせていただけますと、より具体的なご提案が可能です。\n\nご都合のよい日時を3つほどお知らせいただけますと幸いです。\n何卒よろしくお願いいたします。",
    confidence: 91,
  },
  {
    id: 5,
    company: "株式会社クリエイト東海",
    name: "中村 直樹",
    email: "nakamura@create-tokai.co.jp",
    initial: "中",
    color: "linear-gradient(135deg,#A78BFA,#8B5CF6)",
    plan: "Business（トライアル中）",
    channel: "メール",
    subject: "複数拠点での利用は可能ですか？",
    status: "new",
    time: "昨日 11:08",
    receivedAt: "2026/05/27 (水) 11:08",
    unread: true,
    body: "お世話になっております。\n現在、本社のみでトライアル利用させていただいておりますが、本契約に際して名古屋・大阪の支社でも同時利用したいと考えております。\n複数拠点での利用は同じ契約のままで可能でしょうか。\nまた、拠点ごとに管理権限を分けることはできますか？",
    tags: ["契約", "機能確認"],
    aiTime: 2.4,
    aiDraft: "中村様\n\nお問い合わせいただきありがとうございます。AI Concierge カスタマーサクセスでございます。\n\n複数拠点でのご利用について、もちろん同じ契約のままご利用いただけます。\n\n【拠点運用について】\n  ・契約数に応じたユーザーシートを各拠点で自由に分配可能\n  ・拠点ごとに「ワークスペース」を作成し、データを分離可能\n  ・全社横断のダッシュボードで利用状況を一元把握\n\n【権限管理】\n  ・拠点ごとに「拠点管理者」を任命可能\n  ・本社管理者は全拠点の権限を持つ「スーパー管理者」として運用可能\n  ・監査ログにより各管理者の操作履歴を追跡可能\n\nトライアル期間中に複数拠点運用を試していただけるよう、設定をお手伝いさせていただきます。\n来週、30分程度のオンラインミーティングはいかがでしょうか。何卒よろしくお願いいたします。",
    confidence: 89,
  },
];

/* ===== Main App ===== */
export default function Home() {
  const [items, setItems] = useState<Inquiry[]>(INQUIRIES);
  const [selectedId, setSelectedId] = useState<number>(1);
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState<string | null>(null);
  const [regenerating, setRegenerating] = useState(false);
  const [popOpen, setPopOpen] = useState(false);
  const [editing, setEditing] = useState(false);
  const popRef = useRef<HTMLDivElement>(null);

  const counts = useMemo(() => ({
    all: items.length,
    new: items.filter(i => i.status === "new").length,
    ai: items.filter(i => i.status === "ai").length,
    done: items.filter(i => i.status === "done").length,
  }), [items]);

  const filtered = useMemo(() => items
    .filter(i => filter === "all" ? true : i.status === filter)
    .filter(i => {
      if (!query.trim()) return true;
      const q = query.toLowerCase();
      return i.subject.toLowerCase().includes(q)
        || i.company.toLowerCase().includes(q)
        || i.name.toLowerCase().includes(q)
        || i.body.toLowerCase().includes(q);
    }),
    [items, filter, query]);

  const current = items.find(i => i.id === selectedId) || filtered[0] || null;

  useEffect(() => {
    setEditing(false);
    if (current) {
      setItems(prev => prev.map(i => i.id === current.id ? { ...i, unread: false } : i));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedId]);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) setPopOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  const showToast = (text: string) => {
    setToast(text);
    setTimeout(() => setToast(null), 2400);
  };

  const handleSend = () => {
    if (!current) return;
    setItems(prev => prev.map(i => i.id === current.id ? { ...i, status: "done" } : i));
    showToast("返信を送信しました。ステータスを「対応完了」に更新しました");
    setEditing(false);
  };

  const handleRegenerate = () => {
    setRegenerating(true);
    setTimeout(() => {
      setRegenerating(false);
      showToast("AI返信案を再生成しました");
    }, 1400);
  };

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <div className="brand-mark">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3l1.8 4.6L18 9l-4.2 1.6L12 15l-1.8-4.4L6 9l4.2-1.4Z"/>
              <path d="M19 15l.8 1.8L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-1.2Z"/>
            </svg>
          </div>
          <div className="brand-name">AI <em>Concierge</em></div>
        </div>

        <nav className="nav" aria-label="primary">
          <a href="#"><Icon name="dashboard" size={14}/> ダッシュボード</a>
          <a href="#" className="active"><Icon name="mail" size={14}/> 問い合わせ</a>
          <a href="#"><Icon name="settings" size={14}/> 設定</a>
        </nav>

        <div className="h-spacer"></div>

        <div className="h-search">
          <Icon name="search" size={14} />
          <input
            placeholder="件名・顧客名・本文で検索…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          <kbd>⌘K</kbd>
        </div>

        <button className="h-icon" title="ヘルプ"><Icon name="help" /></button>
        <button className="h-icon" title="通知"><Icon name="bell" /><span className="dot"></span></button>
        <div className="h-avatar" title="サポートチーム">SA</div>
      </header>

      {/* Main */}
      <div className="main">
        {/* Left: List */}
        <aside className="list">
          <div className="list-head">
            <div className="list-title">
              <h2>問い合わせ一覧</h2>
              <span className="count">{filtered.length} / {items.length} 件</span>
            </div>
            <div className="filters">
              <button
                className={`filter-chip ${filter === "all" ? "active" : ""}`}
                onClick={() => setFilter("all")}
              >
                すべて <span className="n">{counts.all}</span>
              </button>
              <button
                className={`filter-chip ${filter === "new" ? "active" : ""}`}
                onClick={() => setFilter("new")}
              >
                <span className="swatch" style={{ background: "var(--st-new-dot)" }}></span>
                未対応 <span className="n">{counts.new}</span>
              </button>
              <button
                className={`filter-chip ${filter === "ai" ? "active" : ""}`}
                onClick={() => setFilter("ai")}
              >
                <span className="swatch" style={{ background: "var(--st-ai-dot)" }}></span>
                AI提案済 <span className="n">{counts.ai}</span>
              </button>
              <button
                className={`filter-chip ${filter === "done" ? "active" : ""}`}
                onClick={() => setFilter("done")}
              >
                <span className="swatch" style={{ background: "var(--st-done-dot)" }}></span>
                対応完了 <span className="n">{counts.done}</span>
              </button>
            </div>
          </div>

          <div className="list-scroll">
            {filtered.map(it => (
              <div
                key={it.id}
                className={`list-item ${current && it.id === current.id ? "selected" : ""} ${it.unread ? "unread" : ""}`}
                onClick={() => setSelectedId(it.id)}
              >
                <div className="li-top">
                  <span className="li-from">{it.company}</span>
                  <span className="li-time">{it.time}</span>
                </div>
                <div className="li-subject">{it.subject}</div>
                <div className="li-meta">
                  <StatusBadge status={it.status} />
                  {it.unread && <span className="unread-pill" title="未読"></span>}
                </div>
              </div>
            ))}
            {filtered.length === 0 && (
              <div style={{ padding: "32px 18px", textAlign: "center", color: "var(--text-3)", fontSize: 13 }}>
                該当する問い合わせがありません
              </div>
            )}
          </div>
        </aside>

        {/* Right: Detail */}
        <main className="detail">
          {!current ? (
            <div style={{ display: "grid", placeItems: "center", height: "100%", color: "var(--text-3)" }}>
              問い合わせを選択してください
            </div>
          ) : (
            <div className="detail-inner">
              {/* Title row */}
              <div className="detail-head">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <h1>{current.subject}</h1>
                  <div className="detail-meta">
                    <StatusBadge status={current.status} />
                    <span className="sep">·</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <Icon name="clock" size={13}/>{current.receivedAt} 受信
                    </span>
                    <span className="sep">·</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6 }}>
                      <Icon name="tag" size={13}/>{current.tags.join("、")}
                    </span>
                    <span className="sep">·</span>
                    <span>{current.channel}</span>
                  </div>
                </div>
                <div className="detail-actions">
                  <button className="btn sm" title="担当者を割り当てる">
                    <Icon name="user-plus" size={13}/> 担当割当
                  </button>
                  <button className="btn sm" title="アーカイブ"><Icon name="archive" size={13}/></button>
                  <button className="btn sm" title="その他"><Icon name="more" size={13}/></button>
                </div>
              </div>

              {/* Customer chip */}
              <div className="customer">
                <div className="av" style={{ background: current.color }}>{current.initial}</div>
                <div className="who">
                  <div className="name">
                    {current.name}{" "}
                    <span style={{ fontWeight: 400, color: "var(--text-2)" }}>· {current.company}</span>
                  </div>
                  <div className="email">{current.email}</div>
                </div>
                <div className="sep-v"></div>
                <div className="fact">
                  <span className="k">顧客区分</span>
                  <span className="v">{current.plan}</span>
                </div>
                <div className="sep-v"></div>
                <div className="fact">
                  <span className="k">チャネル</span>
                  <span className="v">{current.channel}</span>
                </div>
                <div className="sep-v"></div>
                <div className="fact">
                  <span className="k">過去の対応</span>
                  <span className="v">{((current.id * 3) % 6) + 1} 件</span>
                </div>
              </div>

              {/* Customer message */}
              <div className="msg">
                <div className="msg-head">
                  <div className="msg-from-row">
                    <div className="av" style={{ background: current.color, width: 28, height: 28, fontSize: 12 }}>
                      {current.initial}
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <div className="msg-from">
                        {current.name} <span className="em">&lt;{current.email}&gt;</span>
                      </div>
                      <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>{current.company}</div>
                    </div>
                  </div>
                  <span className="msg-time">{current.receivedAt}</span>
                </div>
                <div className="msg-body">{current.body}</div>
              </div>

              {/* AI suggested reply */}
              <div className="ai-card">
                <div className="ai-head">
                  <div className="ai-head-l">
                    <span className="ai-sparkle"><Icon name="sparkles" size={14} stroke={2}/></span>
                    <div>
                      <div className="ai-label">✨ AIが返信案を作成しました</div>
                      <span className="ai-sub">
                        過去の対応履歴・FAQ・ナレッジから自動生成 · 信頼度 {current.confidence}%
                      </span>
                    </div>
                  </div>
                  <span className="ai-timing">
                    <span style={{ color: "#F59E0B" }}>⚡</span>
                    <span>{current.aiTime}秒で生成</span>
                  </span>
                </div>

                <div className="ai-body-wrap">
                  <div
                    className={`ai-body${regenerating ? " regen" : ""}`}
                    contentEditable={editing && !regenerating}
                    suppressContentEditableWarning
                    key={current.id + (regenerating ? "_r" : "") + (editing ? "_e" : "")}
                  >
                    {current.aiDraft}
                  </div>
                </div>

                <div className="ai-meta-row">
                  <span className="chip"><span className="label">トーン:</span><span className="v">丁寧</span></span>
                  <span className="chip"><span className="label">長さ:</span><span className="v">標準</span></span>
                  <span className="chip"><span className="label">参照:</span><span className="v">FAQ #12, 料金ポリシー §3</span></span>
                </div>

                <div className="ai-foot">
                  <div style={{ fontSize: 11.5, color: "var(--text-3)" }}>
                    {editing ? "編集モード · 内容を直接編集できます" : "返信案はそのまま、または編集して送信できます"}
                  </div>
                  <div className="ai-foot-r">
                    <div className="pop-wrap" ref={popRef}>
                      <button className="btn link" onClick={() => setPopOpen(o => !o)}>
                        <Icon name="template" size={14}/> テンプレートから選ぶ
                        <Icon name="chevron-down" size={12}/>
                      </button>
                      {popOpen && (
                        <div className="pop">
                          <div className="pop-title">テンプレートから返信</div>
                          {[
                            { t: "料金プランのご案内", s: "見込み顧客への料金回答 · 標準" },
                            { t: "資料請求への返信", s: "事例集 PDF を添付してご案内" },
                            { t: "解約手続きのご案内", s: "手続き手順とデータ取り扱い" },
                            { t: "トライアル延長のご案内", s: "トライアル中の顧客向け" },
                          ].map((p, i) => (
                            <div
                              key={i}
                              className="pop-item"
                              onClick={() => {
                                setPopOpen(false);
                                showToast(`テンプレート「${p.t}」を適用しました`);
                              }}
                            >
                              <div className="ico"><Icon name="file" size={14}/></div>
                              <div>
                                <div className="t1">{p.t}</div>
                                <div className="t2">{p.s}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                    <button className="btn" onClick={handleRegenerate} disabled={regenerating}>
                      <Icon name="reload" size={14}/> 再生成する
                    </button>
                    <button
                      className="btn primary"
                      onClick={() => editing ? handleSend() : setEditing(true)}
                    >
                      {editing
                        ? <><Icon name="send" size={14}/> 送信する</>
                        : <><Icon name="edit" size={14}/> この返信を編集して送信</>
                      }
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Toast */}
      <div className={`toast${toast ? " show" : ""}`}>
        <Icon name="check" size={14} stroke={2.4} />
        <span>{toast}</span>
      </div>
    </div>
  );
}

"use client";

import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
  AreaChart, Area
} from "recharts";

// ─── DATA ──────────────────────────────────────────────────────────────────

const stockinsData = [
  { month: "Nov", fullAssist: 7097, selfPay: 306, total: 7403 },
  { month: "Dec", fullAssist: 7681, selfPay: 617, total: 8298 },
  { month: "Jan", fullAssist: 8659, selfPay: 583, total: 9242 },
];

const grievancesData = [
  { month: "Nov", fullAssist: 2760, selfPay: 2, total: 2776 },
  { month: "Dec", fullAssist: 2728, selfPay: 3, total: 2744 },
  { month: "Jan", fullAssist: 2871, selfPay: 9, total: 2880 },
];

const crData = [
  { month: "Nov", fullAssist: 38.89, selfPay: 0.70, total: 37.50 },
  { month: "Dec", fullAssist: 35.52, selfPay: 0.50, total: 33.10 },
  { month: "Jan", fullAssist: 33.16, selfPay: 1.54, total: 31.16 },
];

const c2bImData = [
  { month: "Oct", gfd: 6856, imRaised: 761, imRaisedPct: 11.10, imApproved: 172, raisedToApproved: 22.60 },
  { month: "Nov", gfd: 6507, imRaised: 653, imRaisedPct: 10.04, imApproved: 161, raisedToApproved: 24.66 },
  { month: "Dec", gfd: 5902, imRaised: 555, imRaisedPct: 9.40, imApproved: 124, raisedToApproved: 22.34 },
  { month: "Jan", gfd: 5115, imRaised: 446, imRaisedPct: 8.72, imApproved: 92, raisedToApproved: 20.63 },
];

const c2dImData = [
  { month: "Oct", gfd: 0, imRaised: 0, imRaisedPct: 0, imApproved: 0, raisedToApproved: 0 },
  { month: "Nov", gfd: 88, imRaised: 0, imRaisedPct: 0, imApproved: 0, raisedToApproved: 0 },
  { month: "Dec", gfd: 1018, imRaised: 78, imRaisedPct: 7.66, imApproved: 13, raisedToApproved: 16.67 },
  { month: "Jan", gfd: 3017, imRaised: 309, imRaisedPct: 10.24, imApproved: 56, raisedToApproved: 18.12 },
];

const sellerSiData = [
  { month: "Nov", c2bSI: 11187, c2dSI: 420, totalSI: 11607, c2bGrievance: 9891, c2dGrievance: 143, totalGrievance: 10034, npsC2B: 38.77, npsC2D: null, totalNPS: 38.11 },
  { month: "Dec", c2bSI: 10940, c2dSI: 1927, totalSI: 12867, c2bGrievance: 9307, c2dGrievance: 439, totalGrievance: 9746, npsC2B: 46.64, npsC2D: 53.85, totalNPS: 46.80 },
  { month: "Jan", c2bSI: 9836, c2dSI: 3774, totalSI: 13610, c2bGrievance: 8995, c2dGrievance: 1057, totalGrievance: 10052, npsC2B: 68.79, npsC2D: 55.00, totalNPS: 65.00 },
];

const selfPayNpsData = [
  { month: "Nov", nps: 40.30 },
  { month: "Dec", nps: 55.06 },
  { month: "Jan", nps: 52.21 },
];

const grievanceCategoryData = [
  { category: "Document Related", c2b: 65, fullAssist: 41, selfPay: 30, grandTotal: 63 },
  { category: "Refund Related", c2b: 23, fullAssist: 8, selfPay: 10, grandTotal: 22 },
  { category: "Legal", c2b: 13, fullAssist: 0, selfPay: 30, grandTotal: 12 },
  { category: "Car Delivery", c2b: 0, fullAssist: 38, selfPay: 10, grandTotal: 2 },
  { category: "Inspection", c2b: 0, fullAssist: 10, selfPay: 0, grandTotal: 1 },
];

const fullAssistGrievanceBreakdown = [
  { category: "Price related", jan: 71.75, grandTotal: 54.56 },
  { category: "Pickup related", jan: 1.39, grandTotal: 13.52 },
  { category: "Payment/Deduction", jan: 7.76, grandTotal: 5.35 },
  { category: "Holdback related", jan: 1.94, grandTotal: 1.57 },
  { category: "RCT", jan: 0.55, grandTotal: 1.10 },
  { category: "Document related", jan: 0.28, grandTotal: 1.26 },
  { category: "Deal cancellation", jan: 0.55, grandTotal: 0.79 },
];

const detractorReasonsDec = [
  { name: "Dissatisfied with final price", value: 37.50 },
  { name: "Unhappy with staff interaction", value: 31.25 },
  { name: "Others", value: 12.50 },
  { name: "App/Web experience", value: 6.25 },
  { name: "Hectic negotiation", value: 6.25 },
  { name: "Too many documents", value: 6.25 },
];

const detractorReasonsJan = [
  { name: "Others", value: 22.50 },
  { name: "Dissatisfied with final price", value: 30.00 },
  { name: "Unhappy with staff interaction", value: 20.00 },
  { name: "Pickup experience", value: 12.50 },
  { name: "Hectic negotiation", value: 7.50 },
  { name: "App/Web experience", value: 5.00 },
  { name: "Inspection concerns", value: 2.50 },
];

const topDetractorReasons = [
  { reason: "Lower price than expected", category: "ProcessClarity", count: 11, pct: 33 },
  { reason: "Poor communication", category: "PartnerInteraction", count: 5, pct: 15 },
  { reason: "Last-minute price dispute", category: "PickupPayment", count: 2, pct: 6 },
  { reason: "No updates on timelines", category: "ProcessClarity", count: 2, pct: 6 },
  { reason: "Document/paperwork confusion", category: "ProcessClarity", count: 2, pct: 6 },
  { reason: "Findings not explained clearly", category: "InspectionExp", count: 2, pct: 6 },
  { reason: "Next steps not explained", category: "ProcessClarity", count: 1, pct: 3 },
  { reason: "RTO/loan closure not explained", category: "ProcessClarity", count: 1, pct: 3 },
  { reason: "Hidden charges / fee unclear", category: "ProcessClarity", count: 1, pct: 3 },
  { reason: "Price changed after commitment", category: "ProcessClarity", count: 1, pct: 3 },
  { reason: "Not polite/rude", category: "PartnerInteraction", count: 1, pct: 3 },
  { reason: "Dealer delayed pickup", category: "PickupPayment", count: 1, pct: 3 },
  { reason: "No-show / late arrival", category: "PickupPayment", count: 1, pct: 3 },
  { reason: "Partial payment instead of full", category: "PickupPayment", count: 1, pct: 3 },
];

const complaintCategories = [
  { name: "Process Clarity", value: 67, color: "#e8b83d" },
  { name: "Partner Interaction", value: 18, color: "#63b3ed" },
  { name: "Pickup & Payment", value: 15, color: "#f687b3" },
  { name: "Inspection Experience", value: 6, color: "#68d391" },
];

const PIE_COLORS = ["#e8b83d", "#63b3ed", "#f687b3", "#68d391", "#a78bfa", "#fc8181"];
const CC = { fullAssist: "#63b3ed", selfPay: "#e8b83d", total: "#68d391", c2b: "#a78bfa", c2d: "#f687b3" };

// ─── HELPERS ───────────────────────────────────────────────────────────────

function Badge({ label, color = "blue" }: { label: string; color?: string }) {
  const m: Record<string, string> = {
    blue: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    yellow: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
    green: "bg-green-500/20 text-green-300 border-green-500/30",
    red: "bg-red-500/20 text-red-300 border-red-500/30",
    purple: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  };
  return <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium border ${m[color] || m.blue}`}>{label}</span>;
}

function SectionTitle({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="section-header px-5 py-3 mb-6 rounded-lg">
      <h2 className="text-xl font-bold text-white">{title}</h2>
      {subtitle && <p className="text-sm text-blue-200/70 mt-0.5">{subtitle}</p>}
    </div>
  );
}

function InsightBox({ children, type = "info" }: { children: React.ReactNode; type?: "info" | "warning" | "success" | "alert" }) {
  const s = {
    info: "bg-blue-900/20 border-blue-500/30 text-blue-100",
    warning: "bg-yellow-900/20 border-yellow-500/30 text-yellow-100",
    success: "bg-green-900/20 border-green-500/30 text-green-100",
    alert: "bg-red-900/20 border-red-500/30 text-red-100",
  };
  const icons = { info: "💡", warning: "⚠️", success: "✅", alert: "🔴" };
  return (
    <div className={`border rounded-lg p-4 text-sm ${s[type]}`}>
      <span className="mr-2">{icons[type]}</span>{children}
    </div>
  );
}

function MetricCard({ label, value, sub, trend, color = "blue" }: { label: string; value: string | number; sub?: string; trend?: string; color?: string }) {
  const bc: Record<string, string> = { blue: "border-blue-500/30", yellow: "border-yellow-500/30", green: "border-green-500/30", red: "border-red-500/30", purple: "border-purple-500/30" };
  const tc: Record<string, string> = { blue: "text-blue-300", yellow: "text-yellow-300", green: "text-green-300", red: "text-red-300", purple: "text-purple-300" };
  return (
    <div className={`metric-card p-5 rounded-xl border ${bc[color]}`}>
      <p className="text-xs text-slate-400 uppercase tracking-wider mb-1">{label}</p>
      <p className={`text-2xl font-bold ${tc[color]}`}>{value}</p>
      {sub && <p className="text-xs text-slate-400 mt-1">{sub}</p>}
      {trend && <p className="text-xs text-slate-300 mt-2 opacity-80">{trend}</p>}
    </div>
  );
}

const Tip = ({ active, payload, label }: { active?: boolean; payload?: Array<{ name: string; value: number; color: string }>; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-lg p-3 shadow-xl text-xs">
      <p className="text-slate-300 font-semibold mb-2">{label}</p>
      {payload.map((p, i) => (
        <p key={i} style={{ color: p.color }} className="mb-0.5">{p.name}: <span className="font-bold">{p.value}</span></p>
      ))}
    </div>
  );
};

// ─── MAIN DASHBOARD ────────────────────────────────────────────────────────

export default function Dashboard() {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #080d1a 0%, #0d1530 50%, #080d1a 100%)" }}>

      {/* HEADER */}
      <header className="border-b border-slate-800 sticky top-0 z-50" style={{ background: "rgba(8,13,26,0.95)", backdropFilter: "blur(12px)" }}>
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center font-black text-sm text-white" style={{ background: "linear-gradient(135deg, #e8b83d, #c49b2a)" }}>C</div>
            <span className="font-bold text-white text-lg">CARS24</span>
            <div className="h-5 w-px bg-slate-700" />
            <div>
              <p className="text-white font-semibold text-sm">C2D VOC Dashboard</p>
              <p className="text-slate-400 text-xs">Dealer &amp; Seller Voice of Customer — Nov 2025 to Jan 2026</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1.5 text-xs text-green-400">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />Live Report
            </span>
            <Badge label="Jan 2026" color="blue" />
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-12">

        {/* EXECUTIVE SUMMARY */}
        <section>
          <div className="glass-card p-6 rounded-xl mb-6" style={{ background: "linear-gradient(135deg, rgba(20,36,78,0.6), rgba(10,20,50,0.8))", border: "1px solid rgba(232,184,61,0.2)" }}>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📊</span>
              <div>
                <h1 className="text-2xl font-bold text-white mb-2">Dealer VOC — Executive Summary</h1>
                <p className="text-slate-300 text-sm leading-relaxed">
                  C2D (Car-to-Dealer) operations show a <strong className="text-yellow-300">structurally healthier grievance profile</strong> than C2B,
                  despite contributing <strong className="text-blue-300">41% of overall transactions</strong>. The self-pay model drives this advantage —
                  low interference means a contact ratio near zero. The challenge remains Full-Assist, where grievance patterns mirror C2B.
                  Three automation levers — <strong className="text-green-300">Delivery Bot, Documentation Bot, RC RSD Bot</strong> — are actively compressing ticket volumes.
                </p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <MetricCard label="Jan Stockins (Total)" value="9,242" sub="Full Assist + 583 self-pay" trend="↑ 11.4% vs Dec" color="blue" />
            <MetricCard label="Jan Grievances" value="2,880" sub="Full Assist: 2,871 | Self-Pay: 9" trend="↑ 5.0% vs Dec" color="yellow" />
            <MetricCard label="Jan CR% (Overall)" value="31.16%" sub="Down from 37.5% in Nov" trend="↓ 6.34pp improvement" color="green" />
            <MetricCard label="C2D Self-Pay CR%" value="1.54%" sub="vs 38.89% for Full Assist" trend="Low-touch model advantage" color="purple" />
          </div>
        </section>

        {/* DEALER VOC */}
        <section>
          <SectionTitle title="🏪 Dealer VOC" subtitle="Stockins, Grievances & Contact Rate across C2B+C2D Full Assist vs Self Pay" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <InsightBox type="info"><strong>No major grievance shift</strong> in Full-Assist vs C2B — operational processes are near-identical, so grievance patterns converge.</InsightBox>
            <InsightBox type="success"><strong>C2D Self-Pay Contact Ratio near zero</strong> (1.54% Jan) — low-touch model reduces escalation touchpoints dramatically.</InsightBox>
            <InsightBox type="warning">C2D contributes <strong>14% of grievances</strong> yet drives <strong>41% of transactions</strong> — a very favourable ratio indicating model efficiency.</InsightBox>
          </div>

          {/* Stockins */}
          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Monthly Stockins — Full Assist vs Self Pay</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={stockinsData} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                <Bar dataKey="fullAssist" name="Full Assist" fill={CC.fullAssist} radius={[4, 4, 0, 0]} />
                <Bar dataKey="selfPay" name="Self Pay" fill={CC.selfPay} radius={[4, 4, 0, 0]} />
                <Bar dataKey="total" name="Grand Total" fill={CC.total} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-500 mt-3">Commentary: Stockins grew ~24.8% (Nov → Jan). Self-Pay volume grew 91% (306 → 583) — strong adoption. Full Assist also ramped 22% in the same period.</p>
          </div>

          {/* Grievances + CR */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-white font-semibold mb-4">Grievances Trend</h3>
              <ResponsiveContainer width="100%" height={220}>
                <AreaChart data={grievancesData}>
                  <defs>
                    <linearGradient id="gFA" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor={CC.fullAssist} stopOpacity={0.3} />
                      <stop offset="95%" stopColor={CC.fullAssist} stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip content={<Tip />} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                  <Area type="monotone" dataKey="fullAssist" name="Full Assist" stroke={CC.fullAssist} fill="url(#gFA)" strokeWidth={2} />
                  <Line type="monotone" dataKey="selfPay" name="Self Pay" stroke={CC.selfPay} strokeWidth={2} dot={{ fill: CC.selfPay }} />
                </AreaChart>
              </ResponsiveContainer>
              <p className="text-xs text-slate-500 mt-2">Self-Pay: Nov 2 → Dec 3 → Jan 9. Absolute numbers negligible vs Full Assist (2,871 in Jan).</p>
            </div>
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-white font-semibold mb-4">Contact Rate % (CR%) Trend</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={crData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={v => `${v}%`} />
                  <Tooltip content={<Tip />} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="fullAssist" name="Full Assist CR%" stroke={CC.fullAssist} strokeWidth={2.5} dot={{ fill: CC.fullAssist, r: 5 }} />
                  <Line type="monotone" dataKey="selfPay" name="Self Pay CR%" stroke={CC.selfPay} strokeWidth={2.5} dot={{ fill: CC.selfPay, r: 5 }} />
                  <Line type="monotone" dataKey="total" name="Overall CR%" stroke={CC.total} strokeWidth={2} strokeDasharray="5 5" dot={{ fill: CC.total, r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-xs text-slate-500 mt-2">Full Assist CR% improved 5.73pp (38.89% → 33.16%) — automation bots are working.</p>
            </div>
          </div>

          {/* Raw Table */}
          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Raw Data — Stockins, Grievances &amp; CR%</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="table-header">
                    {["Metric", "Month", "C2B+C2D Full Assist", "Self Pay", "Grand Total"].map((h, i) => (
                      <th key={i} className={`px-4 py-3 text-blue-200 font-semibold ${i === 0 || i === 1 ? "text-left" : "text-right"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[
                    { label: "Stockins", rows: stockinsData.map(d => ({ m: d.month, fa: d.fullAssist.toLocaleString(), sp: d.selfPay.toLocaleString(), t: d.total.toLocaleString(), hl: false })) },
                    { label: "Grievances", rows: grievancesData.map(d => ({ m: d.month, fa: d.fullAssist.toLocaleString(), sp: d.selfPay.toLocaleString(), t: d.total.toLocaleString(), hl: false })) },
                    { label: "CR%", rows: crData.map(d => ({ m: d.month, fa: `${d.fullAssist}%`, sp: `${d.selfPay}%`, t: `${d.total}%`, hl: true })) },
                  ].map((g, gi) =>
                    g.rows.map((row, ri) => (
                      <tr key={`${gi}-${ri}`} className="border-b border-slate-800/50 hover:bg-white/[0.02]">
                        {ri === 0 && <td rowSpan={3} className="px-4 py-3 font-semibold text-slate-300 border-r border-slate-800/50 align-middle">{g.label}</td>}
                        <td className="px-4 py-3 text-slate-300">{row.m}</td>
                        <td className={`px-4 py-3 text-right font-mono ${row.hl ? "text-red-300" : "text-slate-200"}`}>{row.fa}</td>
                        <td className={`px-4 py-3 text-right font-mono ${row.hl ? "text-green-300" : "text-slate-200"}`}>{row.sp}</td>
                        <td className={`px-4 py-3 text-right font-mono ${row.hl ? "text-yellow-300" : "text-slate-200"}`}>{row.t}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* GRIEVANCE CATEGORIES */}
        <section>
          <SectionTitle title="📁 Major Grievance Categories" subtitle="Breakdown by category across C2B, Full Assist, Self Pay" />
          <div className="mb-5"><InsightBox type="info">Self-Pay has low grievance volume from DeX POV, primarily due to the low-touch model. Major Self-Pay grievance driver is <strong>Legal (30%)</strong> — FIR/blacklisted/theft — targeted for resolution via QC automation.</InsightBox></div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Grievance Category Distribution by Model</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={grievanceCategoryData} layout="vertical" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={v => `${v}%`} />
                <YAxis dataKey="category" type="category" width={130} stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 11 }} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                <Bar dataKey="c2b" name="C2B" fill={CC.c2b} radius={[0, 4, 4, 0]} />
                <Bar dataKey="fullAssist" name="Full Assist" fill={CC.fullAssist} radius={[0, 4, 4, 0]} />
                <Bar dataKey="selfPay" name="Self Pay" fill={CC.selfPay} radius={[0, 4, 4, 0]} />
                <Bar dataKey="grandTotal" name="Grand Total" fill={CC.total} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Detailed Table */}
          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Detailed Grievance Breakdown &amp; Solutions</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="table-header">
                    {["Category", "C2B", "Full Assist", "Self Pay", "Grand Total", "Solution / Status"].map((h, i) => (
                      <th key={i} className={`px-3 py-3 text-blue-200 font-semibold ${i === 0 || i === 5 ? "text-left" : "text-right"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {[
                    { cat: "Car Delivery Related", c2b: "0%", fa: "38%", sp: "10%", gt: "2%", isParent: true, sol: "Delivery Delay Bot live → reduced 250 tickets MoM, CR +2.7%" },
                    { cat: "↳ delay_in_home_delivery", c2b: "0.00%", fa: "37.98%", sp: "0.00%", gt: "2.19%", isParent: false, sol: "" },
                    { cat: "↳ delay_in_interstate_car_delivery", c2b: "0.00%", fa: "0.00%", sp: "10.00%", gt: "0.02%", isParent: false, sol: "" },
                    { cat: "Document Related", c2b: "65%", fa: "41%", sp: "30%", gt: "63%", isParent: true, sol: "Documentation Bot live (~800 tickets/month reduced); AP clearance cert extension WIP" },
                    { cat: "↳ loan_noc_not_received", c2b: "20.74%", fa: "12.79%", sp: "10.00%", gt: "20.26%", isParent: false, sol: "" },
                    { cat: "↳ original_rc_missing", c2b: "29.86%", fa: "28.29%", sp: "10.00%", gt: "29.73%", isParent: false, sol: "" },
                    { cat: "↳ seller_id_proof_missing", c2b: "14.11%", fa: "0.00%", sp: "10.00%", gt: "13.29%", isParent: false, sol: "" },
                    { cat: "Inspection Related", c2b: "0%", fa: "10%", sp: "0%", gt: "1%", isParent: true, sol: "QC Automation: In-App approval for QC changes; real-time input post SI; back-out option + re-nego flow to be built" },
                    { cat: "↳ inspection_miss_escalation", c2b: "0.00%", fa: "8.14%", sp: "0.00%", gt: "0.47%", isParent: false, sol: "" },
                    { cat: "↳ inspection_miss_update", c2b: "0.00%", fa: "1.94%", sp: "0.00%", gt: "0.11%", isParent: false, sol: "" },
                    { cat: "Legal", c2b: "13%", fa: "0%", sp: "30%", gt: "12%", isParent: true, sol: "QC automation planned" },
                    { cat: "↳ fir/blacklisted/theft", c2b: "12.76%", fa: "0.39%", sp: "30.00%", gt: "12.08%", isParent: false, sol: "" },
                    { cat: "Refund Related", c2b: "23%", fa: "8%", sp: "10%", gt: "22%", isParent: true, sol: "RC RSD Bot in testing (live by Feb wk 3). Dealer App blinker alert before deductions." },
                    { cat: "↳ delay_in_rc_deposit_refund", c2b: "22.52%", fa: "0.00%", sp: "10.00%", gt: "21.20%", isParent: false, sol: "" },
                    { cat: "↳ incorrect_deduction_from_dta", c2b: "0.00%", fa: "8.14%", sp: "0.00%", gt: "0.47%", isParent: false, sol: "" },
                  ].map((row, i) => (
                    <tr key={i} className={`hover:bg-white/[0.02] ${row.isParent ? "bg-blue-950/20 font-semibold" : ""}`}>
                      <td className={`px-3 py-2.5 ${row.isParent ? "text-slate-200" : "pl-6 text-slate-400 font-normal"}`}>{row.cat}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-300">{row.c2b}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-300">{row.fa}</td>
                      <td className={`px-3 py-2.5 text-right font-mono ${parseFloat(row.sp) >= 10 ? "text-yellow-300" : "text-slate-300"}`}>{row.sp}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-300">{row.gt}</td>
                      <td className="px-3 py-2.5 text-green-300/80 max-w-[220px] text-xs">{row.sol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              <InsightBox type="warning"><strong>Document Related (63% grand total)</strong> is the largest grievance bucket. Original RC missing (29.7%) and loan NOC (20.3%) are the top sub-categories — both targeted by Documentation Bot.</InsightBox>
              <InsightBox type="alert"><strong>Legal (30% of Self-Pay)</strong> — FIR/blacklisted/theft cases are disproportionately high in self-pay because dealers have direct vehicle custody with less screening. QC automation is critical.</InsightBox>
            </div>
          </div>
        </section>

        {/* IM TRENDS */}
        <section>
          <SectionTitle title="📈 IM Trends — C2B &amp; C2D" subtitle="Inspection Memos raised, approved, and conversion rates" />
          <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <InsightBox type="info">Post-launch in NDL, C2D IM% spiked to ~13% in first two weeks of Jan, then <strong>stabilised to ~8%</strong> — healthy normalisation. Express IM drove higher dealer convenience.</InsightBox>
            <InsightBox type="warning"><strong>Pune (6.8%) and MUM (4.1%) IM% are lower</strong> than average due to higher self-pay mix — dealers do on-spot negotiation directly with sellers.</InsightBox>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-white font-semibold">C2B — IM Trend</h3>
                <Badge label="C2B" color="purple" />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={c2bImData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip content={<Tip />} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="gfd" name="GFD" stroke={CC.c2b} strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="imRaised" name="IM Raised" stroke={CC.fullAssist} strokeWidth={2} dot={{ r: 4 }} />
                  <Line type="monotone" dataKey="imApproved" name="IM Approved" stroke={CC.selfPay} strokeWidth={2} dot={{ r: 4 }} />
                </LineChart>
              </ResponsiveContainer>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="table-header">{["Metric","Oct","Nov","Dec","Jan"].map(h => <th key={h} className="text-right first:text-left px-2 py-2 text-blue-200 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {[
                      ["GFD","6,856","6,507","5,902","5,115"],
                      ["IM Raised","761","653","555","446"],
                      ["IM Raised %","11.10%","10.04%","9.40%","8.72%"],
                      ["IM Approved","172","161","124","92"],
                      ["Raised→Approved %","22.60%","24.66%","22.34%","20.63%"],
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/[0.02]">
                        <td className="px-2 py-2 text-slate-300 font-medium">{row[0]}</td>
                        {row.slice(1).map((v, vi) => <td key={vi} className="px-2 py-2 text-right font-mono text-slate-200">{v}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 mt-3">GFD declining (6,856 → 5,115) and IM% dropping (11.1% → 8.72%) — improving dealer satisfaction trajectory.</p>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <div className="flex items-center gap-2 mb-4">
                <h3 className="text-white font-semibold">C2D — IM Trend</h3>
                <Badge label="C2D" color="yellow" />
                <Badge label="Ramping" color="green" />
              </div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={c2dImData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <Tooltip content={<Tip />} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                  <Bar dataKey="gfd" name="GFD" fill={CC.c2d} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="imRaised" name="IM Raised" fill={CC.fullAssist} radius={[4, 4, 0, 0]} />
                  <Bar dataKey="imApproved" name="IM Approved" fill={CC.selfPay} radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-xs">
                  <thead><tr className="table-header">{["Metric","Oct","Nov","Dec","Jan"].map(h => <th key={h} className="text-right first:text-left px-2 py-2 text-blue-200 font-semibold">{h}</th>)}</tr></thead>
                  <tbody className="divide-y divide-slate-800/40">
                    {[
                      ["GFD","0","88","1,018","3,017"],
                      ["IM Raised","0","0","78","309"],
                      ["IM Raised %","0.00%","0.00%","7.66%","10.24%"],
                      ["IM Approved","0","0","13","56"],
                      ["Raised→Approved %","0.00%","0.00%","16.67%","18.12%"],
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-white/[0.02]">
                        <td className="px-2 py-2 text-slate-300 font-medium">{row[0]}</td>
                        {row.slice(1).map((v, vi) => <td key={vi} className="px-2 py-2 text-right font-mono text-slate-200">{v}</td>)}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-xs text-slate-500 mt-3">C2D ramping rapidly — GFD 0 → 3,017 in 3 months. Raised-to-Approved rate (18.12%) better than C2B peak, suggesting quality IM submissions.</p>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl">
            <h3 className="text-white font-semibold mb-4">IM Raised % Comparison — C2B vs C2D</h3>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={[
                { month: "Oct", c2b: 11.10, c2d: 0 },
                { month: "Nov", c2b: 10.04, c2d: 0 },
                { month: "Dec", c2b: 9.40, c2d: 7.66 },
                { month: "Jan", c2b: 8.72, c2d: 10.24 },
              ]}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={v => `${v}%`} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                <Line type="monotone" dataKey="c2b" name="C2B IM Raised %" stroke={CC.c2b} strokeWidth={2.5} dot={{ r: 5, fill: CC.c2b }} />
                <Line type="monotone" dataKey="c2d" name="C2D IM Raised %" stroke={CC.c2d} strokeWidth={2.5} dot={{ r: 5, fill: CC.c2d }} strokeDasharray="6 3" />
              </LineChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-500 mt-3">C2B on consistent downtrend (11.1% → 8.7%). C2D crossed C2B in Jan (10.24% vs 8.72%) — expected post-launch, monitoring required.</p>
          </div>
        </section>

        {/* SELLER VOC */}
        <section>
          <SectionTitle title="🧑‍💼 Seller VOC" subtitle="Seller grievances, NPS, and satisfaction metrics across C2B & C2D" />

          <div className="glass-card p-6 rounded-xl mb-6" style={{ background: "linear-gradient(135deg, rgba(20,36,78,0.6), rgba(10,20,50,0.8))", border: "1px solid rgba(104,211,145,0.2)" }}>
            <div className="flex items-start gap-3">
              <span className="text-2xl">📉</span>
              <div>
                <h3 className="text-lg font-bold text-green-300 mb-2">Seller Grievances Dropped 18% MoM</h3>
                <p className="text-slate-300 text-sm leading-relaxed">Despite a <strong className="text-yellow-300">4% increase in total SIs</strong>, overall seller grievances fell 18% MoM — driven primarily by <strong className="text-green-300">reduced C2D grievance count</strong>. Seller NPS for C2D Full-Assist is higher than C2B, with promoter ratings increasing in three key categories:</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {[["Staff Behaviour", "+3.3%"], ["Price Related", "+2.7%"], ["Smooth Payment", "+1.0%"]].map(([label, val]) => (
                    <div key={label} className="bg-green-900/30 border border-green-500/30 rounded-lg px-4 py-2 text-sm">
                      <p className="text-green-300 font-bold">{val}</p>
                      <p className="text-slate-400 text-xs">{label} (C2D vs C2B)</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Seller SI, Grievances &amp; NPS — Nov to Jan</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="table-header">
                    {["Metric","Nov","Dec","Jan","MoM Change"].map((h, i) => (
                      <th key={i} className={`px-4 py-3 text-blue-200 font-semibold ${i === 0 ? "text-left" : "text-right"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {[
                    { m: "C2B SI", vals: ["11,187","10,940","9,836"], mom: "↓ 10.1%", type: "norm" },
                    { m: "C2D SI", vals: ["420","1,927","3,774"], mom: "↑ 95.9%", type: "growth" },
                    { m: "Total SI", vals: ["11,607","12,867","13,610"], mom: "↑ 5.8%", type: "total" },
                    { m: "C2B Grievance", vals: ["9,891","9,307","8,995"], mom: "↓ 3.4%", type: "norm" },
                    { m: "C2D Grievance", vals: ["143","439","1,057"], mom: "↑ 140.8%", type: "growth" },
                    { m: "Total Grievance", vals: ["10,034","9,746","10,052"], mom: "↑ 3.1%", type: "total" },
                    { m: "NPS C2B", vals: ["38.77%","46.64%","68.79%"], mom: "↑ +22.2pp", type: "nps" },
                    { m: "NPS C2D", vals: ["—","53.85%","55.00%"], mom: "↑ +1.15pp", type: "nps" },
                    { m: "Total NPS", vals: ["38.11%","46.80%","65.00%"], mom: "↑ +18.2pp", type: "nps" },
                  ].map((row, i) => (
                    <tr key={i} className={`hover:bg-white/[0.02] ${row.type === "total" ? "bg-blue-950/20 font-semibold" : ""}`}>
                      <td className="px-4 py-3 text-slate-300">{row.m}</td>
                      {row.vals.map((v, vi) => (
                        <td key={vi} className={`px-4 py-3 text-right font-mono ${row.type === "nps" ? "text-green-300" : row.type === "growth" ? "text-yellow-300" : "text-slate-200"}`}>{v}</td>
                      ))}
                      <td className={`px-4 py-3 text-right text-xs font-medium ${row.mom.startsWith("↑") ? "text-green-400" : "text-red-400"}`}>{row.mom}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-white font-semibold mb-4">NPS Trend — C2B vs C2D vs Total</h3>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={sellerSiData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={v => `${v}%`} domain={[30, 80]} />
                  <Tooltip content={<Tip />} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                  <Line type="monotone" dataKey="npsC2B" name="NPS C2B" stroke={CC.c2b} strokeWidth={2.5} dot={{ r: 5, fill: CC.c2b }} />
                  <Line type="monotone" dataKey="npsC2D" name="NPS C2D" stroke={CC.selfPay} strokeWidth={2.5} dot={{ r: 5, fill: CC.selfPay }} connectNulls />
                  <Line type="monotone" dataKey="totalNPS" name="Total NPS" stroke={CC.total} strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4, fill: CC.total }} />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-xs text-slate-500 mt-3">C2B NPS surged from 38.77% to 68.79% (+30pp in 2 months). C2D Full-Assist was higher than C2B in Dec (53.85% vs 46.64%) — strong early signal.</p>
            </div>

            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-white font-semibold mb-4">C2D Self Pay NPS</h3>
              <ResponsiveContainer width="100%" height={180}>
                <BarChart data={selfPayNpsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                  <XAxis dataKey="month" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} />
                  <YAxis stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 12 }} tickFormatter={v => `${v}%`} domain={[30, 65]} />
                  <Tooltip content={<Tip />} />
                  <Bar dataKey="nps" name="Self Pay NPS" radius={[6, 6, 0, 0]}>
                    {selfPayNpsData.map((_, i) => <Cell key={i} fill={i === 1 ? "#68d391" : CC.selfPay} />)}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-3 flex gap-4 justify-center">
                {selfPayNpsData.map(d => (
                  <div key={d.month} className="text-center">
                    <p className="text-xl font-bold text-yellow-300">{d.nps}%</p>
                    <p className="text-xs text-slate-400">{d.month}</p>
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-500 mt-3">Self-pay NPS captured manually. Peak in Dec (55.06%), slight dip in Jan — being monitored for structural shifts.</p>
            </div>
          </div>
        </section>

        {/* GRIEVANCE CONTRIBUTION C2D */}
        <section>
          <SectionTitle title="🔍 Grievance Contribution in C2D" subtitle="Full Assist vs Self Pay category breakdown (Nov–Jan)" />
          <div className="mb-5">
            <InsightBox type="alert"><strong>Price and deduction related issues = ~50% of grievances</strong> in both Full Assist and Self Pay. This is the #1 priority. Action: educate via FAQs + in-app notifications; route all HBs via platform if issue persists. 40% of detractors cite pricing/deductions being unclear.</InsightBox>
          </div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Full Assist — Jan Grievance Category Split</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={fullAssistGrievanceBreakdown} dataKey="jan" nameKey="category" cx="50%" cy="50%" outerRadius={100} label={(props) => `${props.value}%`} labelLine={false}>
                    {fullAssistGrievanceBreakdown.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v ?? ""}%`} contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "11px" }} />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex flex-col justify-center gap-2">
                {fullAssistGrievanceBreakdown.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-2 rounded-lg" style={{ background: `${PIE_COLORS[i % PIE_COLORS.length]}15`, border: `1px solid ${PIE_COLORS[i % PIE_COLORS.length]}30` }}>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: PIE_COLORS[i % PIE_COLORS.length] }} />
                      <span className="text-sm text-slate-300">{item.category}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-sm font-bold" style={{ color: PIE_COLORS[i % PIE_COLORS.length] }}>{item.jan}%</span>
                      <span className="text-xs text-slate-500 ml-2">(GT: {item.grandTotal}%)</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">C2D Grievance Category Table — Full Assist &amp; Self Pay</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="table-header">
                    {["C2D Type","Category","Nov","Dec","Jan","Grand Total"].map((h, i) => (
                      <th key={i} className={`px-3 py-3 text-blue-200 font-semibold ${i <= 1 ? "text-left" : "text-right"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {[
                    { type: "Full Assist", cat: "Deal cancellation", nov: "—", dec: "1.42%", jan: "0.55%", gt: "0.79%", hl: false },
                    { type: "", cat: "Document related", nov: "9.38%", dec: "0.47%", jan: "0.28%", gt: "1.26%", hl: false },
                    { type: "", cat: "Holdback related", nov: "4.69%", dec: "—", jan: "1.94%", gt: "1.57%", hl: false },
                    { type: "", cat: "Payment/Deduction related", nov: "—", dec: "2.84%", jan: "7.76%", gt: "5.35%", hl: false },
                    { type: "", cat: "Pickup related", nov: "34.38%", dec: "27.96%", jan: "1.39%", gt: "13.52%", hl: false },
                    { type: "", cat: "Price related", nov: "14.06%", dec: "37.44%", jan: "71.75%", gt: "54.56%", hl: true },
                    { type: "", cat: "RCT", nov: "1.56%", dec: "1.90%", jan: "0.55%", gt: "1.10%", hl: false },
                    { type: "Full Assist Total", cat: "", nov: "64.06%", dec: "74.88%", jan: "84.21%", gt: "79.09%", hl: false, isTotal: true },
                    { type: "Self Pay", cat: "Document related", nov: "10.94%", dec: "3.79%", jan: "0.28%", gt: "2.52%", hl: false },
                    { type: "", cat: "Holdback related", nov: "6.25%", dec: "1.42%", jan: "1.66%", gt: "2.04%", hl: false },
                    { type: "", cat: "Payment/Deduction related", nov: "4.69%", dec: "8.53%", jan: "4.16%", gt: "5.66%", hl: true },
                    { type: "", cat: "Pickup related", nov: "6.25%", dec: "6.64%", jan: "5.82%", gt: "6.13%", hl: true },
                    { type: "", cat: "Price related", nov: "1.56%", dec: "1.90%", jan: "1.39%", gt: "1.57%", hl: false },
                    { type: "", cat: "RCT", nov: "6.25%", dec: "2.84%", jan: "2.49%", gt: "2.99%", hl: false },
                    { type: "Self Pay Total", cat: "", nov: "35.94%", dec: "25.12%", jan: "15.79%", gt: "20.91%", hl: false, isTotal: true },
                  ].map((row, i) => (
                    <tr key={i} className={`hover:bg-white/[0.02] ${(row as { isTotal?: boolean }).isTotal ? "bg-blue-950/30 font-bold" : row.hl ? "bg-red-950/10" : ""}`}>
                      <td className={`px-3 py-2.5 text-slate-300 ${!row.type && !(row as { isTotal?: boolean }).isTotal ? "text-slate-500" : "font-medium"}`}>{row.type}</td>
                      <td className="px-3 py-2.5 text-slate-300">{row.cat}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-200">{row.nov}</td>
                      <td className="px-3 py-2.5 text-right font-mono text-slate-200">{row.dec}</td>
                      <td className={`px-3 py-2.5 text-right font-mono ${row.hl ? "text-red-300 font-bold" : "text-slate-200"}`}>{row.jan}</td>
                      <td className={`px-3 py-2.5 text-right font-mono ${row.hl ? "text-red-300" : "text-slate-200"}`}>{row.gt}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3">
              <InsightBox type="alert"><strong>Price related = 71.75% in Jan (Full Assist)</strong> — up from 14% in Nov. Alarming escalation. Holdback deduction education programme is underway.</InsightBox>
              <InsightBox type="info">Self Pay Total declining from 35.94% (Nov) → 15.79% (Jan) — improving quality or volume mix shifting to Full Assist category.</InsightBox>
            </div>
          </div>
        </section>

        {/* DETRACTOR DEEP DIVE */}
        <section>
          <SectionTitle title="🎯 C2D Detractor Deep Dive" subtitle="NPS detractor analysis — December vs January" />
          <div className="mb-5 grid grid-cols-1 md:grid-cols-2 gap-4">
            <InsightBox type="info">Major detractor reasons: <strong>Price related &amp; staff interactions</strong> — both reduced significantly MoM, a positive signal of improving experience.</InsightBox>
            <InsightBox type="warning"><strong>Staff interaction detractors: 28% in Self-Pay vs 18% in Full-Assist</strong> — self-pay model exposes governance gaps in dealer-seller interaction.</InsightBox>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            {[
              { title: "Detractor Reasons — December", data: detractorReasonsDec },
              { title: "Detractor Reasons — January", data: detractorReasonsJan },
            ].map((chart) => (
              <div key={chart.title} className="glass-card p-6 rounded-xl">
                <h3 className="text-white font-semibold mb-4">{chart.title}</h3>
                <ResponsiveContainer width="100%" height={260}>
                  <PieChart>
                    <Pie data={chart.data} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ value }) => `${value}%`} labelLine={false}>
                      {chart.data.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(v) => `${v ?? ""}%`} contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }} />
                    <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "10px" }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            ))}
          </div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Detractor Reason Shift — Dec vs Jan</h3>
            <ResponsiveContainer width="100%" height={260}>
              <BarChart data={[
                { reason: "Dissatisfied w/ price", dec: 37.50, jan: 30.00 },
                { reason: "Unhappy w/ staff", dec: 31.25, jan: 20.00 },
                { reason: "Others", dec: 12.50, jan: 22.50 },
                { reason: "Pickup experience", dec: 0, jan: 12.50 },
                { reason: "App/Web experience", dec: 6.25, jan: 5.00 },
                { reason: "Hectic negotiation", dec: 6.25, jan: 7.50 },
                { reason: "Too many documents", dec: 6.25, jan: 0 },
                { reason: "Inspection concerns", dec: 0, jan: 2.50 },
              ]} layout="vertical" barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 11 }} tickFormatter={v => `${v}%`} />
                <YAxis dataKey="reason" type="category" width={160} stroke="#64748b" tick={{ fill: "#94a3b8", fontSize: 10 }} />
                <Tooltip content={<Tip />} />
                <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                <Bar dataKey="dec" name="December" fill={CC.c2b} radius={[0, 4, 4, 0]} />
                <Bar dataKey="jan" name="January" fill={CC.selfPay} radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
            <p className="text-xs text-slate-500 mt-3">Price dissatisfaction reduced 7.5pp. Staff interaction issues reduced 11.25pp. Pickup experience emerged as new concern in Jan (12.5% of detractors).</p>
          </div>

          <div className="glass-card p-6 rounded-xl mb-6">
            <h3 className="text-white font-semibold mb-4">Top Detractor Reasons — Self Pay NPS (n=33 total)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="table-header">
                    {["Category","Reason","Count","% Contribution","Bar"].map((h, i) => (
                      <th key={i} className={`px-3 py-3 text-blue-200 font-semibold ${i === 0 || i === 1 || i === 4 ? "text-left" : "text-right"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/40">
                  {topDetractorReasons.map((row, i) => {
                    const catColors: Record<string, string> = { ProcessClarity: "#e8b83d", PartnerInteraction: "#63b3ed", PickupPayment: "#f687b3", InspectionExp: "#68d391" };
                    const color = catColors[row.category] || "#94a3b8";
                    return (
                      <tr key={i} className="hover:bg-white/[0.02]">
                        <td className="px-3 py-2.5">
                          <span className="px-2 py-0.5 rounded text-xs font-medium" style={{ background: `${color}20`, color, border: `1px solid ${color}40` }}>{row.category}</span>
                        </td>
                        <td className="px-3 py-2.5 text-slate-300">{row.reason}</td>
                        <td className="px-3 py-2.5 text-right font-mono font-bold text-slate-200">{row.count}</td>
                        <td className={`px-3 py-2.5 text-right font-mono font-bold ${row.pct >= 15 ? "text-red-300" : row.pct >= 6 ? "text-yellow-300" : "text-slate-300"}`}>{row.pct}%</td>
                        <td className="px-3 py-2.5">
                          <div className="h-2 rounded-full bg-slate-800 w-full max-w-[120px]">
                            <div className="h-full rounded-full" style={{ width: `${(row.pct / 33) * 100}%`, background: color }} />
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                  <tr className="bg-blue-950/30 font-bold border-t-2 border-blue-500/30">
                    <td className="px-3 py-2.5 text-slate-200" colSpan={2}>Total</td>
                    <td className="px-3 py-2.5 text-right font-mono text-white">33</td>
                    <td className="px-3 py-2.5 text-right font-mono text-white">100%</td>
                    <td></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-4">
              <InsightBox type="alert"><strong>&ldquo;Lower price than expected&rdquo; (33%, 11 responses)</strong> is the single largest detractor reason — 1 in 3 detractors. This compounds the pricing grievance pattern across both dealer and seller VOC, demanding transparent pricing communication at every seller touchpoint.</InsightBox>
            </div>
          </div>
        </section>

        {/* COMPLAINT SUMMARY */}
        <section>
          <SectionTitle title="📋 Complaint Category Summary" subtitle="Structured breakdown of self-pay detractor themes (n=33)" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div className="glass-card p-6 rounded-xl">
              <h3 className="text-white font-semibold mb-4">Complaint Distribution</h3>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={complaintCategories} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={100} label={({ name, value }) => `${value}%`} paddingAngle={4}>
                    {complaintCategories.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                  </Pie>
                  <Tooltip formatter={(v) => `${v ?? ""}%`} contentStyle={{ background: "#1e293b", border: "1px solid #334155", borderRadius: "8px" }} />
                  <Legend wrapperStyle={{ color: "#94a3b8", fontSize: "12px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {[
                { title: "Process Clarity — 67% of complaints", color: "#e8b83d", items: ["Documentation confusion: 9% — paperwork, RTO/loan closure unexplained, timelines missing", "Pricing issues: 39% — hidden charges, price changed after commitment, low price not respected"], note: "~2 in 3 complaints are process failures. Standardised pre-sale briefing + seller app real-time updates could eliminate majority." },
                { title: "Partner Interaction — 18%", color: "#63b3ed", items: ["Poor communication: 15% — staff not explaining actions, lack of proactive updates", "Unprofessional behaviour: 3% — rude interactions"], note: "Training and governance on dealer-seller interaction, especially critical for self-pay model where CARS24 oversight is lower." },
                { title: "Pickup & Payment — 15%", color: "#f687b3", items: ["Delivery issues: 6% — dealer delayed pickup, no-show/late arrivals", "Payment discrepancies: 9% — partial payments, last-minute price disputes"], note: "Platform-routed payment confirmation would reduce last-minute disputes significantly." },
                { title: "Inspection Experience — 6%", color: "#68d391", items: ["Findings not explained clearly", "QC automation (In-App approval) directly addresses this"], note: "Lowest category — QC automation with real-time SI updates should resolve these effectively." },
              ].map((s) => (
                <div key={s.title} className="glass-card p-4 rounded-lg" style={{ borderColor: `${s.color}25` }}>
                  <h4 className="font-semibold text-sm mb-2" style={{ color: s.color }}>{s.title}</h4>
                  <ul className="space-y-1 mb-2 list-disc list-inside">
                    {s.items.map((item) => <li key={item} className="text-xs text-slate-300">{item}</li>)}
                  </ul>
                  <p className="text-xs text-slate-500 italic border-t border-slate-800 pt-2">{s.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ACTION PLAN */}
        <section>
          <SectionTitle title="🚀 Action Plan &amp; Solutions Tracker" subtitle="Live initiatives addressing top grievance drivers" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { title: "Delivery Delay Bot", status: "Live", desc: "Reduced 250 tickets MoM, improved CR by 2.7%. Fully deployed.", impact: "High", area: "Car Delivery" },
              { title: "Documentation Bot", status: "Live", desc: "~800 tickets/month reduced in Document Related. AP clearance cert extension WIP.", impact: "High", area: "Document Related" },
              { title: "RC RSD Bot", status: "Testing", desc: "Live visibility on all DTA forfeitures. Target: live by Feb 3rd week.", impact: "Medium", area: "Refund Related" },
              { title: "Dealer App Blinker", status: "Planned", desc: "Token blinker alerting mechanism before deductions — reduces surprise grievances.", impact: "Medium", area: "Refund Related" },
              { title: "QC Automation (In-App)", status: "Picked Up", desc: "In-App approval for QC changes; real-time SI input; back-out option + re-nego flow.", impact: "High", area: "Inspection Related" },
              { title: "Holdback Education", status: "In Progress", desc: "FAQs + in-app notifications; platform routing of all HBs if issue persists.", impact: "High", area: "Price/Deduction" },
              { title: "Express IM Feature", status: "Live", desc: "Higher dealer convenience to raise IMs — C2D spike stabilised to ~8% in Jan.", impact: "Medium", area: "IM Management" },
              { title: "Self-Pay NPS Capture", status: "Live (Manual)", desc: "Manual NPS tracking for self-pay to monitor structural shifts between models.", impact: "Low", area: "Seller VOC" },
            ].map((item) => {
              const sc: Record<string, string> = {
                "Live": "bg-green-900/30 text-green-300 border-green-500/40",
                "Testing": "bg-yellow-900/30 text-yellow-300 border-yellow-500/40",
                "Planned": "bg-blue-900/30 text-blue-300 border-blue-500/40",
                "Picked Up": "bg-purple-900/30 text-purple-300 border-purple-500/40",
                "In Progress": "bg-orange-900/30 text-orange-300 border-orange-500/40",
                "Live (Manual)": "bg-teal-900/30 text-teal-300 border-teal-500/40",
              };
              return (
                <div key={item.title} className="metric-card p-5 rounded-xl">
                  <div className="flex items-start justify-between mb-3">
                    <h4 className="font-semibold text-white text-sm">{item.title}</h4>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${sc[item.status]}`}>{item.status}</span>
                  </div>
                  <p className="text-xs text-slate-400 mb-3 leading-relaxed">{item.desc}</p>
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-slate-500">Area:</span><span className="text-blue-300">{item.area}</span>
                    <span className="ml-auto text-slate-500">Impact:</span>
                    <span className={item.impact === "High" ? "text-red-300" : item.impact === "Medium" ? "text-yellow-300" : "text-green-300"}>{item.impact}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* FOOTER */}
        <footer className="border-t border-slate-800 pt-8 pb-6 text-center">
          <p className="text-slate-500 text-sm">CARS24 Internal Analytics · C2D VOC Report · Data: Nov 2025 – Jan 2026</p>
          <p className="text-slate-600 text-xs mt-1">All data points sourced directly from PDF report. No data truncated.</p>
        </footer>
      </main>
    </div>
  );
}

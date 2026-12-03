// Hand-authored sample screen (not from the design generator). Registered in ./extra.ts so a
// regeneration of index.ts never clobbers it. Shows the Respond incident playbook with demo data.
// Mirrors the live screen: this build proposes and records only — it never runs a capacity action.
import { useState, type ReactElement } from "react";
import type { SampleScreen } from "./types";

const OWNER = "dharunkarthick.s@ilink-systems.com";

interface Action {
  key: string; badge: string; tone: string; title: string; status: string;
  what: string; approver: string; affected: string; mechanism: string; from: number; to: number | null;
}

const ACTIONS: Action[] = [
  { key: "notify", badge: "Notify", tone: "ok", title: "Alert platform ops and the Retail BI team", status: "Sent automatically",
    what: "Heads-up with risk 61, forecast delay in 3 min, culprit SM_Retail_Sales (95% of recent CU). Sent by Activator to email/Teams.",
    approver: "None — information only", affected: "Nobody; a message only", mechanism: "Activator rule action: Teams message + email", from: 61, to: null },
  { key: "contain-stop", badge: "Contain", tone: "danger", title: "Stop the running queries on SM_Retail_Sales now", status: "Ready to run",
    what: "Cancels the Sales Executive Dashboard sessions driving 95% of recent CU. Those users see a cancelled visual and can retry; nothing else is touched.",
    approver: "On-call capacity operator", affected: "Open sessions on 'Sales Executive Dashboard' only", mechanism: "XMLA DISCOVER_SESSIONS where database = 'SM_Retail_Sales' → Cancel SPID", from: 61, to: 0 },
  { key: "contain-ask", badge: "Contain", tone: "warn", title: "Ask the Retail BI team to pause the load", status: "Awaiting approval",
    what: "Message the owner to stop the heavy session or pause the expensive page. Assumes it stops within 5 minutes.",
    approver: "Retail BI team", affected: "Users of 'Sales Executive Dashboard' only", mechanism: "Teams message to the owner with a one-click 'paused' acknowledgement", from: 61, to: 60 },
  { key: "rebalance", badge: "Rebalance", tone: "warn", title: "Move the workspace to fabricf64new", status: "Awaiting approval",
    what: "fabricf64new (F64) is at 22% with risk 3. Moves the whole workspace; same region, so no data moves.",
    approver: "Capacity admins of both capacities", affected: "Workspace changes capacity; reports keep working", mechanism: "POST /v1/workspaces/{id}/assignToCapacity", from: 61, to: 1 },
  { key: "scale", badge: "Scale", tone: "warn", title: "Scale F64 → F128 for 2 hours", status: "Awaiting approval",
    what: "Doubles the budget for the incident window, then reverts automatically. Carryforward burns down twice as fast.",
    approver: "Capacity admin", affected: "None for users; temporary cost increase", mechanism: "PATCH …/capacities/{name} { sku: F128 }", from: 61, to: 3 },
  { key: "block", badge: "Contain", tone: "danger", title: "Block the workspace for 1 hour (last resort)", status: "Awaiting approval",
    what: "The workspace rejects new interactive and background work until unblocked, which protects every other workspace on the capacity.",
    approver: "Capacity admin", affected: "Everyone on the workspace", mechanism: "Capacity settings → Surge protection → Blocked (1 h)", from: 61, to: 2 },
  { key: "prevent", badge: "Prevent", tone: "ok", title: "Fix the cause in SM_Retail_Sales", status: "Awaiting approval",
    what: "Ranking visuals that score every customer per query are the classic culprit. Pre-compute the rank or add an aggregation.",
    approver: "Retail BI team", affected: "None; a follow-up", mechanism: "Backlog item for the owner, linked to this incident", from: 61, to: null },
];

function WhatIf({ from, to }: { from: number; to: number | null }): ReactElement {
  if (to === null) return <span className="ci-kpi-sub">Projected risk: follow-up, not an incident action</span>;
  return (
    <div>
      <span className="ci-kpi-sub">Projected risk (what-if)</span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <strong style={{ color: "var(--ci-danger)" }}>{from}</strong>
        <div className="ci-track" style={{ flex: 1, maxWidth: 220 }}><i style={{ width: `${Math.max(2, (to / 100) * 100)}%`, background: to <= 20 ? "var(--ci-success)" : "var(--ci-warn)" }} /></div>
        <strong style={{ color: to <= 20 ? "var(--ci-success)" : "var(--ci-warn)" }}>{to}</strong>
      </div>
    </div>
  );
}

function Main(): ReactElement {
  const [log, setLog] = useState<{ at: string; action: string }[]>([]);
  const record = (action: string) => setLog((l) => [{ at: new Date().toLocaleTimeString(), action }, ...l].slice(0, 20));
  const notify = () => {
    const body = "Capacity fabricdatabuf64 (F64) is at risk. Culprit SM_Retail_Sales, 95% of recent CU. First response: stop the running queries and tell the Retail BI team. This app proposes and records actions; it does not run them.";
    window.location.href = `mailto:${OWNER}?subject=${encodeURIComponent("Capacity at risk: fabricdatabuf64")}&body=${encodeURIComponent(body)}`;
    record("Notify — drafted heads-up to the owner");
  };
  return (
    <>
      <div><h1 className="ci-h1">Respond</h1><p className="ci-sub">Live incident · fabricdatabuf64 · F64 · Central US · proposals only, nothing runs automatically</p></div>
      <div className="ci-grid">
        <section className="ci-card"><div className="ci-kpi-head"><span className="ci-kpi-label">Capacity</span></div><span className="ci-kpi-value" style={{ fontSize: 20 }}>fabricdatabuf64</span><span className="ci-kpi-sub">F64 · owner Fabric platform operations</span></section>
        <section className="ci-card"><div className="ci-kpi-head"><span className="ci-kpi-label">Risk now</span></div><span className="ci-kpi-value" style={{ color: "var(--ci-danger)" }}>100</span><span className="ci-kpi-sub">Peak risk 100 · throttling now</span></section>
        <section className="ci-card"><div className="ci-kpi-head"><span className="ci-kpi-label">Throttling began</span></div><span className="ci-kpi-value" style={{ fontSize: 20 }}>08:28:44 PM</span><span className="ci-kpi-sub">1 min after the heads-up</span></section>
      </div>
      <section className="ci-card" aria-label="Diagnosis">
        <div><h2>Diagnosis</h2><span className="ci-kpi-sub">What the monitor tells the owner, in one paragraph</span></div>
        <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55 }}>
          SM_Retail_Sales, behind the Sales Executive Dashboard in the SE&amp;I Customer Demos Workspace, is 95% of recent CU demand. Demand reached 177% of the F64 within 4 minutes of the load starting; the delay gauge crossed 100% a minute after the heads-up.
        </p>
      </section>
      <section className="ci-card" aria-label="Response plan">
        <div><h2>Response plan · least disruptive first</h2><span className="ci-kpi-sub">Each step shows the what-if risk, its approver and the exact mechanism. This build records a decision — it never runs the action.</span></div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {ACTIONS.map((a) => (
            <section key={a.key} className="ci-card" style={{ gap: 8 }}>
              <div className="ci-row" style={{ alignItems: "center", flexWrap: "wrap", gap: 8 }}>
                <span className={`ci-pill ${a.tone}`}>{a.badge}</span>
                <strong style={{ fontSize: 14 }}>{a.title}</strong>
                <span className="ci-pill" style={{ marginLeft: "auto" }}>{a.status}</span>
              </div>
              <span style={{ fontSize: 13 }}>{a.what}</span>
              <div className="ci-kpi-sub">Approver: {a.approver} · Affects: {a.affected}</div>
              <WhatIf from={a.from} to={a.to} />
              <code style={{ fontSize: 12, background: "var(--ci-neutral)", padding: "6px 8px", borderRadius: 6, overflowWrap: "anywhere" }}>{a.mechanism}</code>
              <div>
                {a.key === "notify"
                  ? <button type="button" className="ci-btn" onClick={notify}>Draft heads-up</button>
                  : <button type="button" className="ci-linkbtn" onClick={() => record(`${a.badge} — ${a.title}`)}>Propose &amp; record ›</button>}
              </div>
            </section>
          ))}
        </div>
      </section>
      <section className="ci-card" aria-label="Decision log">
        <div><h2>Decision log</h2><span className="ci-kpi-sub">Proposals recorded this session. In the real app these persist to a shared audit store.</span></div>
        {log.length === 0 ? <div className="ci-nodata">No decisions recorded yet. Propose an action above.</div> : (
          <div className="ci-table-wrap">
            <table className="ci-table">
              <thead><tr><th>When</th><th>Decision</th></tr></thead>
              <tbody>{log.map((d, i) => (<tr key={i}><td>{d.at}</td><td>{d.action}</td></tr>))}</tbody>
            </table>
          </div>
        )}
      </section>
    </>
  );
}

function Answer(): ReactElement {
  return (
    <>
      <p style={{ margin: 0 }}>Stopping the queries on SM_Retail_Sales clears it fastest — the what-if drops risk from 61 to 0, and it only affects open sessions on the Sales Executive Dashboard.</p>
      <p style={{ margin: 0 }}>Asking the team to pause barely helps (61 → 60). A temporary scale to F128 (61 → 3) or moving the workspace (61 → 1) are the no-user-impact options, but both need an approver.</p>
    </>
  );
}

export const respond: SampleScreen = {
  key: "respond",
  title: "Respond",
  Main,
  agent: {
    context: "Looking at: Respond · fabricdatabuf64 · open incident",
    question: "What's the least disruptive way to clear this?",
    suggestions: ["Which action clears it fastest?", "What happens if we do nothing?", "Draft the heads-up email"],
    placeholder: "Ask about this incident...",
    Answer,
  },
};

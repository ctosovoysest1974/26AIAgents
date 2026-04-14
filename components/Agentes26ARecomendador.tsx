"use client";

import { useMemo, useState } from "react";
import { ArrowRight, Brain, Filter, Layers3, Search, Sparkles, ExternalLink } from "lucide-react";
import { AGENTS_SOURCE, type AgentSource } from "@/data/agentes26a";

type Agent = AgentSource & {
  id: string;
  module: string;
  process: string;
  user?: string;
  keywords: string[];
};

const MODULE_COLORS: Record<string, string> = {
  ERP: "#375C62",
  SCM: "#243C40",
  HCM: "#4F2A32",
  CX: "#3F2F49",
  SALES: "#3F2F49",
  SERVICE: "#3F2F49",
  OCI: "#253C2C",
};

const STOPWORDS = new Set([
  "de",
  "del",
  "la",
  "el",
  "los",
  "las",
  "y",
  "o",
  "a",
  "en",
  "un",
  "una",
  "para",
  "por",
  "con",
  "sin",
  "al",
  "se",
  "su",
  "sus",
  "que",
  "es",
  "como",
  "the",
  "and",
  "or",
  "to",
  "of",
  "for",
  "in",
  "on",
  "at",
  "by",
  "an",
  "as",
  "from",
  "with",
  "into",
  "it",
  "this",
  "that",
  "ai",
  "ia",
  "oracle",
  "agente",
  "agentes",
  "asistente",
  "advisor",
  "assistant",
  "agent",
  "agents",
  "redwood",
  "cloud",
  "fusion",
]);

const CATEGORY_HELPERS = [
  {
    label: "Facturas / AP",
    text: "se me rechazan facturas antes del timbrado y tengo que revisarlas manualmente",
  },
  {
    label: "Mantenimiento",
    text: "no sé qué piezas pedir para mantenimiento y siempre consulto a alguien más",
  },
  {
    label: "RRHH",
    text: "quiero responder preguntas de empleados sobre ausencias, nómina y beneficios sin ir por varios menús",
  },
];

function normalize(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function slugify(text: string) {
  return normalize(text)
    .replace(/\s+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80);
}

function normalizeModule(rawModule: string) {
  const n = normalize(rawModule);
  if (n.startsWith("erp") || n.includes("finanzas") || n.includes("risk") || n.includes("riesgo")) return "ERP";
  if (
    n.startsWith("scm") ||
    n.includes("supply chain") ||
    n.includes("cadena de suministro") ||
    n.includes("logistics") ||
    n.includes("inventario") ||
    n.includes("compras") ||
    n.includes("abastecimiento") ||
    n.includes("planificacion") ||
    n.includes("manufactura") ||
    n.includes("almacen")
  ) return "SCM";
  if (n.startsWith("hcm") || n.includes("recursos humanos") || n.includes("nomina") || n.includes("talento") || n.includes("learning") || n.includes("recruit")) return "HCM";
  if (n.startsWith("service") || n.includes("servicio")) return "SERVICE";
  if (n.startsWith("ventas") || n.includes("sales")) return "SALES";
  if (n.startsWith("cx") || n.includes("customer experience")) return "CX";
  if (n.startsWith("oci")) return "OCI";
  return rawModule.trim().split(" - ")[0].toUpperCase();
}

function inferProcess(rawModule: string) {
  const parts = rawModule.split(" - ");
  return parts.slice(1).join(" - ").trim() || rawModule.trim();
}

function inferUser(module: string, title: string, description: string) {
  const p = normalize(`${title} ${description}`);
  if (module === "HCM") {
    if (p.includes("manager") || p.includes("gerente") || p.includes("mi equipo")) return "Gerente";
    if (p.includes("emplead")) return "Empleado";
    if (p.includes("rrhh") || p.includes("human")) return "RRHH";
  }
  if (module === "ERP") {
    if (p.includes("tesorer") || p.includes("cash")) return "Tesorería";
    if (p.includes("contab") || p.includes("ledger")) return "Contabilidad";
    if (p.includes("expense") || p.includes("gasto")) return "Finanzas";
  }
  if (module === "SCM") {
    if (p.includes("compr") || p.includes("sourcing") || p.includes("abastec")) return "Compras";
    if (p.includes("invent") || p.includes("almacen") || p.includes("warehouse") || p.includes("stock")) return "Almacén";
    if (p.includes("plan")) return "Planeación";
    if (p.includes("manten")) return "Mantenimiento";
    if (p.includes("order") || p.includes("pedido")) return "Operaciones";
  }
  if (module === "SERVICE") {
    if (p.includes("helpdesk") || p.includes("mesa de ayuda")) return "Mesa de ayuda";
    if (p.includes("servicio") || p.includes("service")) return "Servicio al cliente";
  }
  if (module === "SALES") return "Ventas";
  return undefined;
}

function extractKeywords(title: string, description: string, moduleLabel: string) {
  const text = normalize(`${title} ${description} ${moduleLabel}`);
  const tokens = text.split(" ").filter(Boolean);
  const keywords: string[] = [];
  const seen = new Set<string>();

  const add = (value: string) => {
    if (!value || seen.has(value)) return;
    seen.add(value);
    keywords.push(value);
  };

  for (const token of tokens) {
    if (token.length < 3) continue;
    if (STOPWORDS.has(token)) continue;
    if (/^\d+$/.test(token)) continue;
    add(token);
  }

  const phrases = [
    ["cuentas", "pagar"],
    ["libro", "mayor"],
    ["tiempo", "libre"],
    ["orden", "compra"],
    ["orden", "venta"],
    ["gestion", "tareas"],
    ["mesa", "ayuda"],
    ["recursos", "humanos"],
    ["ciclo", "planificacion"],
    ["control", "cumplimiento"],
    ["proveedor", "factura"],
    ["servicio", "cliente"],
    ["turno", "almacen"],
    ["employee", "concierge"],
    ["manager", "concierge"],
  ];

  for (const [a, b] of phrases) {
    const phrase = `${a} ${b}`;
    if (text.includes(phrase)) add(phrase);
  }

  return keywords.slice(0, 16);
}

const AGENTS: Agent[] = AGENTS_SOURCE.map((agent, index) => {
  const module = normalizeModule(agent.rawModule);
  const process = inferProcess(agent.rawModule);
  const user = inferUser(module, agent.title, agent.description);
  const keywords = extractKeywords(agent.title, agent.description, agent.rawModule);
  return {
    ...agent,
    id: slugify(`${agent.title}-${module}-${agent.release}-${index}`),
    module,
    process,
    user,
    keywords,
  };
});

const MODULE_FILTERS = ["Todos", ...Array.from(new Set(AGENTS.map((agent) => agent.module)))];

function scoreAgent(pain: string, agent: Agent) {
  const p = normalize(pain);
  const titleCorpus = normalize(agent.title);
  const descCorpus = normalize(agent.description);
  const agentCorpus = `${titleCorpus} ${descCorpus}`;
  let score = 0;
  const hits: string[] = [];

  for (const kw of agent.keywords) {
    const k = normalize(kw);
    if (!k) continue;
    const matched = p.includes(k);
    if (matched) {
      const strongHit = titleCorpus.includes(k) || descCorpus.includes(k);
      const weight = k.split(" ").length > 1 ? (strongHit ? 8 : 5) : strongHit ? 5 : 3;
      score += weight;
      hits.push(kw);
    }
  }

  if (p.includes("factura") || p.includes("timbr")) {
    if (agent.module === "ERP") score += 3;
    if (/factur|pagar|contabil/i.test(agentCorpus)) score += 4;
  }
  if (p.includes("pieza") || p.includes("mantenimiento")) {
    if (agent.module === "SCM") score += 3;
    if (/pieza|manten|inventario|service part/i.test(agentCorpus)) score += 5;
    if (/pieza.*servicio|servicio.*pieza/i.test(agentCorpus)) score += 4;
  }
  if (p.includes("empleado") || p.includes("nomina") || p.includes("beneficio") || p.includes("ausencia")) {
    if (agent.module === "HCM") score += 4;
    if (/beneficios|ausencias|nomina|compensacion/i.test(agentCorpus)) score += 6;
    if (/autoservicio.*emplead|emplead.*autoservicio/i.test(agentCorpus)) score += 5;
    if (/tiempo libre|ausencia|nomina|employee concierge|manager concierge/i.test(agentCorpus)) score += 5;
    if (/informacion personal|estado civil|datos personales/i.test(agentCorpus)) score -= 2;
  }
  if (p.includes("cliente") || p.includes("servicio") || p.includes("ticket") || p.includes("solicitud")) {
    if (agent.module === "SERVICE") score += 4;
    if (/servicio|request|ticket|helpdesk|service/i.test(agentCorpus)) score += 4;
  }

  return { score, hits: Array.from(new Set(hits)).slice(0, 4) };
}

export default function Agentes26ARecomendador() {
  const [pain, setPain] = useState("");
  const [selectedModule, setSelectedModule] = useState<string>("Todos");
  const [mode] = useState<"normal" | "api">("normal");
  const [apiEndpoint] = useState("/api/rag/agentes26a");

  const results = useMemo(() => {
    return AGENTS.map((agent) => {
      const { score, hits } = scoreAgent(pain, agent);
      return { agent, score, hits };
    })
      .filter((item) => (selectedModule === "Todos" ? true : item.agent.module === selectedModule))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3);
  }, [pain, selectedModule]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white px-4 py-6 text-slate-900 md:px-8 md:py-10">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border bg-white px-3 py-1 text-sm shadow-sm">
              <Sparkles className="h-4 w-4" />
              Prototipo de búsqueda de agentes Fusion 26A
            </div>
            <h1 className="text-3xl font-semibold tracking-tight md:text-5xl">
              Describe un dolor y recibe 2–3 agentes recomendados
            </h1>
            <p className="max-w-3xl text-sm text-slate-600 md:text-base">
              El catálogo se carga desde el archivo Agentes26A.txt, se normaliza y se ordena por relevancia para mostrar los agentes más útiles.
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-3 shadow-sm">
            <div className="text-xs font-medium uppercase tracking-wide text-slate-500">Modo</div>
            <div className="mt-1 text-sm text-slate-700">{mode === "normal" ? "Local" : "API"}</div>
          </div>
        </header>

        <section className="rounded-3xl border bg-white p-5 shadow-soft md:p-6">
          <div className="grid gap-4 md:grid-cols-[1.5fr_0.9fr]">
            <div className="space-y-3">
              <label className="text-sm font-medium">Dolor en lenguaje libre</label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-slate-400" />
                <input
                  value={pain}
                  onChange={(e) => setPain(e.target.value)}
                  placeholder='Ej. "se me rechazan facturas antes del timbrado" o "no sé qué piezas pedir para mantenimiento"'
                  className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 outline-none ring-0 transition focus:border-slate-400"
                />
              </div>
              <p className="text-xs text-slate-500">
                Prueba con frases reales del taller. El ranking usa coincidencias semánticas simples y palabras clave del catálogo.
              </p>
            </div>

            <div className="space-y-3">
              <label className="text-sm font-medium">Filtrar por módulo</label>
              <div className="flex flex-wrap gap-2">
                {MODULE_FILTERS.map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedModule(m)}
                    className={`rounded-full border px-3 py-2 text-sm transition ${selectedModule === m ? "border-slate-900 bg-slate-900 text-white" : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"}`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {mode === "api" ? (
            <div className="mt-5 rounded-2xl border bg-slate-50 p-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Layers3 className="h-4 w-4" />
                Integración sugerida con API
              </div>
              <p className="mt-2 text-sm text-slate-600">
                POST `pain_text, module_filter` a un endpoint RAG simple. La UI puede consumir la respuesta y pintar estas mismas tarjetas.
              </p>
              <div className="mt-3 grid gap-3 md:grid-cols-[1fr_auto]">
                <input value={apiEndpoint} readOnly className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm" />
                <button className="h-11 rounded-xl bg-slate-900 px-4 text-sm text-white">Usar endpoint</button>
              </div>
            </div>
          ) : null}
        </section>

        <main className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            {pain.trim() ? (
              results.length > 0 ? (
                results.map(({ agent, score, hits }, idx) => {
                  const color = MODULE_COLORS[agent.module] ?? "#475569";
                  return (
                    <article key={agent.id} className="overflow-hidden rounded-3xl border bg-white shadow-soft">
                      <div style={{ backgroundColor: color }} className="h-2 w-full" />
                      <div className="space-y-4 p-5 md:p-6">
                        <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-xl font-semibold">#{idx + 1} {agent.title}</h3>
                              <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">{agent.module}</span>
                              <span className="rounded-full border px-2.5 py-1 text-xs font-medium text-slate-600">Release {agent.release}</span>
                            </div>
                            <p className="text-sm text-slate-600">{agent.description}</p>
                            <p className="text-sm text-slate-500">Proceso: {agent.process} · Usuario objetivo: {agent.user ?? "No especificado"}</p>
                          </div>
                          <div className="rounded-2xl bg-slate-50 px-4 py-3 text-right">
                            <div className="text-xs uppercase tracking-wide text-slate-500">Relevancia</div>
                            <div className="text-2xl font-semibold">{score}</div>
                          </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                          {hits.length > 0 ? (
                            hits.map((h) => <span key={h} className="rounded-full bg-slate-900 px-3 py-1 text-xs font-medium text-white">Match: {h}</span>)
                          ) : (
                            <span className="rounded-full border px-3 py-1 text-xs font-medium text-slate-600">Sin coincidencias directas; recomendado por contexto</span>
                          )}
                        </div>

                        {agent.link ? (
                          <a href={agent.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-slate-900">
                            Ver fuente en Oracle Docs <ExternalLink className="h-4 w-4" />
                          </a>
                        ) : null}
                      </div>
                    </article>
                  );
                })
              ) : (
                <div className="rounded-3xl border border-dashed bg-white p-8 text-center text-slate-500 shadow-sm">
                  No se encontraron agentes con ese filtro.
                </div>
              )
            ) : (
              <div className="rounded-3xl border border-dashed bg-white p-8 text-center text-slate-500 shadow-sm">
                Escribe un dolor para ver los 2–3 agentes más relevantes.
              </div>
            )}
          </div>

          <aside className="space-y-4">
            <section className="rounded-3xl border bg-slate-900 p-5 text-white shadow-soft">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-200">
                <Brain className="h-4 w-4" />
                Sugerencias rápidas
              </div>
              <p className="mt-2 text-sm text-slate-300">Empieza con problemas reales del taller, no con nombres de agente.</p>
              <div className="mt-4 space-y-2">
                {CATEGORY_HELPERS.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setPain(item.text)}
                    className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-left text-sm transition hover:bg-white/10"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ))}
              </div>
            </section>

            <section className="rounded-3xl border bg-white p-5 shadow-soft">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Filter className="h-4 w-4" />
                Mapa de colores Oracle
              </div>
              <div className="mt-3 space-y-2">
                {Object.entries(MODULE_COLORS).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between rounded-2xl border px-3 py-2">
                    <div className="flex items-center gap-2">
                      <span className="h-4 w-4 rounded-full" style={{ backgroundColor: value }} />
                      <span className="text-sm font-medium">{key}</span>
                    </div>
                    <span className="text-xs text-slate-500">{value}</span>
                  </div>
                ))}
              </div>
            </section>
          </aside>
        </main>
      </div>
    </div>
  );
}

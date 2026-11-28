import { Lock, MessageSquare, Mail, ExternalLink, ShieldCheck, ArrowLeft, CheckCircle2, CircleDashed } from 'lucide-react';

// ── Constantes ─────────────────────────────────────────
const CONTACT_EMAIL = 'contacto@nexergy.ar';
const WHATSAPP_URL = 'https://wa.me/5491178148534';
const LINKTREE_URL = 'https://linktr.ee/nexergy.ar';
const PORTAL_URL = 'https://privado.nexergy.ar/';
const DEMO_URL = 'https://nexergy-demo.inglopezjj.workers.dev';

// ── Tipos ──────────────────────────────────────────────
interface FlowStep {
  n: string;
  tag: string;
  title: string;
  body: string;
  quote?: string;
}

interface McpTool {
  name: string;
  kind: 'read' | 'write';
  detail: string;
  guard: string;
}

interface McpGroup {
  unit: string;
  label: string;
  tools: McpTool[];
}

interface Control {
  title: string;
  detail: string;
  status: 'done' | 'design';
}

// ── Flujo MCP ──────────────────────────────────────────
const MCP_FLOW: FlowStep[] = [
  {
    n: '1',
    tag: 'La solicitud del cliente',
    title: 'Prompt operativo',
    body: 'El gerente de planta o el operador agroindustrial escribe en lenguaje natural, sin jerga técnica.',
    quote:
      '“Necesito maximizar el ahorro energético para las próximas 12 horas considerando el lote de cáscara de maní que entró hoy y el pico tarifario de las 18:00 hs.”',
  },
  {
    n: '2',
    tag: 'Cliente MCP',
    title: 'NEXERGY SYSTEMS',
    body: 'Capa SaaS de monitoreo, gemelo digital y analítica industrial. Es el tablero donde el cliente conversa con la plataforma, visualiza las recomendaciones auditadas y aprueba las maniobras antes de que impacten en la planta.',
  },
  {
    n: '3',
    tag: 'Servidor MCP',
    title: 'Núcleo NEXERGY · Plano de control aislado',
    body: 'Servidor MCP dedicado, desplegado en un plano de control separado de la red de planta, con túneles cifrados y acceso de confianza cero. Conecta la inteligencia artificial con el hierro de la instalación sin exponer la red industrial.',
  },
  {
    n: '4',
    tag: 'Herramientas, prompts y recursos',
    title: 'NEXERGY ENERGY · Solar · FLEX · AGRO',
    body: 'El servidor MCP se ramifica para operar las unidades físicas y de datos de la planta, con reglas deterministas que impiden comandos fuera de rango.',
  },
];

// ── Catálogo de herramientas MCP ───────────────────────
const MCP_TOOLS: McpGroup[] = [
  {
    unit: 'NEXERGY SYSTEMS',
    label: 'Plataforma transversal',
    tools: [
      {
        name: 'get_plant_state',
        kind: 'read',
        detail:
          'Estado del gemelo digital: variables de proceso, alarmas activas y disponibilidad de la planta.',
        guard: 'Solo lectura',
      },
      {
        name: 'query_historian',
        kind: 'read',
        detail:
          'Memoria episódica de la instalación: series históricas para comparar el rendimiento de un mismo lote de biomasa entre temporadas.',
        guard: 'Solo lectura',
      },
      {
        name: 'query_tariffs',
        kind: 'read',
        detail:
          'Memoria semántica: tarifas eléctricas vigentes y normativa de interconexión, con trazabilidad de la fuente.',
        guard: 'RAG',
      },
    ],
  },
  {
    unit: 'NEXERGY ENERGY · SOLAR',
    label: 'Generación monitoreada',
    tools: [
      {
        name: 'get_solar_yield',
        kind: 'read',
        detail:
          'Generación real contra generación esperada del parque, con recurso solar medido en sitio.',
        guard: 'Solo lectura',
      },
    ],
  },
  {
    unit: 'NEXERGY ENERGY · FLEX',
    label: 'Almacenamiento y despacho',
    tools: [
      {
        name: 'get_bess_state',
        kind: 'read',
        detail: 'Estado de carga, potencia disponible y ciclos acumulados del banco de baterías.',
        guard: 'Solo lectura',
      },
      {
        name: 'plan_arbitrage',
        kind: 'read',
        detail:
          'Plan de arbitraje por franjas tarifarias: en qué ventana conviene cargar y en cuál inyectar a red.',
        guard: 'Simulación',
      },
      {
        name: 'dispatch_setpoint',
        kind: 'write',
        detail:
          'Consigna de despacho a inversores bidireccionales y banco de baterías (InverterDispatchAPI / GridControlAPI).',
        guard: 'HIL + HITL',
      },
    ],
  },
  {
    unit: 'NEXERGY ENERGY · AGRO',
    label: 'Valorización de residuos',
    tools: [
      {
        name: 'get_biomass_stock',
        kind: 'read',
        detail:
          'Stock real de residuos agroindustriales, humedad medida y poder calorífico estimado (BiomassDatabaseAPI).',
        guard: 'Solo lectura',
      },
      {
        name: 'get_gasifier_state',
        kind: 'read',
        detail: 'Estado del gasificador y rendimiento del proceso de gasificación (GasificationModel).',
        guard: 'Solo lectura',
      },
      {
        name: 'get_genset_power',
        kind: 'read',
        detail: 'Potencia entregada por el grupo generador, en kWe.',
        guard: 'Solo lectura',
      },
      {
        name: 'log_biochar_batch',
        kind: 'write',
        detail: 'Registro del lote de biochar producido y emisión de créditos dCORs asociados.',
        guard: 'HIL + HITL',
      },
    ],
  },
  {
    unit: 'DOBLE HIL',
    label: 'Gobernanza de la maniobra',
    tools: [
      {
        name: 'validate_command',
        kind: 'read',
        detail:
          'Guardrails deterministas: rechaza cualquier consigna fuera de rango eléctrico o físico antes de que exista.',
        guard: 'Bloqueante',
      },
      {
        name: 'request_hil_approval',
        kind: 'write',
        detail:
          'Abre la aprobación del operador y la validación contra el gemelo digital antes de ejecutar en el hierro.',
        guard: 'HITL',
      },
    ],
  },
];

// ── Controles de gobernanza ────────────────────────────
const CONTROLS: Control[] = [
  {
    title: 'Doble HIL',
    detail:
      'Ninguna consigna de escritura se ejecuta sin validación contra el gemelo digital y aprobación explícita del operador.',
    status: 'done',
  },
  {
    title: 'Guardrails deterministas',
    detail:
      'Los límites eléctricos y físicos viven en reglas fuera del modelo. La IA no puede ampliarlos ni negociarlos.',
    status: 'done',
  },
  {
    title: 'Trazabilidad de maniobras',
    detail:
      'Cada invocación de herramienta queda registrada con qué se pidió, qué se validó, quién aprobó y cuándo.',
    status: 'done',
  },
  {
    title: 'Separación de planos OT / IT',
    detail:
      'El acceso a planta va por túnel cifrado con autenticación de confianza cero. La red industrial nunca queda expuesta.',
    status: 'done',
  },
  {
    title: 'IA responsable',
    detail:
      'Los datos de operación del cliente no se usan para entrenar modelos. La inferencia es aislada por instalación.',
    status: 'done',
  },
  {
    title: 'Seguridad de la información',
    detail:
      'Alineación con ISO/IEC 27001 y SOC 2, sobre infraestructura de proveedores que ya cuentan con ambas certificaciones.',
    status: 'design',
  },
  {
    title: 'Protección de datos personales',
    detail:
      'Minimización, plazos de retención definidos y derechos de acceso y supresión alineados a GDPR y CCPA.',
    status: 'design',
  },
];

// ── Helpers ────────────────────────────────────────────
function guardClass(guard: string): string {
  if (guard === 'HIL + HITL') return 'text-amber-300 border-amber-400/30 bg-amber-400/10';
  if (guard === 'Bloqueante') return 'text-red-300 border-red-400/30 bg-red-400/10';
  return 'text-gray-400 border-white/10 bg-white/5';
}

export default function Arquitectura() {
  const openAssistant = () => {
    if (typeof window !== 'undefined' && window.nexergyAsistenteOpen) {
      window.nexergyAsistenteOpen();
      return;
    }
    document.getElementById('nx-chat-btn')?.click();
  };

  return (
    <div className="min-h-screen bg-[#070c1e] text-white font-sans flex flex-col selection:bg-[#00BFFF] selection:text-[#070c1e]">
      {/* HEADER */}
      <header className="sticky top-0 z-50 w-full py-4 px-6 md:px-8 flex justify-between items-center border-b border-white/5 bg-[#050814]/80 backdrop-blur-md">
        <a href="/" className="flex items-center gap-2.5 group">
          <img src="/logo-black.png" alt="NEXERGY" className="h-9 w-auto" />
          <span className="font-extrabold tracking-wider text-[#00BFFF] text-xl font-mono">
            NEXERGY<span className="text-white">®</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-gray-500 group-hover:text-gray-300 transition-colors ml-1">
            <ArrowLeft className="w-3 h-3" /> Volver
          </span>
        </a>

        <a
          href={PORTAL_URL}
          className="bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 shadow-lg shadow-purple-500/10"
        >
          <Lock className="w-3.5 h-3.5 text-purple-400" />
          Acceso Confidencial
        </a>
      </header>

      <main className="py-16 px-6 max-w-4xl mx-auto w-full">
        {/* HERO */}
        <div className="text-center mb-14">
          <span className="text-xs font-bold font-mono tracking-widest text-[#00BFFF] uppercase mb-3 block">
            Arquitectura MCP
          </span>
          <h1 className="text-2xl md:text-4xl font-extrabold text-white mb-4">
            Del lenguaje natural al despacho de energía
          </h1>
          <p className="text-gray-300 text-sm max-w-2xl mx-auto leading-relaxed">
            Un servidor MCP dedicado expone las herramientas de cada unidad de negocio. El asistente
            consulta, simula y propone; ninguna consigna llega al hierro sin validación contra el
            gemelo digital y aprobación del operador.
          </p>
        </div>

        {/* FLUJO */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MCP_FLOW.map((s) => (
            <div
              key={s.n}
              className="bg-[#0a0e27] border border-white/10 rounded-2xl p-6 hover:border-[#00BFFF]/40 transition-colors flex flex-col"
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#00BFFF]/15 text-[#00BFFF] font-mono font-bold text-sm">
                  {s.n}
                </span>
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase">
                  {s.tag}
                </span>
              </div>
              <h2 className="text-base font-extrabold text-white mb-2">{s.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed">{s.body}</p>
              {s.quote && (
                <p className="mt-4 text-[13px] italic text-[#00BFFF]/90 border-l-2 border-[#00BFFF]/40 pl-3 leading-relaxed">
                  {s.quote}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* CATÁLOGO MCP */}
        <section className="mt-16">
          <div className="text-center mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
              Catálogo de herramientas MCP
            </p>
            <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
              Las herramientas de lectura se ejecutan directo. Las de escritura no llegan al hierro
              sin Doble HIL.
            </p>
          </div>

          <div className="space-y-8">
            {MCP_TOOLS.map((g) => (
              <div key={g.unit}>
                <div className="flex items-baseline gap-3 mb-3 px-1">
                  <h3 className="text-sm font-extrabold text-white">{g.unit}</h3>
                  <span className="text-[11px] text-gray-500 uppercase tracking-widest">
                    {g.label}
                  </span>
                </div>

                <div className="space-y-2">
                  {g.tools.map((t) => (
                    <div
                      key={t.name}
                      className="grid grid-cols-1 md:grid-cols-[200px_1fr_120px] gap-2 md:gap-5 bg-[#0a0e27] border border-white/10 rounded-xl px-5 py-4 hover:border-[#00BFFF]/30 transition-colors items-start"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            t.kind === 'write' ? 'bg-amber-400' : 'bg-[#00BFFF]'
                          }`}
                        />
                        <code className="text-[13px] font-mono text-gray-200">{t.name}</code>
                      </div>

                      <p className="text-[13px] text-gray-400 leading-relaxed">{t.detail}</p>

                      <span
                        className={`justify-self-start md:justify-self-end text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-md border ${guardClass(
                          t.guard,
                        )}`}
                      >
                        {t.guard}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-5 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00BFFF]" /> lectura
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400" /> escritura — requiere Doble HIL
            </span>
          </div>
        </section>

        {/* GOBERNANZA Y CUMPLIMIENTO */}
        <section className="mt-20">
          <div className="text-center mb-8">
            <p className="text-xs font-bold tracking-widest text-gray-400 uppercase mb-2">
              Gobernanza y cumplimiento
            </p>
            <p className="text-sm text-gray-500 max-w-xl mx-auto leading-relaxed">
              Controles de seguridad aplicados al ciclo completo de la maniobra, desde la consulta
              hasta la ejecución en planta.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {CONTROLS.map((c) => (
              <div
                key={c.title}
                className="bg-[#0a0e27] border border-white/10 rounded-xl p-5 hover:border-[#00BFFF]/30 transition-colors"
              >
                <div className="flex items-start gap-2.5 mb-2">
                  {c.status === 'done' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  ) : (
                    <CircleDashed className="w-4 h-4 text-gray-500 shrink-0 mt-0.5" />
                  )}
                  <h4 className="text-sm font-bold text-white leading-tight">{c.title}</h4>
                </div>
                <p className="text-[13px] text-gray-400 leading-relaxed pl-6">{c.detail}</p>
              </div>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-[11px] text-gray-500">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" /> implementado
            </span>
            <span className="flex items-center gap-1.5">
              <CircleDashed className="w-3 h-3 text-gray-500" /> en diseño
            </span>
          </div>
        </section>

        {/* CIERRE DOBLE HIL */}
        <div className="mt-12 flex items-start gap-3 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl p-6">
          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-300 leading-relaxed">
            <strong className="text-emerald-400">Doble HIL.</strong> Ninguna maniobra llega al hierro
            sin pasar por <em>Hardware-in-the-Loop</em> (validación contra el gemelo digital) y{' '}
            <em>Human-in-the-Loop</em> (aprobación del operador). La IA propone; la planta decide.
          </p>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <button
            onClick={openAssistant}
            className="inline-flex items-center gap-2 bg-[#00BFFF] hover:bg-cyan-400 text-[#070c1e] font-bold px-8 py-4 rounded-xl transition-all cursor-pointer shadow-lg shadow-[#00BFFF]/20"
          >
            <MessageSquare className="w-5 h-5" />
            Empezar con el asistente
          </button>

          <div className="mt-6">
            <a
              href={DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-gray-400 hover:text-[#00BFFF] transition-colors"
            >
              Ver demos en vivo
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-white/5 bg-[#050814] text-center text-sm text-gray-500 space-y-3">
        <p>
          © 2026 <strong className="text-gray-300">OPTINEX S.A.S.</strong> — Todos los derechos
          reservados.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00BFFF] transition-colors"
          >
            WhatsApp +54 9 11 7814 8534
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex items-center gap-1.5 hover:text-[#00BFFF] transition-colors"
          >
            <Mail className="w-3 h-3" />
            {CONTACT_EMAIL}
          </a>
          <a
            href={LINKTREE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#00BFFF] transition-colors"
          >
            linktr.ee/nexergy.ar
          </a>
        </div>
      </footer>
    </div>
  );
}

import { Lock, MessageSquare, Mail, ExternalLink, ShieldCheck, ArrowLeft } from 'lucide-react';

const MCP_FLOW = [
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
    body: 'Capa SaaS de monitoreo, gemelo digital y analítica industrial. Es el tablero donde el cliente conversa con la plataforma, visualiza las recomendaciones auditadas y aprueba las maniobras (Human-in-the-Loop) antes de que impacten en la planta.',
  },
  {
    n: '3',
    tag: 'Servidor MCP',
    title: 'Núcleo NEXERGY (Edge + Cloudflare)',
    body: 'Servidor MCP dedicado, alojado sobre Workers y Tunnels bajo políticas Zero Trust. Es el traductor seguro y de baja latencia que conecta la inteligencia artificial con el hierro de la instalación sin exponer la red industrial.',
  },
  {
    n: '4',
    tag: 'Herramientas, prompts y recursos',
    title: 'NEXERGY AGRO & NEXERGY FLEX',
    body: 'El servidor MCP se ramifica para operar las unidades físicas y de datos de la planta, con reglas deterministas que impiden comandos fuera de rango.',
  },
];

const MCP_MAP = [
  {
    from: 'find / Find title',
    unit: 'NEXERGY AGRO',
    sub: 'Sensores y termodinámica',
    detail:
      'Consulta el stock real de residuos agroindustriales, mide la humedad de la biomasa y simula el rendimiento del gasificador (BiomassDatabaseAPI / GasificationModel).',
  },
  {
    from: 'recommend',
    unit: 'NEXERGY FLEX',
    sub: 'Potencia y almacenamiento',
    detail:
      'Calcula y prepara las consignas de despacho para inversores bidireccionales y bancos de baterías (InverterDispatchAPI / GridControlAPI), validado previamente por Hardware-in-the-Loop.',
  },
  {
    from: 'Personal collection / Top books',
    unit: 'Memoria de planta & tarifas',
    sub: 'RAG',
    detail:
      'Accede a la memoria episódica de la instalación (cómo rindió esa misma biomasa el invierno pasado) y a la memoria semántica (tarifas eléctricas vigentes y normativas de interconexión).',
  },
  {
    from: 'Recommend taste',
    unit: 'Algoritmos patentados',
    sub: 'Guardrails',
    detail:
      'Reglas deterministas de seguridad eléctrica y física que impiden que la IA tome decisiones peligrosas o alucine comandos fuera de rango.',
  },
];

export default function Arquitectura() {
  const openAssistant = () => {
    if (typeof window !== 'undefined' && (window as any).nexergyAsistenteOpen) {
      (window as any).nexergyAsistenteOpen();
    } else {
      const btn = document.getElementById('nx-chat-btn');
      if (btn) (btn as HTMLElement).click();
    }
  };

  const handleContact = () => {
    const subject = encodeURIComponent('Consulta desde la web Nexergy');
    const body = encodeURIComponent('Hola Nexergy, quiero más información sobre el proyecto.');
    const mailto = `mailto:contacto@nexergy.ar?subject=${subject}&body=${body}`;
    const gmail = `https://mail.google.com/mail/?view=cm&fs=1&to=contacto@nexergy.ar&su=${subject}&body=${body}`;
    window.location.href = mailto;
    setTimeout(() => {
      if (!document.hidden && document.hasFocus()) {
        window.open(gmail, '_blank');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#070c1e] text-white font-sans flex flex-col justify-between selection:bg-[#00BFFF] selection:text-[#070c1e]">
      {/* HEADER */}
      <header className="w-full py-6 px-8 flex justify-between items-center border-b border-white/5 bg-[#050814]/80 backdrop-blur-md">
        <a href="/" className="flex items-center gap-3 group">
          <span className="font-extrabold tracking-wider text-[#00BFFF] text-xl font-mono">
            NEXERGY<span className="text-white">®</span>
          </span>
          <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] text-gray-500 group-hover:text-gray-300 transition-colors">
            <ArrowLeft className="w-3 h-3" /> Volver
          </span>
        </a>
        <a
          href="https://privado.nexergy.ar/"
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
            El mismo flujo estandarizado que conecta a un usuario con una librería, en NEXERGY conecta
            al operador industrial con la valorización térmica de sus residuos y el despacho inteligente
            de su energía.
          </p>
        </div>

        {/* LOS 4 BLOQUES DEL FLUJO */}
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

        {/* TABLA DE EQUIVALENCIAS */}
        <section className="mt-16">
          <p className="text-xs font-bold tracking-widest text-gray-400 uppercase text-center mb-5">
            Equivalencias: Stanford → NEXERGY
          </p>
          <div className="space-y-3">
            {MCP_MAP.map((r) => (
              <div
                key={r.from}
                className="grid grid-cols-1 md:grid-cols-[1fr_1fr_1.6fr] gap-3 md:gap-5 bg-[#0a0e27] border border-white/10 rounded-xl p-5 hover:border-[#00BFFF]/30 transition-colors"
              >
                <div>
                  <span className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-1">
                    En la imagen
                  </span>
                  <code className="text-[13px] font-mono text-gray-300">{r.from}</code>
                </div>
                <div>
                  <span className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-1">
                    En NEXERGY
                  </span>
                  <span className="text-sm font-bold text-[#00BFFF]">{r.unit}</span>
                  <span className="block text-[11px] text-gray-500 mt-0.5">{r.sub}</span>
                </div>
                <div>
                  <span className="block text-[10px] font-bold tracking-widest text-gray-500 uppercase mb-1">
                    Función
                  </span>
                  <p className="text-[13px] text-gray-400 leading-relaxed">{r.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CIERRE DOBLE HIL */}
        <div className="mt-10 flex items-start gap-3 bg-emerald-500/5 border border-emerald-500/25 rounded-2xl p-6">
          <ShieldCheck className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-gray-300 leading-relaxed">
            <strong className="text-emerald-400">Doble HIL.</strong> Ninguna maniobra llega al hierro sin
            pasar por <em>Hardware-in-the-Loop</em> (validación contra el gemelo digital) y{' '}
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
        </div>
      </main>

      {/* FOOTER */}
      <footer className="py-8 px-6 border-t border-white/5 bg-[#050814] text-center text-sm text-gray-500 space-y-2">
        <p>
          © 2026 <strong>OPTINEX S.A.S.</strong> — Todos los derechos reservados. Para solicitar acceso
          autorizado al portal confidencial{' '}
          <a
            href="https://wa.me/5491178148534"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#25D366] hover:underline font-bold transition-colors inline-block"
          >
            Celular +54 9 11 7814 8534
          </a>
        </p>
        <div className="flex items-center justify-center gap-4 text-sm pt-1">
          <button
            onClick={handleContact}
            className="text-[#00BFFF] hover:text-cyan-300 font-medium transition-colors inline-flex items-center gap-1.5 cursor-pointer"
            title="Escribinos: contacto@nexergy.ar"
          >
            <Mail className="w-4 h-4" />
            contacto@nexergy.ar
          </button>
          <span className="text-gray-700">•</span>
          <a
            href="https://linktr.ee/nexergy.ar"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#00BFFF] hover:text-cyan-300 font-medium transition-colors inline-flex items-center gap-1.5"
          >
            Linktree <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </footer>
    </div>
  );
}

import React, { useRef, useEffect } from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Globe, Cpu, Award } from 'lucide-react';
import { t } from '../../i18n/dictionary';
import { factionAlias } from '../../i18n/content';

interface DataCenterNode {
  id: string;
  name: string;
  region: string;
  x: number;
  y: number;
  factionId: string;
  gpus: string;
  gw: string;
}

export const ComputeWorldMap: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { factions, playerFactionId, locale } = useGameStore();

  const nodes: DataCenterNode[] = [
    { id: 'us_west', name: 'US West Cluster (Silicon Valley)', region: 'North America', x: 220, y: 180, factionId: 'openai_ms', gpus: '45k H100 / 12k B200', gw: '1.2 GW' },
    { id: 'us_east', name: 'US East Stargate Mega-DC (Virginia)', region: 'North America', x: 320, y: 200, factionId: 'openai_ms', gpus: '60k H100 / 25k B200', gw: '2.5 GW' },
    { id: 'eu_west', name: 'EU Central Hub (Frankfurt & Dublin)', region: 'Europe', x: 540, y: 150, factionId: 'google_anthropic', gpus: '38k H100 / 8.5k B200', gw: '0.9 GW' },
    { id: 'eu_north', name: 'Nordic Clean Nuclear Region', region: 'Europe', x: 570, y: 110, factionId: 'google_anthropic', gpus: '25k H100 / 5k B200', gw: '0.6 GW' },
    { id: 'asia_east', name: 'APAC Edge Hub (Tokyo & Singapore)', region: 'Asia-Pacific', x: 800, y: 220, factionId: 'meta_llama', gpus: '55k H100 / 6k B200', gw: '1.1 GW' },
    { id: 'us_south', name: 'Southwest Solar & SMR Cluster', region: 'North America', x: 260, y: 240, factionId: 'niche_startups', gpus: '12k H100 / 1.5k B200', gw: '0.3 GW' }
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animFrameId: number;
    let angle = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Background grid lines
      ctx.strokeStyle = 'rgba(30, 41, 59, 0.4)';
      ctx.lineWidth = 1;
      for (let x = 0; x < canvas.width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Draw interconnecting data beams between nodes
      ctx.lineWidth = 1.5;
      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const n1 = nodes[i];
          const n2 = nodes[j];

          const grad = ctx.createLinearGradient(n1.x, n1.y, n2.x, n2.y);
          const fac1 = factions[n1.factionId as keyof typeof factions];
          const fac2 = factions[n2.factionId as keyof typeof factions];

          grad.addColorStop(0, fac1?.color || '#3b82f6');
          grad.addColorStop(1, fac2?.color || '#10b981');

          ctx.strokeStyle = grad;
          ctx.globalAlpha = 0.35;
          ctx.beginPath();
          ctx.moveTo(n1.x, n1.y);
          ctx.lineTo(n2.x, n2.y);
          ctx.stroke();
          ctx.globalAlpha = 1.0;
        }
      }

      // Pulse particle on interconnects
      angle += 0.03;
      nodes.forEach((n, idx) => {
        const fac = factions[n.factionId as keyof typeof factions];
        const color = fac?.color || '#f59e0b';

        // Outer pulsing ring
        const radius = 12 + Math.sin(angle + idx) * 4;
        ctx.beginPath();
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `${color}20`;
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Inner solid core
        ctx.beginPath();
        ctx.arc(n.x, n.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();

        // Label
        ctx.font = 'bold 11px sans-serif';
        ctx.fillStyle = '#f8fafc';
        ctx.fillText(n.name, n.x + 14, n.y + 4);

        ctx.font = '10px monospace';
        ctx.fillStyle = '#94a3b8';
        ctx.fillText(`${n.gpus} | ${n.gw}`, n.x + 14, n.y + 18);
      });

      animFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animFrameId);
    };
  }, [factions]);

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <div className="rotk-box p-5 rounded-xl flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-black text-amber-400 flex items-center gap-2">
            <Globe className="w-5 h-5" />
            {t('nav_worldmap', locale)}
          </h1>
          <p className="text-slate-300 text-xs mt-1">
            {t('worldmap_subtitle', locale)}
          </p>
        </div>
      </div>

      {/* Map & Leaderboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Canvas World Map (2 cols) */}
        <div className="lg:col-span-2 rotk-box p-4 rounded-xl flex flex-col justify-between space-y-3">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-300 border-b border-slate-800 pb-2">
            <span className="flex items-center gap-2">
              <Cpu className="w-4 h-4 text-cyan-400" />
              {t('worldmap_cluster_distribution', locale)}
            </span>
            <span className="text-emerald-400 font-mono">{t('worldmap_online', locale)}</span>
          </div>

          <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 relative">
            <canvas
              ref={canvasRef}
              width={950}
              height={420}
              className="w-full h-[420px] object-cover"
            />
          </div>
        </div>

        {/* LMSYS Chatbot Arena Leaderboard */}
        <div className="rotk-box p-5 rounded-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-amber-400" />
              <h2 className="font-bold text-slate-100 text-sm">{t('worldmap_arena', locale)}</h2>
            </div>
            <span className="text-[10px] font-mono text-slate-400">2026 ELO Benchmark</span>
          </div>

          <div className="space-y-3 font-mono text-xs">
            <div className="bg-slate-950 p-3 rounded-lg border border-amber-500/40 flex items-center justify-between">
              <div>
                <div className="text-amber-400 font-bold">{locale === 'ko' ? '1위.' : '#1'} Frontier 1.0 (GPT-5 Class)</div>
                <div className="text-[10px] text-slate-400">{factionAlias(factions.openai_ms, locale)}</div>
              </div>
              <span className="text-emerald-400 font-bold text-sm">1385 ELO</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-emerald-300 font-bold">{locale === 'ko' ? '2위.' : '#2'} Gemini 2.0 Pro / Claude 3.7</div>
                <div className="text-[10px] text-slate-400">{factionAlias(factions.google_anthropic, locale)}</div>
              </div>
              <span className="text-emerald-400 font-bold text-sm">1360 ELO</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-purple-300 font-bold">{locale === 'ko' ? '3위.' : '#3'} Llama 4 405B Ultra</div>
                <div className="text-[10px] text-slate-400">{factionAlias(factions.meta_llama, locale)}</div>
              </div>
              <span className="text-emerald-400 font-bold text-sm">1340 ELO</span>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-amber-300 font-bold">{locale === 'ko' ? '4위.' : '#4'} Agentic Enterprise Niche</div>
                <div className="text-[10px] text-slate-400">{factionAlias(factions.niche_startups, locale)}</div>
              </div>
              <span className="text-amber-400 font-bold text-sm">1295 ELO</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

'use client';

import React, { useEffect, useState } from 'react';
// Asegúrate de haber instalado los iconos: npm install lucide-react
import { 
  Layers, 
  Clock, 
  Globe, 
  BarChart2, 
  Users, 
  UserCheck, 
  MousePointerClick, 
  PlayCircle, 
  ArrowUpRight 
} from 'lucide-react';

export default function Dashboard() {
  // Configuración del video
  // ID del video de YouTube (parte final del link: v=BmwZ6tumY64)
  const YOUTUBE_VIDEO_ID = "BmwZ6tumY64"; 
  const [videoSrc, setVideoSrc] = useState("");
  const [mounted, setMounted] = useState(false);

  // Efecto para inicializar animaciones y video
  useEffect(() => {
    setMounted(true);
    // autoplay=1: Auto-reproducir
    // mute=1: Obligatorio para autoplay en navegadores modernos (Chrome/Edge)
    setVideoSrc(`https://www.youtube.com/embed/${YOUTUBE_VIDEO_ID}?autoplay=1&mute=1&controls=1&rel=0&modestbranding=1`);
  }, []);

  // --- DATOS ---
  const chartData = [20, 35, 60, 85, 95, 80, 90, 85, 75, 60, 80, 90, 85, 95];

  const countries = [
    { label: 'Rep. Dominicana', value: '41.5%', width: '41.5%', color: 'bg-blue-500' },
    { label: 'Estados Unidos', value: '27.1%', width: '27.1%', color: 'bg-red-500' },
    { label: 'Venezuela', value: '8.6%', width: '15%', color: 'bg-yellow-500' },
    { label: 'Puerto Rico', value: '4.9%', width: '10%', color: 'bg-red-400' },
    { label: 'Panamá', value: '3.1%', width: '8%', color: 'bg-blue-400' }
  ];

  const traffic = [
    { label: 'Exploración', value: '71.5%', width: '71.5%', color: 'bg-[#ff004c]' },
    { label: 'Búsqueda YT', value: '18.9%', width: '18.9%', color: 'bg-emerald-400' },
    { label: 'Otras funciones', value: '2.5%', width: '10%', color: 'bg-orange-400' },
    { label: 'Directo/Desc.', value: '2.4%', width: '9%', color: 'bg-purple-400' },
    { label: 'Sugeridos', value: '2.3%', width: '8%', color: 'bg-blue-400' }
  ];

  const ageData = [
    { label: '13-17', height: '5%', top: false },
    { label: '18-24', height: '40%', top: false },
    { label: '25-34', height: '100%', top: true },
    { label: '35-44', height: '45%', top: false },
    { label: '45-54', height: '15%', top: false },
    { label: '55+', height: '5%', top: false },
  ];

  return (
    <main className="min-h-screen bg-black text-white flex items-center justify-center p-4 md:p-8 font-sans selection:bg-pink-500/30 overflow-x-hidden">
      
      {/* Estilos Globales para animaciones y scrollbar */}
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background-color: #333; border-radius: 20px; }
        
        .glass-panel {
          background: rgba(26, 26, 26, 0.6);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
        }

        @keyframes growUp { to { transform: scaleY(1); } }
        @keyframes fadeIn { to { opacity: 1; transform: translateY(0); } }
      `}</style>

      {/* Contenedor Principal */}
      <div className="w-full max-w-7xl bg-[#111] rounded-[40px] p-6 md:p-10 shadow-2xl border border-white/5 relative overflow-hidden flex flex-col">
        
        {/* Decoración Superior */}
        <div className="absolute top-0 left-8 md:left-12 w-32 h-4 bg-[#111] -mt-2 rounded-t-2xl z-20"></div>
        
        {/* Luces Ambientales de Fondo */}
        <div className="absolute top-[-20%] left-[-10%] w-[500px] h-[500px] bg-red-900/20 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[500px] h-[500px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none"></div>

        {/* --- SECCIÓN DE VIDEO --- */}
        <div className={`relative z-30 mb-10 flex flex-col items-center w-full transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="w-full max-w-4xl shadow-[0_0_50px_rgba(255,0,0,0.15)] rounded-2xl p-1 bg-gradient-to-b from-white/10 to-transparent">
            <div className="aspect-video w-full bg-black rounded-xl overflow-hidden relative group border border-white/5">
              {mounted && (
                <iframe 
                  className="w-full h-full" 
                  src={videoSrc} 
                  title="YouTube video player" 
                  frameBorder="0" 
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
                  allowFullScreen
                ></iframe>
              )}
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-gray-500 text-xs uppercase tracking-widest font-bold">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
            Transmisión Histórica
          </div>
        </div>

        {/* --- GRÁFICO PRINCIPAL --- */}
        <div className={`relative z-10 mb-12 transition-all duration-1000 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-4xl font-bold tracking-tight mb-1 bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Vistas Totales</h1>
              <p className="text-gray-400 text-sm font-medium">Oct 19, 2025 - Nov 27, 2025 (38 Días)</p>
            </div>
            
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-md px-5 py-2.5 rounded-full border border-white/10 shadow-lg">
              <div className="flex items-center gap-3">
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-[#ff004c]"></span>
                </span>
                <span className="text-gray-200 text-lg font-bold">689.1M Vistas</span>
              </div>
            </div>
          </div>

          {/* Barras del Gráfico */}
          <div className="flex items-end justify-between gap-2 md:gap-4 h-64 px-2">
            <div className="hidden md:flex flex-col justify-between h-48 pb-6 text-gray-500 text-xs font-mono font-medium opacity-50">
                <span>20M</span><span>15M</span><span>10M</span><span>5M</span>
            </div>
            {chartData.map((height, i) => (
              <div key={i} className="flex flex-col items-center gap-4 group cursor-pointer flex-1 h-full justify-end">
                <div className="relative w-full h-48 flex items-end justify-center">
                  <div 
                    className={`w-full max-w-[20px] bg-gradient-to-t from-red-900/40 to-[#ff004c] rounded-t-sm transition-all duration-1000 ease-out group-hover:brightness-125 group-hover:shadow-[0_0_25px_rgba(255,0,76,0.6)]`}
                    style={{ 
                      height: mounted ? `${height}%` : '0%', 
                      transitionDelay: `${i * 0.05}s` 
                    }}
                  ></div>
                  <div className="absolute bottom-0 w-full max-w-[20px] h-4 bg-gradient-to-b from-[#ff004c]/30 to-transparent blur-md"></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* --- GRID DE TARJETAS --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 relative z-10">
            
          {/* 1. IMPRESIONES */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 bg-gradient-to-br from-[#1a2e1a]/80 to-[#4ade80]/10 backdrop-blur-xl border border-white/10 shadow-2xl ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-start">
              <Layers className="text-green-400 w-8 h-8" />
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-1">1.2B</h3>
              <p className="text-gray-300 text-sm font-medium">Impresiones Totales</p>
            </div>
          </div>

          {/* 2. TIEMPO DE VISUALIZACIÓN */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 delay-75 bg-[#1a1a1a]/60 backdrop-blur-xl border border-white/10 shadow-2xl ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-start">
              <Clock className="text-white w-8 h-8" />
              <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white hover:text-black transition-colors cursor-pointer">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-1">418.2M</h3>
              <p className="text-gray-400 text-sm font-medium">Horas de Reproducción</p>
            </div>
          </div>

          {/* 3. TOP PAÍSES */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col border border-white/10 shadow-2xl bg-[#1a1a1a]/60 backdrop-blur-xl transition-all duration-500 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <Globe className="text-blue-400 w-5 h-5" />
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Top Países</span>
              </div>
            </div>
            <div className="flex flex-col justify-between flex-1">
              {countries.map((item, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between text-xs text-gray-400 mb-1 group-hover:text-white transition-colors">
                    <span className="truncate max-w-[140px] font-medium">{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="w-full bg-gray-800/50 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-1.5 rounded-full ${item.color} shadow-[0_0_8px_currentColor] opacity-80 group-hover:opacity-100 transition-all duration-1000 ease-out`} 
                      style={{ width: mounted ? item.width : '0%', transitionDelay: `${0.5 + (i * 0.1)}s` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4. FUENTES DE TRÁFICO */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col border border-white/10 shadow-2xl bg-[#1a1a1a]/60 backdrop-blur-xl transition-all duration-500 delay-150 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2">
                <BarChart2 className="text-purple-400 w-5 h-5" />
                <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Tráfico</span>
              </div>
            </div>
            <div className="flex flex-col justify-between flex-1">
              {traffic.map((item, i) => (
                <div key={i} className="group">
                  <div className="flex justify-between text-xs text-gray-400 mb-1 group-hover:text-white transition-colors">
                    <span className="truncate max-w-[140px] font-medium">{item.label}</span>
                    <span>{item.value}</span>
                  </div>
                  <div className="w-full bg-gray-800/50 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className={`h-1.5 rounded-full ${item.color} shadow-[0_0_8px_currentColor] opacity-80 group-hover:opacity-100 transition-all duration-1000 ease-out`} 
                      style={{ width: mounted ? item.width : '0%', transitionDelay: `${0.5 + (i * 0.1)}s` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. GÉNERO */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col bg-gradient-to-br from-[#1e1b2e]/80 to-[#2d2a4a]/50 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center gap-2 mb-4">
              <Users className="text-indigo-400 w-5 h-5" />
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Género</span>
            </div>
            <div className="flex flex-1 items-center gap-6">
              {/* Mujeres */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <span className="text-3xl font-bold text-pink-400 drop-shadow-[0_0_10px_rgba(236,72,153,0.5)]">53.1%</span>
                <div className="w-full bg-gray-800/50 h-24 rounded-xl relative overflow-hidden flex items-end justify-center">
                  <div className={`w-full bg-pink-500/80 shadow-[0_0_20px_rgba(236,72,153,0.4)] transition-all duration-1000 ease-out`} style={{ height: mounted ? '53%' : '0%', transitionDelay: '0.7s' }}></div>
                  <span className="absolute bottom-2 text-[10px] font-bold text-white/90">Mujeres</span>
                </div>
              </div>
              {/* Hombres */}
              <div className="flex-1 flex flex-col items-center gap-2">
                <span className="text-3xl font-bold text-blue-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">46.7%</span>
                <div className="w-full bg-gray-800/50 h-24 rounded-xl relative overflow-hidden flex items-end justify-center">
                  <div className={`w-full bg-blue-500/80 shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all duration-1000 ease-out`} style={{ height: mounted ? '47%' : '0%', transitionDelay: '0.8s' }}></div>
                  <span className="absolute bottom-2 text-[10px] font-bold text-white/90">Hombres</span>
                </div>
              </div>
            </div>
          </div>

          {/* 6. EDAD */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col bg-[#1a1a1a]/60 backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex items-center gap-2 mb-2">
              <UserCheck className="text-yellow-400 w-5 h-5" />
              <span className="text-xs text-gray-400 font-bold uppercase tracking-wider">Edad</span>
            </div>
            <div className="flex items-end justify-between flex-1 pt-2 gap-2">
              {ageData.map((item, i) => (
                <div key={i} className="flex flex-col items-center gap-2 group flex-1 h-full justify-end">
                  <div className="relative w-full flex items-end justify-center h-full">
                    <div 
                      className={`w-full max-w-[12px] rounded-t-sm transition-all duration-1000 ease-out ${item.top ? 'bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,0.5)]' : 'bg-gray-700/50 group-hover:bg-gray-600'}`}
                      style={{ height: mounted ? item.height : '0%', transitionDelay: `${0.8 + (i * 0.05)}s` }}
                    ></div>
                  </div>
                  <span className={`text-[9px] font-bold whitespace-nowrap ${item.top ? 'text-yellow-400' : 'text-gray-500'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* 7. CTR */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 delay-300 bg-gradient-to-br from-[#0f242a]/80 to-[#22d3ee]/10 backdrop-blur-xl border border-white/10 shadow-2xl ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-start">
              <MousePointerClick className="text-cyan-400 w-8 h-8" />
              <span className="bg-black/40 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-cyan-300 border border-cyan-500/30">ALTO</span>
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-1">48.0%</h3>
              <p className="text-gray-300 text-sm font-medium">Click-Through Rate (CTR)</p>
            </div>
          </div>

          {/* 8. DURACIÓN MEDIA */}
          <div className={`p-6 rounded-3xl h-64 flex flex-col justify-between group hover:scale-[1.02] transition-all duration-500 delay-500 bg-gradient-to-br from-[#2e1a22]/80 to-[#ff004c]/20 backdrop-blur-xl border border-white/10 shadow-2xl ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="flex justify-between items-start">
              <PlayCircle className="text-red-400 w-8 h-8" />
            </div>
            <div>
              <h3 className="text-4xl font-bold text-white mb-1">36:25</h3>
              <p className="text-gray-300 text-sm font-medium">Duración Media</p>
            </div>
          </div>

        </div>
      </div>
    </main>
  );
}
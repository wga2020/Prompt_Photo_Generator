'use client';

import { motion } from 'framer-motion';
import { Camera, Image, Scan, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function StudioHero() {
  const scrollToModule = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative pt-12 pb-8 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-6"
        >
          <Camera className="w-4 h-4 text-[#d4a017]" />
          <span className="text-xs text-white/60">Asistente IA de Fotografía Profesional</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl lg:text-6xl font-bold gradient-text mb-4 leading-tight tracking-tight"
        >
          Director fotográfico<br />impulsado por IA
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-sm sm:text-base text-white/50 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Convierte cualquier idea o imagen de referencia en una sesión fotográfica profesional.
          Composición, luz, color, cámara, lente y estilo comercial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-10"
        >
          <Button
            onClick={() => scrollToModule('prompt-generator')}
            className="bg-gradient-to-r from-[#d4a017] to-[#f0c040] text-[#1a1a22] font-semibold px-6 py-3 rounded-xl hover:opacity-90 glow-amber"
          >
            <Camera className="w-4 h-4 mr-2" />
            Crear fotografía profesional
          </Button>
          <Button
            onClick={() => scrollToModule('image-analyzer')}
            variant="outline"
            className="glass border-white/10 text-white/70 hover:text-white hover:bg-white/5 px-6 py-3 rounded-xl"
          >
            <Image className="w-4 h-4 mr-2" />
            Analizar imagen de referencia
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-4 gap-3 max-w-2xl mx-auto"
        >
          {[
            { value: '40', label: 'Estilos', icon: Camera },
            { value: '5', label: 'Cámaras', icon: Scan },
            { value: '10', label: 'Luces', icon: Image },
            { value: '6', label: 'Plataformas', icon: Download },
          ].map((stat) => (
            <div key={stat.label} className="glass rounded-xl p-3 text-center">
              <stat.icon className="w-4 h-4 text-[#d4a017] mx-auto mb-1" />
              <p className="text-xl font-bold text-[#f0c040]">{stat.value}</p>
              <p className="text-[10px] text-white/40 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

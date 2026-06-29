'use client';

import { motion } from 'framer-motion';
import { Camera, Image, Scan, Aperture } from 'lucide-react';
import { Button } from '@/components/ui/button';

export function StudioHero() {
  const scrollToModule = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="py-10 px-4">
      <div className="max-w-3xl mx-auto text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-bold mb-4 leading-tight tracking-tight"
        >
          <span className="text-white">Director fotográfico</span>
          <br />
          <span className="gradient-text">impulsado por IA</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-sm text-white/40 max-w-xl mx-auto mb-8 leading-relaxed"
        >
          Convierte cualquier idea o imagen de referencia en una sesión fotográfica profesional.
          Composición, luz, color, cámara, lente y estilo comercial.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col sm:flex-row gap-3 justify-center mb-10"
        >
          <Button
            onClick={() => scrollToModule('prompt-generator')}
            className="bg-[#f5a623] text-[#0a0a0a] font-semibold px-6 py-3 rounded-lg hover:bg-[#ffb84d] glow-gold"
          >
            <Camera className="w-4 h-4 mr-2" />
            Crear fotografía profesional
          </Button>
          <Button
            onClick={() => scrollToModule('image-analyzer')}
            variant="outline"
            className="border-[#2a2a2a] text-white/60 hover:text-white hover:bg-white/5 px-6 py-3 rounded-lg"
          >
            <Image className="w-4 h-4 mr-2" />
            Analizar imagen de referencia
          </Button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="grid grid-cols-4 gap-4 max-w-xl mx-auto"
        >
          {[
            { value: '40', label: 'estilos', icon: Camera },
            { value: '5', label: 'cámaras', icon: Aperture },
            { value: '10', label: 'luces', icon: Scan },
            { value: '6', label: 'plataformas', icon: Image },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-4 h-4 text-white/15 mx-auto mb-1" />
              <p className="text-2xl font-bold text-[#f5a623]">{stat.value}</p>
              <p className="text-[10px] text-white/30 uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

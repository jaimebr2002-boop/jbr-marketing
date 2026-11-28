import React from 'react';
import { CAL_LINK } from '../../config/brand';

export function CalEmbed() {
  return (
    <div className="glass-strong w-full rounded-panel p-8 text-center">
      <p className="font-sans text-lg font-bold text-ink">Elige el día y la hora de tu diagnóstico</p>
      <p className="mt-3 font-sans text-sm text-ink-secondary">El calendario de reservas se abre en Cal.com, un servicio externo con su propia política de privacidad.</p>
      <a href={CAL_LINK} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex rounded-full bg-brand-accent text-accent-ink px-8 py-4 font-sans font-bold text-sm">Consultar disponibilidad y reservar</a>
    </div>
  );
}

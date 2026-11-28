import React from 'react';

import { LegalPageLayout } from './LegalPageLayout';

export function PoliticaCookiesPage() {
  return (
    <LegalPageLayout title="Política de Cookies" path="/politica-cookies">
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">1. Almacenamiento en el dispositivo</h2>
        <p>Esta web utiliza almacenamiento local para recordar la preferencia de apariencia que eliges. La clave <code>theme-preference</code> guarda únicamente el modo claro u oscuro en el navegador hasta que se elimina o cambia. No se utiliza para publicidad ni para identificarte.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">2. Servicios externos</h2>
        <p>La web ofrece enlaces a Cal.com, WhatsApp y redes sociales. Al abrirlos, los proveedores pueden utilizar sus propios mecanismos de almacenamiento conforme a sus políticas. El calendario se abre en una página externa, sin cargar un widget de reservas automáticamente en esta web. Las fuentes tipográficas se solicitan a Google Fonts.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">3. Gestión</h2>
        <p>Puedes eliminar el almacenamiento local y las cookies desde los ajustes de tu navegador. No se activarán mecanismos no esenciales de almacenamiento o seguimiento sin obtener previamente el consentimiento cuando resulte exigible.</p>
      </section>
    </LegalPageLayout>
  );
}

import React from 'react';
import { CONTACT } from '../../config/brand';
import { LEGAL } from '../../config/legal';
import { LegalPageLayout } from './LegalPageLayout';

export function PoliticaPrivacidadPage() {
  return (
    <LegalPageLayout title="Política de Privacidad" path="/politica-privacidad">
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">1. Responsable y contacto</h2>
        <p>{LEGAL.name}, profesional autónomo. Domicilio: {LEGAL.address || 'Pendiente de publicar'}. Contacto para privacidad: <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">2. Datos y procedencia</h2>
        <p>Al solicitar información, se pueden tratar nombre, correo, teléfono, empresa, web, servicio de interés y contenido de la consulta. El formulario prepara un correo en tu aplicación de correo; no envía los campos a un servidor propio al pulsar el botón. Las reservas externas pueden incluir datos de contacto y disponibilidad. Para oportunidades B2B se pueden consultar datos de contacto profesional, cargo, empresa y solicitudes de proveedores publicados por la empresa o en plataformas profesionales. No envíes datos sensibles o de terceros innecesarios.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">3. Finalidades y bases jurídicas</h2>
        <p>Responder a solicitudes y preparar propuestas: medidas precontractuales solicitadas por la persona interesada (art. 6.1.b RGPD) cuando proceda, o interés legítimo en atender consultas profesionales (art. 6.1.f). Gestionar clientes y servicios: ejecución contractual y obligaciones legales (arts. 6.1.b y c). Investigación de oportunidades B2B con datos profesionales mínimos: interés legítimo sujeto a ponderación y derecho de oposición. Comunicaciones comerciales electrónicas: únicamente si existe una habilitación conforme a la LSSI, como autorización previa o la excepción legal de relación contractual previa para servicios propios similares. La mera publicación de un correo no autoriza el envío.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">4. Destinatarios y servicios externos</h2>
        <p>La web se aloja en Vercel; las comunicaciones se gestionan por Gmail (Google). Los enlaces de reserva dirigen a Cal.com y los de mensajería a WhatsApp (Meta). Las fuentes tipográficas se solicitan a Google Fonts, lo que implica conexiones con sus servidores. Los servicios externos pueden tratar datos para prestar sus funciones. Cuando actúen como encargados, deberán existir las garantías contractuales correspondientes. Para las posibles transferencias internacionales se aplicarán las garantías exigidas por el capítulo V del RGPD; puedes solicitar información y copia de las garantías aplicables escribiendo al correo de privacidad.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">5. Conservación</h2>
        <p>Se conservarán los datos durante el tiempo necesario para gestionar la consulta, oportunidad o relación contractual y, cuando proceda, durante los plazos exigidos por obligaciones legales o posibles reclamaciones. Los datos de oportunidades sin interés se eliminarán cuando dejen de ser necesarios. Se podrá conservar la información mínima de exclusión para respetar una solicitud de no contacto.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">6. Derechos y baja comercial</h2>
        <p>Puedes solicitar acceso, rectificación, supresión, oposición, limitación y portabilidad cuando procedan, y retirar tu consentimiento sin efectos retroactivos, mediante <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Para no recibir comunicaciones comerciales, responde BAJA al mensaje o escribe a esa dirección; se respetará la oposición sin coste. Puedes presentar una reclamación ante la Agencia Española de Protección de Datos (<a className="underline" href="https://www.aepd.es/" target="_blank" rel="noopener noreferrer">aepd.es</a>).</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">7. Información y decisiones</h2>
        <p>Cuando se obtengan datos profesionales de fuentes distintas de la persona interesada, se facilitará la información del artículo 14 RGPD en los plazos aplicables, identificando también su procedencia. No se adoptarán decisiones exclusivamente automatizadas que produzcan efectos jurídicos o similares significativos sobre las personas interesadas. La entrega de datos necesarios para responder a una consulta es voluntaria, pero sin ellos puede no ser posible atenderla.</p>
      </section>
    </LegalPageLayout>
  );
}

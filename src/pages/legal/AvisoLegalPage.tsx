import React from 'react';
import { CONTACT } from '../../config/brand';
import { LEGAL } from '../../config/legal';
import { LegalPageLayout } from './LegalPageLayout';

export function AvisoLegalPage() {
  return (
    <LegalPageLayout title="Aviso Legal" path="/aviso-legal">
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">1. Titular del sitio web</h2>
        <p>Titular: {LEGAL.name}, profesional autónomo.</p>
        <p>NIF: {LEGAL.nif || 'Pendiente de publicar'}.</p>
        <p>Domicilio profesional: {LEGAL.address || 'Pendiente de publicar'}.</p>
        <p>Correo electrónico: <a className="underline" href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. Teléfono: {CONTACT.phoneDisplay}.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">2. Finalidad</h2>
        <p>Este sitio presenta servicios profesionales de consultoría tecnológica, desarrollo web y de software, automatización, inteligencia artificial y servicios digitales. La información es orientativa; el alcance, precio, impuestos y condiciones de cada servicio se acordarán en la propuesta o contrato correspondiente.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">3. Condiciones de uso</h2>
        <p>La navegación debe realizarse de forma lícita, respetando los derechos de terceros y sin interferir con el funcionamiento del sitio. No está permitido introducir código malicioso ni utilizar los formularios para actividades fraudulentas.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">4. Propiedad intelectual</h2>
        <p>Los contenidos propios se encuentran protegidos por la normativa de propiedad intelectual. Las marcas, logotipos y recursos de terceros pertenecen a sus titulares. No se concede autorización de reproducción o explotación comercial fuera de los usos permitidos por ley o expresamente autorizados.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">5. Enlaces y responsabilidad</h2>
        <p>Los enlaces externos remiten a servicios ajenos con sus propias condiciones y políticas. Se procura mantener la información actualizada, sin perjuicio de las responsabilidades que resulten legalmente exigibles.</p>
      </section>
      <section>
        <h2 className="font-sans font-bold text-ink text-lg mb-2">6. Normativa aplicable</h2>
        <p>Se aplica la legislación española y de la Unión Europea que corresponda. Cualquier controversia se resolverá ante los órganos competentes conforme a las normas imperativas aplicables, sin limitar los derechos de las personas consumidoras.</p>
      </section>
    </LegalPageLayout>
  );
}

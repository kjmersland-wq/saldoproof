import type { LegalDictionary } from "@/lib/legal";

export const legalEs: LegalDictionary = {
  footer: {
    developedBy: "SaldoProof está desarrollado y gestionado por {name}, desarrollador de software independiente en Polonia.",
    payments: "Los pagos, las facturas y el IVA los gestiona Polar Software, Inc. como revendedor oficial (merchant of record).",
    links: { imprint: "Aviso legal", privacy: "Política de privacidad", terms: "Condiciones de uso", cookies: "Cookies" },
  },
  updated: "Última actualización: {date}",
  addressLabel: "Dirección",
  docs: {
    imprint: {
      title: "Aviso legal",
      description: "Quién gestiona SaldoProof y cómo contactarnos.",
      sections: [
        {
          h: "Titular del servicio",
          p: [
            "SaldoProof (saldoproof.com) está desarrollado y gestionado por {name}, persona física que trabaja como desarrollador de software independiente en Polonia.",
            "Correo electrónico: {email}",
          ],
        },
        {
          h: "Venta y facturación",
          p: [
            "Los planes de pago los vende Polar Software, Inc. (3500 South DuPont Highway, Dover, DE 19901, EE. UU.), que actúa como revendedor oficial (merchant of record). Polar procesa el pago, emite las facturas y gestiona el IVA. A tu compra se le aplican las condiciones de compra de Polar.",
          ],
        },
        {
          h: "Exención de responsabilidad",
          p: [
            "SaldoProof comprueba si las cifras de un extracto bancario son aritméticamente coherentes. No es un servicio de auditoría, contabilidad ni asesoramiento jurídico, y el resultado no sustituye tu propia revisión profesional.",
          ],
        },
      ],
    },
    privacy: {
      title: "Política de privacidad",
      description: "Cómo trata SaldoProof tus datos; en resumen: tus extractos nunca se guardan.",
      sections: [
        { h: "Responsable del tratamiento", p: ["El responsable del tratamiento conforme al RGPD es {name}, Polonia. Consultas y solicitudes: {email}."] },
        {
          h: "Extractos bancarios que subes",
          p: [
            "Los PDF subidos se procesan únicamente en la memoria del servidor para generar el resultado de la verificación, que se devuelve directamente a tu navegador. El archivo y los datos extraídos se descartan en cuanto se envía la respuesta. Nunca se escriben en disco, no se guardan en ninguna base de datos, no se registran y no se usan para entrenar modelos.",
            "Base jurídica: la prestación del servicio que solicitas (art. 6.1.b RGPD).",
          ],
        },
        {
          h: "Claves de licencia",
          p: [
            "Si activas una licencia, la clave se guarda en el almacenamiento local de tu navegador para que sigas teniendo acceso. Para comprobarla, la clave se envía al servicio de licencias de Polar. Puedes eliminarla cuando quieras desde la ventana de exportación.",
          ],
        },
        {
          h: "Pagos",
          p: [
            "El pago se realiza en las páginas de Polar. Polar Software, Inc. trata tus datos de pago y facturación como responsable independiente, conforme a su propia política de privacidad. Solo recibimos lo necesario para gestionar tu suscripción.",
          ],
        },
        {
          h: "Formulario de contacto",
          p: [
            "Los mensajes enviados con el formulario de contacto llegan a nuestro buzón a través del servicio de formularios Web3Forms (web3forms.com). Usamos tu nombre, tu correo electrónico y tu mensaje solo para responderte, sobre la base de nuestro interés legítimo en atender consultas, y los eliminamos cuando el asunto queda cerrado.",
          ],
        },
        {
          h: "Alojamiento y registros del servidor",
          p: [
            "El sitio web está alojado en Vercel Inc. Durante tu visita se tratan brevemente datos técnicos como la dirección IP, la hora y la URL solicitada para mostrar el sitio y protegerlo frente a abusos (interés legítimo, art. 6.1.f RGPD). El contenido de las solicitudes, incluidos los archivos subidos, no se registra. Las transferencias a EE. UU. se basan en las cláusulas contractuales tipo de la UE.",
            "Las fuentes se sirven desde nuestro propio dominio. No utilizamos herramientas publicitarias.",
          ],
        },
        {
          h: "Estadísticas (MMPboard)",
          p: [
            "Usamos MMPboard (mmpboard.com) para contar páginas vistas, clics en los botones principales y algunos eventos, como una verificación completada o una licencia activada. Estos eventos nunca contienen el contenido de los extractos, importes, números de cuenta ni claves de licencia. Las estadísticas nos ayudan a mejorar el servicio (interés legítimo, art. 6.1.f RGPD).",
          ],
        },
        {
          h: "Tus derechos",
          p: [
            "Tienes derecho de acceso, rectificación, supresión, limitación, portabilidad y oposición. Escríbenos a {email}. También puedes presentar una reclamación ante una autoridad de control: en Polonia, el Presidente de la Oficina de Protección de Datos Personales (UODO); en España, la AEPD.",
          ],
        },
      ],
    },
    terms: {
      title: "Condiciones de uso",
      description: "Las normas para usar SaldoProof.",
      sections: [
        {
          h: "El servicio",
          p: [
            "SaldoProof convierte extractos bancarios digitales en PDF a CSV y XLSX y comprueba que los saldos sean aritméticamente coherentes. El plan gratuito incluye la prueba de saldos completa y la exportación de las 10 primeras filas. Los planes de pago desbloquean la exportación completa.",
          ],
        },
        {
          h: "Tu responsabilidad",
          p: [
            "Sube solo extractos que tengas derecho a tratar. Revisa siempre el resultado antes de usarlo en tu contabilidad. «Verificado» significa que las cifras extraídas cuadran; no confirma que el extracto en sí sea auténtico o esté completo.",
          ],
        },
        {
          h: "Suscripciones",
          p: [
            "Pro (29 € al mes) y Despacho (99 € al mes), sin IVA, los vende y factura Polar Software, Inc. como revendedor oficial. Las suscripciones se renuevan mensualmente y pueden cancelarse en cualquier momento con efecto al final del periodo en curso. Tus derechos legales como consumidor no se ven afectados.",
          ],
        },
        { h: "Claves de licencia", p: ["Las claves de licencia son personales del comprador, o de los usuarios de un plan Despacho, y no pueden compartirse públicamente ni revenderse."] },
        {
          h: "Disponibilidad y responsabilidad",
          p: [
            "Nos esforzamos para que SaldoProof sea preciso y esté disponible, pero el servicio se ofrece «tal cual». En la medida en que la ley lo permita, la responsabilidad se limita al dolo y la negligencia grave. La responsabilidad imperativa, también frente a consumidores, no se ve afectada.",
          ],
        },
        { h: "Ley aplicable", p: ["Estas condiciones se rigen por la legislación polaca. Las normas imperativas de protección del consumidor de tu país de residencia siguen siendo aplicables."] },
      ],
    },
    cookies: {
      title: "Cookies",
      description: "SaldoProof no usa cookies publicitarias.",
      sections: [
        {
          h: "Qué usamos",
          p: [
            "SaldoProof no instala cookies publicitarias. Para las estadísticas de visitas usamos MMPboard, que carga un pequeño script desde mmpboard.com y registra páginas vistas y clics. Encontrarás los detalles en la política de privacidad.",
            "Si activas una licencia, la clave se guarda en el almacenamiento local de tu navegador. Es estrictamente necesaria para la función que has solicitado y solo sale de tu dispositivo para ser comprobada.",
          ],
        },
        { h: "Terceros", p: ["Al ir al pago, se te redirige a Polar, que puede instalar las cookies necesarias para un pago seguro conforme a su propia política."] },
      ],
    },
  },
};

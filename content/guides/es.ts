import type { LocaleGuides } from "./types";

export const es: LocaleGuides = {
  ui: {
    hub: {
      slug: "guias",
      name: "Guías",
      title: "Guías: extracto bancario a Excel, CSV y contabilidad | SaldoProof",
      description:
        "Guías para asesorías, contables y equipos financieros: convertir extractos bancarios en PDF a Excel y CSV, importarlos en contabilidad y comprobar saldos.",
      h1: "Guías: extractos bancarios, Excel y datos verificados",
      lead: "Guías prácticas para asesorías, contables y departamentos financieros que necesitan los movimientos de un extracto bancario en una hoja de cálculo o un programa de contabilidad, sin teclearlos a mano y sin conjeturas.",
    },
    labels: {
      home: "SaldoProof",
      guides: "Guías",
      cta: "Convertir un extracto gratis",
      ctaSecondary: "Cómo funciona la verificación",
      ctaNote: "Sin crear cuenta. El PDF se procesa en memoria y nunca se guarda.",
      faqTitle: "Preguntas frecuentes",
      related: "Más guías",
      checkLink: "Comprobar si un extracto cuadra",
      accountantsLink: "Cómo usan SaldoProof las asesorías",
      proofTitle: "La comprobación de SaldoProof",
      proofBody:
        "Cada saldo debe derivarse de la fila anterior y el extracto completo debe cuadrar: saldo inicial + abonos − cargos = saldo final, al céntimo. Si una sola cifra se lee mal, la fila queda marcada.",
      bottomTitle: "Pruébalo con tu propio extracto",
      bottomBody:
        "Arrastra un PDF y obtén la prueba de saldos en segundos. La verificación es gratuita y las 10 primeras filas se exportan gratis a CSV o Excel.",
    },
    homeFaq: {
      title: "Preguntas frecuentes",
      items: [
        {
          q: "¿Cómo convierto un extracto bancario en PDF a Excel?",
          a: "Descarga el extracto en PDF desde tu banca online y arrástralo a SaldoProof. El motor reconstruye los movimientos fila a fila, demuestra cada saldo y te permite descargar un archivo XLSX con números y fechas reales, además de una hoja de verificación.",
          link: { to: "excel", label: "Ver qué contiene el archivo Excel" },
        },
        {
          q: "¿Puedo verificar varios meses a la vez?",
          a: "Sí. Selecciona o suelta todos los PDF a la vez, hasta 24. SaldoProof demuestra cada extracto por separado y después la continuidad entre ellos: cada saldo final debe ser igual al siguiente saldo inicial al céntimo, sin días que falten y en la misma cuenta. Un extracto que falta o se ha modificado aparece justo donde se rompe la cadena. La prueba de continuidad es gratuita.",
        },
        {
          q: "¿SaldoProof es gratis?",
          a: "La verificación es gratuita y no requiere cuenta: obtienes la prueba de saldos completa en todas las filas y puedes exportar las 10 primeras a CSV o XLSX. Pro (29 € al mes) desbloquea filas ilimitadas y la exportación completa; Despacho (99 € al mes) añade 5 puestos para asesorías.",
        },
        {
          q: "¿Se guardan mis extractos?",
          a: "No. Los PDF se procesan en memoria y se descartan en cuanto se envía la respuesta. No se escribe nada en disco, no se registra ni se usa para entrenar modelos.",
          link: { to: "privacy", label: "Leer la política de privacidad" },
        },
        {
          q: "¿SaldoProof usa IA u OCR?",
          a: "No. La extracción es determinista: cada importe se lee de la capa de texto del PDF según su posición exacta en la página. El mismo PDF da siempre el mismo resultado, y la prueba de saldos indica si es correcto.",
        },
        {
          q: "¿Qué bancos son compatibles?",
          a: "SaldoProof lee extractos digitales con columnas de fecha, concepto e importe o cargo/abono, como los de Santander, BBVA, CaixaBank o Sabadell. Reconoce formatos como 1.250,50 y DD/MM/AAAA. Si no encontramos las columnas, te lo decimos en lugar de adivinar.",
          link: { to: "contact", label: "Preguntar por el formato de tu banco" },
        },
        {
          q: "¿Puede leer extractos escaneados?",
          a: "Todavía no. SaldoProof lee PDF descargados de la banca online, que tienen capa de texto. Un escaneo o una foto solo contiene píxeles y preferimos rechazar el archivo antes que adivinar.",
        },
      ],
    },
  },
  guides: [
    {
      key: "excel",
      slug: "extracto-bancario-pdf-a-excel",
      name: "Extracto bancario de PDF a Excel",
      title: "Convertir extracto bancario PDF a Excel, verificado | SaldoProof",
      description:
        "Convierte extractos bancarios en PDF a Excel con números y fechas reales, y una prueba de que cada fila es correcta. Gratis, sin guardar nada.",
      eyebrow: "PDF a Excel",
      h1: "Convierte un extracto bancario de PDF a Excel y comprueba que cuadra",
      lead: "La mayoría de conversores de PDF a Excel copian lo que ven y te dejan a ti buscar los errores. SaldoProof reconstruye los movimientos de tu extracto y los demuestra: cada saldo se comprueba frente a la fila anterior y el extracto completo debe cuadrar al céntimo.",
      sections: [
        {
          h: "Por qué fallan el copiar y pegar y los conversores genéricos",
          p: [
            "Los extractos bancarios están pensados para imprimirse, no para analizarse. Las columnas se desplazan de una página a otra, los conceptos ocupan dos líneas y los importes aparecen como 1.250,50 o -1.250,50. Los conversores genéricos leen la página en orden de lectura, así que un cargo puede acabar en la columna de abonos o un concepto partido convertirse en un movimiento aparte.",
            "El resultado parece una hoja de cálculo, pero nadie puede asegurar que esté completo. Para una conciliación, una auditoría o una solicitud de préstamo, no basta.",
          ],
        },
        {
          h: "Qué incluye el archivo Excel",
          p: ["La exportación XLSX está pensada para el trabajo contable, no solo para leer:"],
          list: [
            "Números y fechas reales: SUMA, filtros y tablas dinámicas funcionan al instante",
            "Columnas separadas para cargos, abonos y saldo",
            "Los conceptos que el banco divide en varias líneas se unen correctamente",
            "Una hoja de verificación con saldo inicial, totales, saldo final y el resultado de la comprobación",
          ],
        },
        {
          h: "Cómo funciona la prueba",
          p: [
            "SaldoProof lee cada palabra de la página con sus coordenadas y ancla las columnas a la fila de encabezado: los importes por su borde derecho y el texto por el izquierdo. Después comprueba las cuentas. Si el extracto imprime un saldo por movimiento, cada fila debe ser igual al saldo anterior más o menos su importe. Por último, saldo inicial + abonos − cargos debe ser igual al saldo final.",
            "Si algo no cuadra, verás exactamente qué fila rompe la cadena y por qué, por ejemplo un signo en la columna equivocada o dos cifras intercambiadas.",
          ],
        },
      ],
      steps: {
        h: "De PDF a Excel en cuatro pasos",
        items: [
          "Descarga el extracto en PDF desde tu banca online (sin escanearlo ni fotografiarlo).",
          "Arrastra el PDF a SaldoProof en la página de inicio.",
          "Lee el informe de verificación: verde significa que cada saldo está demostrado.",
          "Descarga el archivo Excel (XLSX) o CSV.",
        ],
      },
      faq: [
        {
          q: "¿Puedo convertir un extracto de varias páginas?",
          a: "Sí. Se admiten extractos de hasta 60 páginas y 4,4 MB, y se reconocen los saldos que pasan de una página a otra. La prueba cubre todas las filas; la versión gratuita exporta las 10 primeras y Pro todas.",
        },
        {
          q: "¿Excel reconocerá los importes como números?",
          a: "Sí. El archivo XLSX guarda los importes como números y las fechas como fechas, sea cual sea la configuración regional de Excel.",
        },
        {
          q: "¿Y si no se reconoce el formato de mi banco?",
          a: "Verás un mensaje claro en lugar de una hoja a medio acertar. Dinos de qué banco se trata en la página de contacto y estudiaremos darle soporte.",
        },
      ],
    },
    {
      key: "csv",
      updated: "2026-12-22",
      slug: "extracto-bancario-pdf-a-csv",
      name: "Extracto bancario de PDF a CSV",
      title: "Extracto bancario PDF a CSV, listo para importar | SaldoProof",
      description:
        "Convierte extractos bancarios en PDF a un CSV limpio para tu programa de contabilidad u hoja de cálculo. Cada saldo verificado al céntimo, sin guardar nada.",
      eyebrow: "PDF a CSV",
      h1: "Extracto bancario de PDF a CSV, listo para importar",
      lead: "El CSV es el formato que esperan los programas de contabilidad, los scripts y las herramientas de informes. SaldoProof extrae los movimientos del extracto a un archivo CSV limpio y coherente, y demuestra que los datos coinciden con los saldos del banco antes de que importes una sola fila.",
      sections: [
        {
          h: "Un CSV que no hay que limpiar",
          p: [
            "Cada fila es un movimiento: fecha de operación, fecha valor si el banco la indica, concepto, referencia, cargo, abono y saldo. Los conceptos partidos se unen, se eliminan encabezados de página y arrastres de saldo, y los importes se normalizan desde formatos como 1.250,50 o -1.250,50.",
          ],
          list: [
            "Punto y coma como separador y coma decimal, como espera Excel en español",
            "Las mismas columnas sea cual sea el banco",
            "Codificación UTF-8, para que la ñ y las tildes sobrevivan a la importación",
          ],
        },
        {
          h: "Por qué comprobar los datos antes de importarlos",
          p: [
            "Una vez que los movimientos están en la contabilidad, una fila que falta o un signo invertido cuesta mucho encontrar. SaldoProof no valida un CSV que no cuadra con el saldo inicial y final, y señala exactamente la fila que rompe la cadena.",
          ],
        },
        {
          h: "¿CSV o Excel?",
          p: [
            "Elige CSV para importar en un programa de contabilidad, una base de datos o un script. Elige XLSX si alguien va a trabajar con las cifras o quieres adjuntar la hoja de verificación como justificante.",
          ],
        },
      ],
      steps: {
        h: "De PDF a CSV",
        items: [
          "Descarga el extracto original en PDF desde tu banca online.",
          "Arrástralo a SaldoProof y espera la prueba (normalmente unos segundos).",
          "Comprueba que el informe indica Verificado al céntimo.",
          "Descarga el CSV e impórtalo donde lo necesites.",
        ],
      },
      faq: [
        {
          q: "¿Qué separador usa el CSV?",
          a: "Punto y coma con coma decimal, como espera Excel en español. Algunos programas de contabilidad exigen otra estructura, así que comprueba qué acepta el tuyo antes de importar.",
        },
        {
          q: "¿Se admiten cuentas en divisa?",
          a: "Sí. Se reconocen EUR, USD, GBP, CHF, PLN, las coronas nórdicas y otras divisas; la divisa se lee del extracto o del IBAN.",
        },
        {
          q: "¿Hay una API?",
          a: "El motor de verificación funciona tras un sencillo endpoint HTTP. Si quieres procesar muchos extractos de forma automática, escríbenos desde la página de contacto.",
        },
      ],
    },
    {
      key: "accountants",
      slug: "asesorias-y-contables",
      name: "Para asesorías y contables",
      title: "Extractos bancarios a Excel para asesorías y gestorías | SaldoProof",
      description:
        "Deja de teclear los extractos de tus clientes. SaldoProof convierte PDF a Excel y CSV y demuestra cada saldo para que la conciliación quede documentada.",
      eyebrow: "Para asesorías",
      h1: "Extractos bancarios a Excel, pensados para asesorías y contables",
      lead: "Los clientes envían PDF. Tu programa necesita movimientos. SaldoProof cubre ese hueco con una extracción auditable: cada importe leído de forma determinista, cada saldo demostrado y una hoja de verificación para adjuntar a los papeles de trabajo.",
      sections: [
        {
          h: "Situaciones habituales",
          list: [
            "Cierre del ejercicio cuando el cliente solo tiene extractos en PDF de una cuenta sin conexión bancaria",
            "Contabilidad atrasada de un cliente nuevo",
            "Cuentas en bancos extranjeros que tu programa no puede descargar",
            "Auditoría y due diligence, cuando hay que demostrar que los datos están completos",
          ],
          p: [],
        },
        {
          h: "Documentado, no solo convertido",
          p: [
            "Cada exportación a Excel incluye una hoja de verificación: saldo inicial, total de abonos, total de cargos, saldo final calculado e impreso, y la diferencia (cero cuando todo está verificado). Adjúntala al expediente y la conciliación se documenta sola.",
            "Si un extracto no cuadra, SaldoProof lo indica y señala la fila. A menudo es la primera pista de una página que falta o de un PDF modificado.",
          ],
        },
        {
          h: "Una privacidad que tus clientes aceptan",
          p: [
            "Los extractos se procesan en memoria y se descartan de inmediato. No se guarda nada, no se registra ni se usa para entrenar modelos, y no hace falta cuenta. Es fácil de explicar al cliente y en el registro de actividades de tratamiento del RGPD.",
          ],
        },
      ],
      steps: {
        h: "Planes para asesorías",
        items: [
          "Gratis: verificación completa de cualquier extracto y exportación de 10 filas, sin cuenta.",
          "Pro, 29 € al mes: filas ilimitadas, exportación completa a CSV y XLSX e informe de diferencias por fila.",
          "Despacho, 99 € al mes: todo lo de Pro con 5 puestos, soporte prioritario para nuevos formatos bancarios y factura con IVA intracomunitario.",
        ],
      },
      faq: [
        {
          q: "¿Puede usar toda la asesoría una sola suscripción?",
          a: "El plan Despacho incluye 5 puestos. La clave de licencia se activa en cada navegador que vaya a usarla.",
        },
        {
          q: "¿Sustituye a la Norma 43?",
          a: "No. Si el banco te da el fichero Norma 43 (cuaderno 43), úsalo. SaldoProof es para cuando solo tienes el PDF, y para demostrar que el PDF y la hoja de cálculo dicen lo mismo.",
        },
        {
          q: "¿Firmáis un contrato de encargado del tratamiento?",
          a: "Como no se guarda ningún dato de los extractos, el tratamiento es mínimo. Escríbenos si tu asesoría necesita un contrato de encargo.",
        },
      ],
    },
    {
      key: "check",
      slug: "comprobar-extracto-bancario",
      name: "Comprobar un extracto bancario",
      title: "Comprobar si un extracto bancario es correcto o está alterado | SaldoProof",
      description:
        "Comprueba si un extracto bancario en PDF cuadra: SaldoProof demuestra cada saldo y marca la fila en la que un importe se ha leído mal o se ha modificado.",
      eyebrow: "Comprobación",
      h1: "Comprueba si un extracto bancario cuadra",
      lead: "Un extracto bancario es un sistema cerrado: el saldo inicial más todos los movimientos debe dar el saldo final. SaldoProof comprueba exactamente eso, fila a fila, y te muestra dónde deja de cuadrar.",
      sections: [
        {
          h: "Qué detecta la comprobación",
          list: [
            "Un importe modificado sin ajustar los saldos",
            "Cifras intercambiadas, por ejemplo 1.520 en lugar de 1.250 (la diferencia es divisible entre 9)",
            "Un signo en la columna equivocada: un cargo que aparece como abono",
            "Filas que faltan o una página que falta entre dos saldos",
            "Un IBAN con dígito de control no válido",
          ],
          p: [],
        },
        {
          h: "Qué no puede demostrar",
          p: [
            "SaldoProof comprueba que el extracto es aritméticamente coherente. Quien recalcule a la perfección cada saldo puede crear una falsificación coherente. Para decisiones que dependen de la autenticidad, como un alquiler o un préstamo, pide también el extracto directamente al banco.",
            "Usada así, la comprobación es un primer filtro rápido: la mayoría de los PDF modificados se alteran en un solo punto, y un punto basta para romper la cadena.",
          ],
        },
        {
          h: "Pruébalo con un ejemplo manipulado",
          p: [
            "En la página de inicio puedes cargar un extracto ficticio en el que se ha cambiado una cifra. SaldoProof marca exactamente esa fila, muestra el saldo esperado y la diferencia, y explica la causa probable.",
          ],
        },
      ],
      faq: [
        {
          q: "¿Quién lo usa?",
          a: "Asesorías y auditores, arrendadores y prestamistas que reciben extractos en PDF, y equipos financieros que revisan extractos antes de importarlos.",
        },
        {
          q: "¿La comprobación es gratuita?",
          a: "Sí. La prueba de saldos completa es gratuita para cualquier extracto, sin cuenta.",
        },
        {
          q: "¿Se guarda el extracto después de la comprobación?",
          a: "No. Se procesa en memoria y se descarta en cuanto se envía el resultado.",
        },
      ],
    },
    {
      key: "software",
      updated: "2026-12-22",
      slug: "importar-extracto-programa-contabilidad",
      name: "Importar en Contasol, Holded o a3",
      title: "Importar un extracto bancario PDF en tu contabilidad | SaldoProof",
      description:
        "¿Solo tienes el extracto en PDF? Conviértelo en un Excel o CSV verificado y mira qué columnas necesitan Contasol y Holded, y cuándo usar Norma 43.",
      eyebrow: "Importación contable",
      h1: "Importa un extracto bancario en PDF en tu programa de contabilidad",
      lead: "Cuando no tienes el fichero Norma 43 ni conexión bancaria, o necesitas movimientos anteriores, a veces solo queda el PDF. SaldoProof lo convierte en archivos Excel y CSV verificados. Aquí ves qué aceptan los programas y qué debes adaptar antes de importar.",
      sections: [
        {
          h: "Cómo es el archivo de SaldoProof",
          p: [
            "SaldoProof no se conecta a tu programa de contabilidad. Obtienes un CSV o Excel con las columnas Date, Value date, Description, Reference, Debit, Credit, Balance y Row verified. El CSV usa punto y coma, coma decimal y fechas DD.MM.AAAA.",
            "Si la importación pide un solo importe con signo, abre el archivo Excel, añade una columna con la fórmula =F2-E2 y cópiala hacia abajo. Los abonos quedan en positivo y los cargos en negativo.",
          ],
        },
        {
          h: "Qué aceptan los programas",
          p: [
            "Comprobado en diciembre de 2026. Los formatos cambian, así que compáralos con la ayuda de tu programa.",
          ],
          list: [
            "Contasol: Norma 43, Excel u ODS. El Excel lleva cinco columnas: fecha de operación, fecha de valor, concepto, documento e importe. Las cuatro primeras coinciden con el archivo de SaldoProof; el importe se calcula con la fórmula anterior.",
            "Holded: admite archivos CSV y Excel con fecha, concepto e importe. Compara tu archivo con la plantilla de Holded antes de subirlo.",
            "a3: no hemos confirmado qué archivos de Excel o CSV admite cada versión. Si el banco te da el fichero Norma 43, úsalo.",
          ],
        },
        {
          h: "Consejos para una importación limpia",
          p: [],
          list: [
            "Elimina las columnas que la importación no pide, como Balance y Row verified",
            "Empieza con un periodo corto y revisa fechas y signos",
            "Compara el saldo final con la hoja de verificación",
            "Guarda el XLSX original con la hoja de verificación como justificante",
          ],
        },
      ],
      steps: {
        h: "Del PDF a la contabilidad",
        items: [
          "Convierte el extracto en SaldoProof y comprueba que está verificado.",
          "Descarga el archivo Excel y ordena las columnas que pide tu programa.",
          "Abre la importación de extractos o movimientos bancarios y elige el archivo.",
          "Tras importar, comprueba el saldo final.",
        ],
      },
      faq: [
        {
          q: "¿SaldoProof se conecta directamente con Holded o a3?",
          a: "No. Descargas un CSV o XLSX y usas la importación de tu programa. Así no das acceso a tu contabilidad a terceros.",
        },
        {
          q: "¿Genera ficheros Norma 43?",
          a: "No, SaldoProof exporta CSV y XLSX. Si tu programa solo admite Norma 43, escríbenos y cuéntanos qué formato necesitas.",
        },
      ],
    },
    {
      key: "bank-santander",
      slug: "extracto-santander-a-excel",
      name: "Santander: extracto a Excel",
      title: "Extracto del Santander en PDF a Excel y CSV, verificado | SaldoProof",
      description:
        "Convierte los extractos del Banco Santander (PDF) a Excel y CSV para tu contabilidad. Cada saldo verificado al céntimo y sin guardar nada.",
      eyebrow: "Santander",
      h1: "Extracto del Banco Santander: de PDF a Excel",
      lead: "¿Necesitas los movimientos de un extracto del Santander en Excel o en la contabilidad, por ejemplo para el cierre o para una cuenta sin conexión bancaria? SaldoProof lee el PDF descargado de la banca online, reconstruye los movimientos y demuestra que los saldos cuadran.",
      sections: [
        {
          h: "Cómo obtener el extracto en PDF",
          p: [
            "Entra en la banca online del Santander, particulares o empresas, elige la cuenta y busca los extractos o el buzón de documentos. Descarga el extracto del periodo que necesites en PDF. Usa el archivo original: un extracto escaneado o fotografiado no tiene capa de texto y no se puede leer.",
          ],
        },
        {
          h: "Qué hace SaldoProof con el extracto",
          p: [
            "El motor localiza las columnas de fecha, fecha valor, concepto, importe o cargo y abono, y saldo, estén donde estén en la página. Los importes en formato español como 12.450,00 y las fechas como 15/10/2026 se interpretan correctamente.",
            "Si el extracto imprime un saldo por movimiento, se demuestra cada fila. Si solo incluye saldo inicial y final, se demuestra el total: saldo inicial + abonos − cargos = saldo final.",
          ],
        },
        {
          h: "Usos",
          list: [
            "Cierre del ejercicio y conciliación bancaria",
            "Contabilización de un periodo atrasado",
            "Justificantes para el banco, el auditor o Hacienda",
            "Presupuestos y análisis en Excel",
          ],
          p: [],
        },
      ],
      faq: [
        {
          q: "¿SaldoProof está vinculado al Santander?",
          a: "No. SaldoProof es una herramienta independiente que lee el extracto que tú mismo has descargado. Santander es una marca de Banco Santander, S.A.",
        },
        {
          q: "¿Y si mi extracto no se lee?",
          a: "Los bancos cambian a veces el formato. Si ves un mensaje de que no se encontraron las columnas, escríbenos desde la página de contacto y daremos prioridad a ese formato.",
        },
        {
          q: "¿Funciona con cuentas de empresa?",
          a: "Sí. Funcionan tanto las cuentas personales como las de empresa, siempre que el PDF se haya descargado de la banca online.",
        },
      ],
    },
    {
      key: "bank-bbva",
      slug: "extracto-bbva-a-excel",
      name: "BBVA: extracto a Excel",
      title: "Extracto de BBVA en PDF a Excel y CSV | SaldoProof",
      description:
        "Convierte tus extractos de BBVA en PDF a Excel y CSV con prueba de saldos al céntimo. Para asesorías, empresas y particulares.",
      eyebrow: "BBVA",
      h1: "Extracto de BBVA: de PDF a Excel",
      lead: "Los extractos de BBVA se pueden descargar en PDF desde la banca online. SaldoProof los convierte a Excel y CSV y comprueba que cada movimiento y cada saldo cuadran, para que uses las cifras con tranquilidad en la contabilidad y la conciliación.",
      sections: [
        {
          h: "Descarga el PDF desde la banca online",
          p: [
            "Entra en BBVA, abre la cuenta y busca los extractos o la sección de documentos. Descarga el periodo que necesites en PDF y usa el archivo tal cual. Un extracto escaneado no tiene capa de texto y no se puede leer.",
          ],
        },
        {
          h: "Verificado, no solo copiado",
          p: [
            "SaldoProof ancla las columnas a la fila de encabezado, así que un cargo nunca se desliza a la columna de abonos. Si el extracto imprime un saldo por movimiento, cada fila se comprueba frente a la anterior. Además, saldo inicial + abonos − cargos debe dar el saldo final, al céntimo.",
            "Si la comprobación encuentra una diferencia, verás a qué fila afecta y la causa probable, por ejemplo dos cifras intercambiadas.",
          ],
        },
        {
          h: "También otros bancos españoles",
          p: [
            "Muchos bancos españoles, como CaixaBank, Sabadell, Bankinter o Unicaja, usan un formato similar con fecha, concepto, importe y saldo. Si aun así ves un mensaje de que no se encontraron las columnas, escríbenos y lo revisaremos.",
          ],
        },
      ],
      faq: [
        {
          q: "¿SaldoProof está vinculado a BBVA?",
          a: "No. SaldoProof es una herramienta independiente que lee el extracto que tú mismo has descargado. BBVA es una marca de Banco Bilbao Vizcaya Argentaria, S.A.",
        },
        {
          q: "¿Cuántos meses puedo convertir a la vez?",
          a: "Un PDF de hasta 60 páginas y 4,4 MB cada vez. Los periodos más largos se pueden convertir en varios archivos.",
        },
        {
          q: "¿Se guarda el extracto?",
          a: "No. Se procesa en memoria y se descarta en cuanto se envía el resultado.",
        },
      ],
    },
  ],
};

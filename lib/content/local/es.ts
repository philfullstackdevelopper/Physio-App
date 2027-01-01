import type { LocalPage } from "./index";

// Pages en espagnol.
export const es: LocalPage[] = [
  {
    checked: "2026-12-25",
    hreflang: "es-ES",
    slug: "software-ejercicios-fisioterapia",
    country: "España",
    metaTitle: "Software de ejercicios de fisioterapia, gratis para el fisio",
    description:
      "Programas de ejercicios en casa para tus pacientes, con vídeos, dolor y mensajes. EasyPhysio es gratis para el fisioterapeuta.",
    title: "Software de ejercicios para tus pacientes de fisioterapia",
    answer:
      "EasyPhysio es un software de ejercicios en casa para fisioterapeutas: tú preparas las sesiones, tu paciente las hace siguiendo ejercicios filmados, marca lo que ha hecho, anota el dolor y te escribe. Para ti es gratis.",
    sections: [
      {
        heading: "Qué hace",
        bullets: [
          "Asignas a cada paciente una patología, sus sesiones y sus ejercicios.",
          "Puedes ajustar la sesión para un solo paciente sin cambiar tu plantilla.",
          "Tu paciente sigue los ejercicios filmados y marca lo que ha hecho.",
          "Al terminar indica si ha tenido dolor, cuánto y en qué ejercicio.",
          "Ves su adherencia y le respondes por la mensajería.",
          "Puedes crear tus propios ejercicios y grabar su vídeo con el móvil.",
        ],
      },
      {
        heading: "Qué no hace",
        paragraphs: [
          "No hace videollamadas, no lleva la agenda ni la historia clínica, no factura a aseguradoras y no propone diagnósticos. No es un producto sanitario. Si buscas un programa de gestión para toda la consulta, necesitas otra herramienta.",
          "La biblioteca ofrece hoy unos 100 ejercicios para elegir. Si tu trabajo pide miles de ejercicios, hay bibliotecas más grandes en la [comparativa de software de ejercicios](/es/comparativa-software-ejercicios-fisioterapia).",
        ],
      },
      {
        heading: "Cuánto cuesta",
        table: {
          columns: ["Quién", "Cuánto"],
          rows: [
            ["Fisioterapeuta", "Gratis"],
            ["Paciente, primer mes", "Gratis si empieza hasta el {pilot}"],
            ["Paciente, después", "Cuota mensual en euros"],
          ],
        },
        paragraphs: [
          "El primer mes es gratis para los pacientes que empiecen hasta el {pilot} (después, {trial} días de prueba). Luego el acceso cuesta {access} € al mes, sin permanencia.",
          "Aparte, puedes cobrar tu propio programa: fijas el precio, de 0 a 500 € al mes (por defecto {kine} €), y solo se cobra en los meses en que actualizas el programa del paciente. Con 0 € no paga nada por tu parte. Los cobros pasan por Stripe, disponible para fisioterapeutas en España.",
        ],
      },
      {
        heading: "Datos de salud",
        paragraphs: [
          "Los datos de salud de los pacientes se alojan en Francia, con un proveedor que tiene la certificación francesa HDS de alojamiento de datos de salud. Es una certificación de Francia: no acredita por sí sola que cumplas las obligaciones españolas.",
          "Antes de usar cualquier herramienta con pacientes, revisa lo que te toca a ti en la guía sobre [protección de datos en fisioterapia](/es/proteccion-datos-fisioterapia).",
        ],
      },
      {
        heading: "Para empezar",
        paragraphs: [
          "Puedes mirar la [demo sin crear cuenta](/demo). Las [funciones](/fonctionnalites) y los [precios](/tarifs) tienen su propia página. Si haces seguimiento a distancia, consulta también la guía sobre [telefisioterapia en España](/es/telefisioterapia-normativa-espana).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Es gratis de verdad para el fisioterapeuta?",
        a: "Sí. No hay cuota para el fisioterapeuta ni límite de pacientes. Para los pacientes que empiecen hasta el {pilot}, el primer mes es gratis; después pagan {access} € al mes por el acceso.",
      },
      {
        q: "¿Sirve para hacer videoconsultas?",
        a: "No. EasyPhysio es para programas de ejercicios, seguimiento y mensajes. Para videollamadas necesitas otra herramienta.",
      },
      {
        q: "¿Puedo dejar que mi paciente lo use sin pagar mi programa?",
        a: "Sí, puedes poner el precio de tu programa a 0 €. Después del periodo gratis, el paciente seguirá pagando el acceso a EasyPhysio.",
      },
    ],
    sources: [
      { label: "EasyPhysio: demo sin cuenta", url: "https://easyphysio.fr/demo" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "telefisioterapia-normativa-espana",
    country: "España",
    metaTitle: "Telefisioterapia en España: qué normas te aplican",
    description:
      "No hay una ley específica de telefisioterapia: se aplican las normas de la consulta presencial, los datos de salud y tu código deontológico.",
    title: "Telefisioterapia en España: qué normas te aplican",
    answer:
      "No existe una ley específica de telefisioterapia en España. La guía de 2024 del Col·legi de Fisioterapeutes de Catalunya lo explica así: la atención a distancia se rige por las mismas normas que la presencial, más las de datos y servicios electrónicos.",
    sections: [
      {
        heading: "Qué norma cubre cada cosa",
        table: {
          columns: ["Tema", "Norma", "Qué mirar"],
          rows: [
            ["Ejercicio de la profesión", "Ley 44/2003", "Funciones, publicidad y seguro de responsabilidad en la práctica privada"],
            ["Historia clínica", "Ley 41/2002", "Qué documentas y cuánto tiempo lo conservas"],
            ["Datos de salud", "RGPD y Ley Orgánica 3/2018", "Base legal, contratos con proveedores, seguridad"],
            ["Comunicaciones comerciales", "Ley 34/2002 (LSSI)", "Correos publicitarios solo con autorización o relación previa"],
            ["Deontología", "Código del Consejo General, art. 82", "Identificar a quienes intervienen y proteger la confidencialidad"],
          ],
        },
      },
      {
        heading: "Lo que dice el código deontológico",
        paragraphs: [
          "El código del Consejo General admite los medios no presenciales como ayuda en la toma de decisiones profesionales. Pide que quede clara la identidad de quienes intervienen, que se asegure la confidencialidad y que se use el método de comunicación más seguro disponible.",
          "Tu colegio puede tener además su propio código o una guía. Pregúntale antes de ofrecer un servicio nuevo, sobre todo si vas a atender a pacientes de otra comunidad autónoma o de otro país.",
        ],
      },
      {
        heading: "Antes de empezar, comprueba",
        bullets: [
          "Que tu consulta tiene la autorización que exige tu comunidad autónoma para la actividad que ofreces.",
          "Que tu seguro de responsabilidad civil cubre la atención a distancia.",
          "Que el paciente ha sido informado y que dejas constancia en su historia.",
          "Que tienes contrato de encargado del tratamiento con cada proveedor que trata datos de tus pacientes.",
          "Que el canal no es una aplicación de mensajería personal sin contrato ni control.",
        ],
      },
      {
        heading: "Dónde encaja EasyPhysio",
        paragraphs: [
          "EasyPhysio cubre una parte del seguimiento a distancia: ejercicios filmados, adherencia, dolor y mensajes escritos. No hace videoconsultas ni guarda la historia clínica, así que lo que documentes sigue siendo cosa tuya. Puedes ver la [demo](/demo) o la página de [software de ejercicios](/es/software-ejercicios-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo hacer un seguimiento solo a distancia?",
        a: "No hemos encontrado ninguna norma estatal que lo prohíba ni que lo regule aparte. Aun así, revisa el código de tu colegio: el de Madrid (art. 19) considera no ético ejercer mediante consultas exclusivamente por carta, teléfono, radio o prensa. Consulta también con tu seguro.",
      },
      {
        q: "¿El Consejo General tiene una guía de telefisioterapia?",
        a: "En nuestra búsqueda del 25 de diciembre de 2026 no encontramos una. El código deontológico trata los medios telemáticos en el artículo 82.",
      },
      {
        q: "¿Cuánto tiempo guardo la documentación?",
        a: "La Ley 41/2002 fija un mínimo de cinco años desde el alta de cada proceso asistencial. Tu comunidad autónoma puede exigir más.",
      },
    ],
    sources: [
      {
        label: "Col·legi de Fisioterapeutes de Catalunya: Salut digital i telefisioteràpia, guía 2024 (en catalán)",
        url: "https://www.fisioterapeutes.cat/fitxers/comunicacio/noticies/salut-digital-telefisioterapia.pdf",
      },
      {
        label: "Consejo General de Colegios de Fisioterapeutas: Código deontológico",
        url: "https://www.consejo-fisioterapia.org/descargas/codigo-deontologico-cgcfe.pdf",
      },
      { label: "BOE: Ley 44/2003, de ordenación de las profesiones sanitarias", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" },
      { label: "BOE: Ley 41/2002, de autonomía del paciente", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188" },
      { label: "BOE: Ley 34/2002, de servicios de la sociedad de la información", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758" },
      { label: "Colegio de Fisioterapeutas de la Comunidad de Madrid: Código deontológico", url: "https://cfisiomad.org/wp-content/uploads/2021/04/codigo.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "precio-sesion-fisioterapia",
    country: "España",
    metaTitle: "Precio de una sesión de fisioterapia: cómo fijarlo",
    description:
      "No hay tarifa oficial de fisioterapia en la consulta privada y los colegios no pueden fijarla. Cómo calcular tu precio y qué normas mirar.",
    title: "Cuánto cobrar una sesión de fisioterapia en España",
    answer:
      "No hay un precio oficial: en la consulta privada lo fijas tú. La Ley de Colegios Profesionales prohíbe a los colegios publicar baremos o recomendaciones de honorarios, así que no existe una «tarifa recomendada» colegial.",
    sections: [
      {
        heading: "Calcula tu precio a partir de tus números",
        paragraphs: [
          "Una forma sencilla: suma los gastos de un año y lo que quieres ganar antes de impuestos, y divide entre las sesiones que de verdad vas a facturar. Los huecos, las vacaciones y las anulaciones no se facturan.",
        ],
        table: {
          columns: ["Concepto", "Ejemplo inventado, solo para ver el cálculo"],
          rows: [
            ["Gastos anuales (local, cuotas, seguro, material, programas)", "18.000 €"],
            ["Ingreso que quieres antes de impuestos", "30.000 €"],
            ["Sesiones facturadas al año", "1.200"],
            ["Precio mínimo por sesión", "40 € (48.000 € entre 1.200)"],
          ],
        },
      },
      {
        heading: "Normas que afectan a tus honorarios",
        bullets: [
          "IVA: la ley declara exenta la asistencia a personas por profesionales sanitarios en diagnóstico, prevención y tratamiento de enfermedades. Lo que no tenga esa finalidad puede no estar exento, así que confírmalo con tu asesor.",
          "El código deontológico del Consejo General pide honorarios dignos, proporcionados y no abusivos.",
          "El mismo código considera contrario a la deontología atraer pacientes con publicidad basada en el precio de los actos.",
          "Informa del precio antes de tratar. El código del colegio de Madrid lo recoge de forma expresa.",
        ],
      },
      {
        heading: "Qué cubre la sanidad pública",
        paragraphs: [
          "La cartera común del Sistema Nacional de Salud incluye fisioterapia, con indicación médica en atención primaria y según los programas de cada servicio de salud: por ejemplo, procesos crónicos musculoesqueléticos, trastornos neurológicos y fisioterapia respiratoria.",
          "Las condiciones de las aseguradoras privadas varían de una póliza a otra. No damos cifras porque no hemos encontrado una fuente oficial: pide las condiciones por escrito a cada compañía antes de firmar un concierto.",
        ],
      },
      {
        heading: "Si cobras también el seguimiento en casa",
        paragraphs: [
          "El trabajo de revisar y ajustar un programa de ejercicios entre sesiones puede tener su propio precio. En EasyPhysio puedes fijarlo entre 0 y 500 € al mes, y solo se cobra los meses en que actualizas el programa. Mira la página de [software de ejercicios](/es/software-ejercicios-fisioterapia) y los [precios](/tarifs).",
          "Antes de cobrarlo, comprueba con tu colegio y tu asesor cómo facturarlo y explícaselo al paciente por escrito.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Hay una tarifa oficial de fisioterapia?",
        a: "No para la consulta privada. Los colegios profesionales no pueden establecer baremos ni recomendaciones de honorarios.",
      },
      {
        q: "¿La sesión de fisioterapia lleva IVA?",
        a: "La asistencia sanitaria de diagnóstico, prevención y tratamiento prestada por profesionales sanitarios está exenta. Para otros servicios, consulta con tu asesor fiscal.",
      },
      {
        q: "¿Puedo anunciar mis precios?",
        a: "El código del Consejo General rechaza atraer pacientes con publicidad basada en el precio, y el del colegio de Madrid no permite que la publicidad incluya honorarios. Consulta las normas de tu colegio antes de publicarlos.",
      },
    ],
    sources: [
      { label: "BOE: Ley 2/1974, de Colegios Profesionales, artículo 14", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1974-289" },
      { label: "BOE: Ley 37/1992 del IVA, artículo 20.Uno.3.º", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740" },
      { label: "BOE: Real Decreto 1030/2006, cartera de servicios comunes del SNS", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-16212" },
      {
        label: "Consejo General de Colegios de Fisioterapeutas: Código deontológico, capítulos XV y XVI",
        url: "https://www.consejo-fisioterapia.org/descargas/codigo-deontologico-cgcfe.pdf",
      },
      { label: "Colegio de Fisioterapeutas de la Comunidad de Madrid: Código deontológico", url: "https://cfisiomad.org/wp-content/uploads/2021/04/codigo.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "proteccion-datos-fisioterapia",
    country: "España",
    metaTitle: "RGPD en fisioterapia: qué revisar en tu consulta",
    description:
      "Datos de salud en la consulta de fisioterapia: delegado de protección de datos, contrato con el proveedor, plazos de conservación y brechas.",
    title: "Protección de datos en la consulta de fisioterapia",
    answer:
      "Los datos de tus pacientes son datos de salud: puedes tratarlos para prestar asistencia, pero con secreto profesional, medidas de seguridad, un registro de actividades y un contrato con cada proveedor que los trate por tu cuenta.",
    sections: [
      {
        heading: "Las obligaciones que conviene tener claras",
        table: {
          columns: ["Pregunta", "Respuesta corta", "Norma"],
          rows: [
            ["¿Puedo tratar datos de salud?", "Sí, para la asistencia sanitaria, con secreto profesional", "RGPD, art. 9"],
            ["¿Necesito delegado de protección de datos?", "Los centros que deben llevar historias clínicas, sí. Quien ejerce a título individual, no", "Ley Orgánica 3/2018, art. 34.1.l"],
            ["¿Necesito registro de actividades?", "Sí aunque seas pequeño, porque tratas datos de salud", "RGPD, art. 30"],
            ["¿Qué firmo con el proveedor del software?", "Un contrato de encargado del tratamiento", "RGPD, art. 28"],
            ["¿Cuánto guardo la documentación clínica?", "Al menos cinco años desde el alta de cada proceso", "Ley 41/2002, art. 17"],
            ["¿Qué hago si hay una brecha?", "Notificarla a la autoridad de control, si es posible en 72 horas, salvo que sea improbable que haya riesgo", "RGPD, art. 33"],
          ],
        },
      },
      {
        heading: "Si ejerces solo",
        paragraphs: [
          "La Ley 41/2002 te hace responsable de la gestión y la custodia de la documentación asistencial que generes. No tener obligación de nombrar delegado no te libra del resto.",
        ],
      },
      {
        heading: "Preguntas para cualquier software",
        bullets: [
          "¿Dónde se guardan los datos y quién más los trata?",
          "¿Me dais un contrato de encargado del tratamiento y la lista de subencargados?",
          "¿Hay transferencias fuera del Espacio Económico Europeo y con qué garantías?",
          "¿Cómo exporto o borro los datos de un paciente, y qué pasa si dejo el servicio?",
          "¿Qué certificaciones tenéis y qué cubren exactamente?",
        ],
      },
      {
        heading: "Qué podemos decir de EasyPhysio",
        paragraphs: [
          "Los datos de salud se alojan en Francia con un proveedor certificado HDS, una certificación francesa. El paciente puede exportar sus datos o borrar su cuenta desde sus ajustes. Esto no sustituye tus obligaciones: hazte las preguntas de arriba también con nosotros. Más sobre lo que hace en [software de ejercicios](/es/software-ejercicios-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo mandar ejercicios y hablar de dolor por una mensajería personal?",
        a: "Ese canal trata datos de salud. Sin contrato con el proveedor ni control sobre dónde quedan las conversaciones, es difícil justificarlo. Usa un canal que puedas documentar.",
      },
      {
        q: "¿Un autónomo necesita delegado de protección de datos?",
        a: "La ley exceptúa a los profesionales de la salud que ejercen a título individual, aunque deban mantener historias clínicas.",
      },
      {
        q: "¿El paciente puede pedir su historia?",
        a: "Sí, tiene derecho de acceso. El código deontológico recuerda además que debes facilitar la información a quien el paciente autorice.",
      },
    ],
    sources: [
      { label: "BOE: Reglamento (UE) 2016/679, RGPD", url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807" },
      { label: "BOE: Ley Orgánica 3/2018, de protección de datos", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673" },
      { label: "BOE: Ley 41/2002, de autonomía del paciente", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188" },
      {
        label: "Consejo General de Colegios de Fisioterapeutas: Código deontológico",
        url: "https://www.consejo-fisioterapia.org/descargas/codigo-deontologico-cgcfe.pdf",
      },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "publicidad-fisioterapia-normativa",
    country: "España",
    metaTitle: "Publicidad en fisioterapia: qué puedes y qué no",
    description:
      "Normas para anunciar tu consulta de fisioterapia: datos de colegiado, promesas, testimonios, precios y correos comerciales.",
    title: "Publicidad de una consulta de fisioterapia",
    answer:
      "Sí, puedes anunciarte, con información veraz, prudente y objetiva, identificándote como fisioterapeuta colegiado y sin prometer resultados. Antes de publicar, revisa además el código de tu colegio y la normativa sanitaria de tu comunidad.",
    sections: [
      {
        heading: "Qué puedes hacer y qué no",
        table: {
          columns: ["Punto", "Qué hacer", "De dónde sale"],
          rows: [
            ["Identificación", "Nombre, número de colegiado y colegio en tus anuncios", "Código del Consejo General, art. 77"],
            ["Título", "Usar «Fisioterapeuta», sin sustituirlo ni añadirle otro término", "Código del Consejo General, art. 76"],
            ["Contenido", "Objetivo, prudente, veraz y con base científica, sin falsas esperanzas", "Ley 44/2003, art. 44"],
            ["Marcas y productos", "Solo con constancia científica de beneficio y declarando conflictos de interés", "Código del Consejo General, art. 81"],
            ["Precios", "No captar pacientes con publicidad basada en el precio", "Código del Consejo General, art. 81"],
            ["Correos comerciales", "Solo con autorización previa, o a clientes sobre servicios propios similares, con baja fácil y gratuita", "Ley 34/2002, art. 21"],
          ],
        },
      },
      {
        heading: "Testimonios y garantías",
        paragraphs: [
          "El Real Decreto 1907/1996 prohíbe, en la publicidad de productos, materiales o métodos con finalidad sanitaria, entre otras cosas, garantizar alivio o curación y usar testimonios de profesionales sanitarios, famosos o pacientes. Si esa prohibición alcanza a tus servicios es algo que debes preguntar a tu colegio o a un abogado; lo prudente es no publicarlos.",
          "El código del colegio de Madrid es estricto: publicidad escueta, sin honorarios ni garantías ni afirmaciones sobre tu valía o tus éxitos. Otros colegios tienen sus propias reglas.",
        ],
      },
      {
        heading: "Redes sociales",
        paragraphs: [
          "El artículo 82 del código del Consejo General pide que lo que hagas en internet y en redes tenga base científica, sea profesional, veraz y prudente. No publiques imágenes ni casos de pacientes sin un consentimiento expreso, y aun así piensa si hace falta.",
          "Si hablas a tus pacientes de una aplicación de ejercicios, explica qué es y qué cuesta, sin presentarla como garantía de resultados. Puedes ver cómo es la nuestra en la [demo](/demo) y en la página de [software de ejercicios](/es/software-ejercicios-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo pedir reseñas a mis pacientes?",
        a: "La norma sobre publicidad sanitaria prohíbe usar testimonios de pacientes en ciertos supuestos. Antes de pedirlas o reutilizarlas en tus anuncios, pregunta a tu colegio.",
      },
      {
        q: "¿Puedo decir que soy especialista?",
        a: "El código del colegio de Madrid rechaza hacer referencia a especialidades de fisioterapia y propone la expresión «dedicación preferente». Comprueba la regla de tu colegio.",
      },
      {
        q: "¿Puedo enviar un boletín a antiguos pacientes?",
        a: "La LSSI permite comunicaciones sobre servicios propios similares a quienes ya son clientes, si obtuviste sus datos lícitamente y pueden oponerse gratis en cada envío. No uses su información clínica para segmentar.",
      },
    ],
    sources: [
      { label: "BOE: Ley 44/2003, artículo 44", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" },
      { label: "BOE: Real Decreto 1907/1996, publicidad con pretendida finalidad sanitaria", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-18085" },
      { label: "BOE: Ley 34/2002, artículo 21", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758" },
      {
        label: "Consejo General de Colegios de Fisioterapeutas: Código deontológico",
        url: "https://www.consejo-fisioterapia.org/descargas/codigo-deontologico-cgcfe.pdf",
      },
      { label: "Colegio de Fisioterapeutas de la Comunidad de Madrid: Código deontológico", url: "https://cfisiomad.org/wp-content/uploads/2021/04/codigo.pdf" },
    ],
  },
  {
    checked: "2026-12-25",
    slug: "comparativa-software-ejercicios-fisioterapia",
    country: "España",
    metaTitle: "Software de ejercicios para fisioterapia: comparativa",
    description:
      "Precios de software de ejercicios en casa leídos en la web de cada proveedor el 25 de diciembre de 2026, y qué elegir según tu consulta.",
    title: "Comparativa de software de ejercicios para fisioterapia",
    answer:
      "Depende de lo que necesites. Si quieres agenda e historia junto a los ejercicios, mira un software de gestión como Tactivo o Salunox. Si solo quieres programas de ejercicios, compara Kinmo, Rehab My Patient, Physitrack y EasyPhysio.",
    note: "La tabla la publica EasyPhysio, que es uno de los productos comparados. Precios leídos en la web de cada proveedor el 25 de diciembre de 2026; pueden haber cambiado.",
    sections: [
      {
        heading: "Precios publicados",
        table: {
          columns: ["Producto", "Precio que anuncia", "Prueba gratuita", "Qué es"],
          rows: [
            ["Tactivo", "45 € al mes por clínica, más IVA", "14 días", "Gestión de la clínica con programas de ejercicios"],
            ["Salunox (autónomos)", "45 € al mes con pago anual, 50 € mensual", "15 días", "Gestión de la consulta con prescripción de ejercicio"],
            ["Kinmo", "Flex 9 € al mes (10 tratamientos nuevos, luego 1 € cada uno); clínica 49 €, o 490 € al año; sin IVA", "Hasta 30 días o 100 tratamientos", "Solo programas de ejercicios"],
            ["Rehab My Patient (individual)", "11,42 libras al mes, o 123,34 libras al año", "14 días", "Programas de ejercicios"],
            ["Physitrack (ejercicios en casa)", "23,99 dólares estadounidenses al mes", "2 semanas", "Programas de ejercicios; otros módulos aparte"],
            ["EasyPhysio", "Gratis para el fisioterapeuta; el paciente paga {access} € al mes tras el periodo gratis", "No la necesita el fisioterapeuta", "Programas de ejercicios, seguimiento y mensajes"],
          ],
        },
        paragraphs: [
          "La moneda y los impuestos que ves pueden depender de tu país. Comprueba el importe final en la web del proveedor antes de contratar.",
        ],
      },
      {
        heading: "Cómo elegir",
        bullets: [
          "Una sola herramienta para citas, historia, cobros y ejercicios: un software de gestión como Tactivo o Salunox.",
          "Ya tienes programa de gestión y quieres añadir ejercicios sin cuenta para el paciente: Kinmo declara que el paciente entra con un enlace.",
          "Una biblioteca muy amplia: Physitrack anuncia más de 18.000 ejercicios y Rehab My Patient más de 5.500.",
          "No pagar tú y aceptar que el paciente pague su acceso: EasyPhysio, con unos 100 ejercicios para elegir y sin agenda ni historia clínica.",
        ],
      },
      {
        heading: "El coste para el paciente",
        paragraphs: [
          "En EasyPhysio el primer mes es gratis para los pacientes que empiecen hasta el {pilot} (después, {trial} días de prueba). Luego su acceso cuesta {access} € al mes, sin permanencia. Si fijas un precio por tu programa (por defecto {kine} €), se cobra aparte los meses en que lo actualizas.",
          "Antes de elegir, haz a cada proveedor las preguntas de la guía de [protección de datos](/es/proteccion-datos-fisioterapia). Para ver la nuestra, abre la [demo](/demo) o lee la página de [software de ejercicios](/es/software-ejercicios-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Hay un software de ejercicios de fisioterapia gratis?",
        a: "EasyPhysio es gratis para el fisioterapeuta. El paciente paga {access} € al mes tras el periodo gratis. Salunox indica que tras su prueba puedes seguir prescribiendo ejercicio gratis a 3 pacientes.",
      },
      {
        q: "¿Por qué no aparecen más productos?",
        a: "Solo incluimos precios que pudimos leer en la web del propio proveedor el día de la consulta.",
      },
    ],
    sources: [
      { label: "Tactivo: programas de ejercicios", url: "https://tactivo.es/fisioterapia/programas-ejercicios-pacientes" },
      { label: "Salunox: fisioterapeutas autónomos", url: "https://salunox.com/fisioterapeutas-autonomos" },
      { label: "Kinmo: fisioterapia", url: "https://kinmo.app/es/fisioterapia" },
      { label: "Rehab My Patient", url: "https://rehabmypatient.es/" },
      { label: "Physitrack: precios", url: "https://www.physitrack.com/physitrack-pricing" },
    ],
  },
];

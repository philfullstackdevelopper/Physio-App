import type { LocalPage } from "./index";

// Guides en espagnol pour l'Espagne (2026-12-25). Une question réellement cherchée
// par guide (liste : docs/seo/pays/spain-questions.md). Faits juridiques et
// fiscaux : sources officielles lues le 2026-12-25.

const base = { checked: "2026-12-25", country: "España" };

const LEY_41 = { label: "BOE: Ley 41/2002, de autonomía del paciente", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2002-22188" };
const RD_FACTURAS = { label: "BOE: Real Decreto 1619/2012, obligaciones de facturación", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696" };
const LEY_IVA = { label: "BOE: Ley 37/1992 del IVA, artículo 20", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1992-28740" };

export const esGuides: LocalPage[] = [
  {
    ...base,
    slug: "hoja-de-ejercicios-pacientes-fisioterapia",
    metaTitle: "Hoja de ejercicios para pacientes de fisioterapia (PDF)",
    description: "Qué escribir en una hoja de ejercicios para casa, con una plantilla en blanco en PDF para imprimir, sin registro.",
    title: "Hoja de ejercicios para pacientes: qué escribir y plantilla para imprimir",
    answer:
      "Una hoja de ejercicios útil dice, para cada ejercicio, cuántas series y repeticiones, cuántos días a la semana, qué hacer si duele y a quién preguntar. Aquí tienes un [registro en blanco en PDF](/telechargements/registro-ejercicios-imprimir.pdf) para imprimir, sin registro.",
    sections: [
      {
        heading: "Lo que el paciente necesita leer",
        bullets: [
          "Su nombre y la fecha de la hoja, para que no siga una antigua.",
          "Pocos ejercicios, con un nombre que puedas repetir en la consulta y un dibujo o una foto de la posición inicial y final.",
          "Series, repeticiones, tiempo mantenido y descanso, en números.",
          "Cuántos días a la semana y hasta cuándo.",
          "Qué hacer si aparece dolor: la regla que tú decidas para esa persona, escrita con tus palabras.",
          "Cómo contactarte y la fecha de la próxima cita.",
        ],
      },
      {
        heading: "Deja sitio para que conteste",
        paragraphs: [
          "Una hoja que solo da instrucciones no te dice nada en la siguiente visita. Añade una casilla por día y un espacio para anotar dolor de 0 a 10 y cualquier duda. Si el paciente llega con la hoja rellena, los primeros minutos de la consulta van directos a lo que ha fallado.",
          "Para seguir el dolor con más detalle, tienes también un [diario del dolor para imprimir](/telechargements/diario-dolor-imprimir.pdf).",
        ],
      },
      {
        heading: "Papel o digital",
        table: {
          columns: ["Formato", "Cuándo encaja", "Límite"],
          rows: [
            ["Hoja impresa", "Pocos ejercicios, paciente sin móvil o que prefiere papel", "No ves nada hasta que vuelve"],
            ["PDF o foto por mensajería", "Envío rápido", "Se pierde entre conversaciones y mezcla datos de salud con un canal personal"],
            ["Aplicación de ejercicios", "Vídeos, registro diario y avisos de dolor", "El paciente tiene que crear una cuenta"],
          ],
        },
        paragraphs: [
          "Si quieres la opción digital, con EasyPhysio asignas la sesión, el paciente la sigue con ejercicios filmados y ves lo que ha hecho y si le ha dolido. Para ti es gratis. Puedes verlo en la [demo](/demo).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cuántos ejercicios pongo en la hoja?",
        a: "No hay una cifra válida para todos. Pon los que el paciente pueda hacer en el tiempo que te ha dicho que tiene, y pregúntaselo antes de escribir la hoja.",
      },
      {
        q: "¿La plantilla tiene ejercicios ya escritos?",
        a: "No. Es un registro en blanco: los ejercicios y la dosis los decides tú para cada paciente.",
      },
    ],
    sources: [{ label: "Plantilla: registro de ejercicios en PDF", url: "/telechargements/registro-ejercicios-imprimir.pdf" }],
  },
  {
    ...base,
    slug: "historia-clinica-fisioterapia-contenido-minimo",
    metaTitle: "Historia clínica de fisioterapia: qué debe incluir",
    description: "Contenido mínimo de la historia clínica según la Ley 41/2002 y qué parte solo se exige en hospitalización.",
    title: "Historia clínica de fisioterapia: qué debe incluir según la ley",
    answer:
      "La norma estatal es la Ley 41/2002. Su artículo 15 enumera un contenido mínimo, pero varios de esos documentos solo se exigen en hospitalización o cuando así se disponga. Para una consulta ambulatoria, lo central es identificar al paciente y dejar escrito lo que valoras, lo que haces y cómo evoluciona.",
    sections: [
      {
        heading: "La lista del artículo 15",
        table: {
          columns: ["Documento", "Cuándo se exige según el artículo 15"],
          rows: [
            ["Anamnesis y exploración física (d), evolución (e), hoja clínico-estadística (a), órdenes médicas (f), interconsulta (g), informes de pruebas (h), cuidados y terapéutica de enfermería (m, n)", "Contenido mínimo, sin condición expresa"],
            ["Autorización de ingreso (b), informe de urgencia (c), consentimiento informado (i), anestesia, quirófano y anatomía patológica (j, k, l), constantes (ñ), informe de alta (o)", "Solo en procesos de hospitalización o cuando así se disponga"],
          ],
        },
        paragraphs: [
          "Que el consentimiento no figure como contenido obligatorio de la historia en consulta ambulatoria no quita la obligación de recabarlo: eso lo regula el artículo 8. En la práctica, anótalo siempre.",
          "La ley dice además que la historia debe permitir el conocimiento veraz y actualizado del estado de salud, y que se cumplimenta bajo criterios de unidad e integración en cada centro. La Ley 44/2003 pide por su parte que el trabajo de los profesionales sanitarios quede formalizado por escrito en una historia clínica única para cada paciente en cada centro.",
          "Tu comunidad autónoma y tu colegio pueden pedir más. Comprueba su normativa antes de cerrar tu plantilla.",
        ],
      },
      {
        heading: "Una plantilla sensata para consulta",
        bullets: [
          "Identificación del paciente y fecha de cada contacto.",
          "Motivo de consulta, anamnesis y antecedentes relevantes.",
          "Exploración y valoración, con las pruebas y escalas que uses.",
          "Objetivos acordados y plan.",
          "Lo realizado en cada sesión y la evolución.",
          "Consentimientos, informes recibidos y enviados.",
          "Quién escribe cada anotación.",
        ],
        paragraphs: [
          "Para el paciente hay una [hoja para llevarse de la sesión](/telechargements/notas-sesion-fisioterapia.pdf) con lo que hará en casa. No es un documento de la historia clínica.",
        ],
      },
      {
        heading: "Qué puede ver quien no es fisio",
        paragraphs: [
          "El artículo 16 limita el acceso del personal de administración y gestión a los datos relacionados con sus funciones. Si alguien lleva tu agenda o tus cobros, no necesita leer la valoración.",
          "EasyPhysio no es un programa de historia clínica: sirve para el programa de ejercicios y su seguimiento. La historia la tienes que llevar en tu sistema.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puede ser en papel?",
        a: "Sí. El artículo 14 admite cualquier soporte documental siempre que se garanticen su seguridad, su correcta conservación y la recuperación de la información.",
      },
      {
        q: "¿Vale con apuntar «sesión realizada»?",
        a: "No cubre el propósito que describe la ley: que la historia permita conocer de forma veraz y actualizada el estado de salud del paciente.",
      },
    ],
    sources: [LEY_41, { label: "BOE: Ley 44/2003, de ordenación de las profesiones sanitarias", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" }],
  },
  {
    ...base,
    slug: "conservacion-historia-clinica-fisioterapia",
    metaTitle: "Cuánto tiempo guardar la historia clínica de fisioterapia",
    description: "Cinco años como mínimo estatal desde el alta de cada proceso, con excepciones autonómicas, y cómo responder si el paciente pide copia.",
    title: "Cuánto tiempo hay que conservar la historia clínica y cómo dar copia al paciente",
    answer:
      "La Ley 41/2002 fija un mínimo de cinco años contados desde la fecha del alta de cada proceso asistencial. No desde la primera visita. Tu comunidad autónoma puede exigir plazos más largos, y quien ejerce por cuenta propia responde de la gestión y custodia.",
    sections: [
      {
        heading: "Las reglas estatales",
        bullets: [
          "Artículo 17.1: conservar en condiciones que garanticen el mantenimiento y la seguridad, al menos cinco años desde el alta de cada proceso.",
          "Artículo 17.2: también con fines judiciales, epidemiológicos, de salud pública, de investigación o de docencia, según la normativa aplicable.",
          "Artículo 17.5: los profesionales que ejercen de forma individual son responsables de la gestión y custodia de la documentación que generan.",
        ],
        paragraphs: [
          "Un paciente que vuelve cada pocos meses puede tener varios procesos, cada uno con su fecha de alta. Anotar esa fecha al cerrar cada proceso es lo que te permite saber después qué plazo ha vencido.",
        ],
      },
      {
        heading: "Si el paciente pide una copia",
        paragraphs: [
          "El artículo 18 le reconoce el derecho de acceso a su documentación y a obtener copia de los datos. Los centros deben regular un procedimiento que garantice ese derecho. También puede ejercerlo un representante debidamente acreditado.",
          "Hay dos límites: el derecho no puede perjudicar la confidencialidad de datos de terceros recogidos en interés terapéutico del paciente, ni el derecho de los profesionales a reservar sus anotaciones subjetivas.",
          "El derecho de acceso de la normativa de protección de datos se suma a este. Tienes la [guía de la AEPD para profesionales sanitarios](https://www.aepd.es/guias/guia-profesionales-sector-sanitario.pdf) para los plazos de respuesta y la forma de identificar al solicitante.",
        ],
      },
      {
        heading: "Un procedimiento corto que puedes adoptar",
        bullets: [
          "Recibe la petición por escrito y anota la fecha.",
          "Comprueba la identidad del solicitante o la representación.",
          "Revisa que no entregues datos de otras personas.",
          "Entrega la copia por un canal protegido, no como adjunto sin cifrar.",
          "Guarda constancia de qué se entregó y cuándo.",
        ],
      },
    ],
    faq: [
      {
        q: "Cierro la consulta. ¿Puedo destruir las historias?",
        a: "Si eres el responsable, el plazo de conservación sigue corriendo. Antes de cerrar, decide quién las custodia y pregunta a tu colegio y a la consejería de sanidad qué procedimiento piden.",
      },
      {
        q: "¿El paciente puede llevarse el original?",
        a: "El artículo 18 habla de acceso y copia. La custodia del original sigue siendo del centro o del profesional.",
      },
    ],
    sources: [LEY_41, { label: "AEPD: Guía para profesionales del sector sanitario", url: "https://www.aepd.es/guias/guia-profesionales-sector-sanitario.pdf" }],
  },
  {
    ...base,
    slug: "consentimiento-informado-fisioterapia",
    metaTitle: "Consentimiento informado en fisioterapia: ¿escrito o verbal?",
    description: "Cuándo basta el consentimiento verbal y cuándo la Ley 41/2002 exige que sea por escrito, y qué dejar anotado.",
    title: "Consentimiento informado en fisioterapia: cuándo hace falta por escrito",
    answer:
      "La regla de la Ley 41/2002 es que el consentimiento sea verbal. Debe prestarse por escrito en intervenciones quirúrgicas, procedimientos diagnósticos y terapéuticos invasores y, en general, en los que supongan riesgos o inconvenientes de notoria y previsible repercusión negativa sobre la salud (artículo 8.2).",
    sections: [
      {
        heading: "Cómo aplicar la regla a tu consulta",
        paragraphs: [
          "La ley no publica una lista de técnicas de fisioterapia. Para cada técnica que uses, pregúntate si es invasiva o si tiene riesgos de repercusión notoria y previsible. Si la respuesta es sí, prepara un documento específico de esa técnica. Tu colegio profesional suele tener modelos y criterios: pídelos.",
          "Un consentimiento genérico firmado el primer día para «los tratamientos que se consideren» no informa de nada concreto. El artículo 10 pide, antes de recabar el consentimiento escrito, información sobre las consecuencias relevantes, los riesgos relacionados con las circunstancias del paciente, los riesgos probables y las contraindicaciones.",
        ],
      },
      {
        heading: "Qué dejar escrito aunque sea verbal",
        bullets: [
          "Fecha y quién informó.",
          "Qué se explicó, en una o dos frases, incluidas las alternativas si las hay.",
          "Qué aceptó o rechazó el paciente.",
          "Cualquier condición que haya puesto.",
        ],
        paragraphs: [
          "Esa anotación en la historia clínica es lo que te permitirá reconstruir la conversación meses después.",
        ],
      },
      {
        heading: "Revocarlo",
        paragraphs: [
          "El paciente puede revocar libremente su consentimiento por escrito en cualquier momento (artículo 8.5). En el día a día, si alguien te dice que no quiere seguir con una técnica, para y anótalo.",
          "El consentimiento asistencial no es lo mismo que la base para tratar sus datos personales. Sobre datos, mira la guía de [protección de datos en fisioterapia](/es/proteccion-datos-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿La punción seca necesita consentimiento por escrito?",
        a: "Es un procedimiento que atraviesa la piel, por lo que encaja en el supuesto de procedimientos invasores del artículo 8.2. Usa un documento específico y confirma el modelo con tu colegio.",
      },
      {
        q: "¿Sirve un mismo documento para todas las sesiones?",
        a: "Puede cubrir la técnica que describe. Si cambias de técnica o cambian los riesgos para esa persona, informa de nuevo y déjalo anotado.",
      },
    ],
    sources: [LEY_41],
  },
  {
    ...base,
    slug: "consentimiento-menores-fisioterapia",
    metaTitle: "Consentimiento de menores en fisioterapia: quién firma",
    description: "Qué dice la Ley 41/2002 sobre menores: capacidad, representante legal, mayores de 16 años y casos de grave riesgo.",
    title: "Atender a un menor en fisioterapia: quién da el consentimiento",
    answer:
      "Depende de la edad y de la capacidad de comprender. Si el menor no es capaz de entender la actuación, consiente su representante legal después de escuchar su opinión. A partir de los 16 años cumplidos, o emancipado, en principio no cabe consentir por representación, con excepciones.",
    sections: [
      {
        heading: "Lo que dice el artículo 9",
        table: {
          columns: ["Situación", "Quién consiente"],
          rows: [
            ["Menor sin capacidad intelectual ni emocional para comprender el alcance", "El representante legal, después de escuchar la opinión del menor"],
            ["Mayor de 16 años o emancipado, con capacidad", "El propio paciente"],
            ["Actuación de grave riesgo para la vida o la salud, según criterio del facultativo", "El representante legal, una vez oída y tenida en cuenta la opinión del menor"],
          ],
        },
        paragraphs: [
          "La representación debe adecuarse a las circunstancias y proporcionarse siempre a favor del paciente. La ley pide que el paciente participe en la medida de lo posible en la toma de decisiones.",
        ],
      },
      {
        heading: "Cuestiones prácticas en la consulta",
        bullets: [
          "Anota quién acompaña al menor, en calidad de qué y qué se decidió.",
          "Si los progenitores están separados, pregunta por las resoluciones que afecten a las decisiones sanitarias antes de una actuación que no sea rutinaria.",
          "Explica al menor lo que vas a hacer con palabras que entienda.",
          "Sigue la normativa de tu comunidad y el criterio de tu colegio si hay desacuerdo.",
        ],
      },
      {
        heading: "Antes de trabajar con menores",
        paragraphs: [
          "Para las actividades con contacto habitual con menores, la Ley Orgánica 8/2021 exige acreditar que no se tienen antecedentes por delitos sexuales ni de trata, con el certificado negativo del Registro Central. Consulta la guía sobre el [certificado de delitos sexuales](/es/certificado-delitos-sexuales-fisioterapeuta).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Un chico de 15 años puede venir solo?",
        a: "La ley no fija una prohibición de acudir solo, pero sí exige valorar su capacidad para comprender la actuación. Si no la tiene, o si hay grave riesgo, necesitas al representante legal. Dejar escrita tu valoración es prudente.",
      },
      {
        q: "¿Y con la cuenta de la aplicación de ejercicios?",
        a: "El tratamiento de datos de un menor tiene reglas propias, distintas del consentimiento asistencial. Revisa las condiciones de la herramienta y la normativa de protección de datos antes de dar de alta a un menor.",
      },
    ],
    sources: [LEY_41, { label: "BOE: Ley Orgánica 8/2021, de protección de la infancia, artículo 57", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9347" }],
  },
  {
    ...base,
    slug: "certificado-delitos-sexuales-fisioterapeuta",
    metaTitle: "Certificado de delitos sexuales para fisioterapeutas",
    description: "Cuándo lo exige la Ley Orgánica 8/2021 para trabajar con menores, a quién afecta y qué deben comprobar las empresas.",
    title: "¿Necesita un fisioterapeuta el certificado de delitos sexuales?",
    answer:
      "Sí, si tu trabajo implica contacto habitual con menores. La Ley Orgánica 8/2021, artículo 57, lo exige como requisito para acceder y ejercer esas actividades, se cobren o no.",
    sections: [
      {
        heading: "Qué cuenta como contacto habitual",
        paragraphs: [
          "La ley incluye las actividades que por su naturaleza suponen trato repetido, directo y regular, no meramente ocasional, con niños o adolescentes, y en todo caso las que tienen a los menores como destinatarios principales.",
          "Una consulta de fisioterapia pediátrica, el trabajo en un colegio o en un club deportivo de categorías inferiores encajan claramente. Si atiendes a un menor de forma aislada entre pacientes adultos, el criterio es si el contacto es habitual: consulta con tu colegio.",
        ],
      },
      {
        heading: "Qué se presenta",
        bullets: [
          "La certificación negativa del Registro Central de delincuentes sexuales.",
          "La pide quien quiere acceder a la actividad.",
          "Las empresas y entidades no pueden dar ocupación en esas actividades a quien tenga antecedentes en el registro.",
        ],
        paragraphs: [
          "Si contratas a alguien para tu centro, pide el certificado antes de que empiece a trabajar con menores y anota la fecha en que lo viste.",
        ],
      },
    ],
    faq: [
      {
        q: "¿También para estudiantes en prácticas o voluntarios?",
        a: "El artículo habla de actividades retribuidas o no que impliquen contacto habitual con menores, así que la falta de sueldo no excluye el requisito.",
      },
    ],
    sources: [{ label: "BOE: Ley Orgánica 8/2021, artículo 57", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-9347" }],
  },
  {
    ...base,
    slug: "verifactu-fisioterapeutas",
    metaTitle: "VeriFactu para fisioterapeutas: la fecha es octubre de 2028",
    description: "El Real Decreto-ley 43/2026 aplazó la adaptación a VeriFactu. Qué fecha rige, a quién y en qué se diferencia de la factura electrónica.",
    title: "VeriFactu para fisioterapeutas: qué fecha vale hoy",
    answer:
      "Las fechas de 2027 que aún aparecen en muchas páginas ya no rigen. El Real Decreto-ley 43/2026 (BOE del 25 de noviembre de 2026) ligó la adaptación de los programas de facturación al plazo de la factura electrónica del resto de empresarios y profesionales, que cuenta 24 meses desde el 6 de octubre de 2026: octubre de 2028.",
    sections: [
      {
        heading: "Cómo ha cambiado el calendario",
        table: {
          columns: ["Norma", "Fecha límite para adaptar el programa"],
          rows: [
            ["Real Decreto-ley 15/2025", "1 de enero de 2027 (artículo 3.1.a) y 1 de julio de 2027 (resto)"],
            ["Real Decreto-ley 43/2026", "La del plazo de 24 meses del Real Decreto 238/2026, para todos los obligados del artículo 3.1"],
          ],
        },
        paragraphs: [
          "El plazo de 24 meses se cuenta desde la entrada en vigor de la orden que regula la solución pública de facturación electrónica, la Orden HAC/1028/2026, en vigor desde el 6 de octubre de 2026 según la Agencia Tributaria.",
          "Un real decreto-ley debe ser convalidado por el Congreso en 30 días. Antes de tomar decisiones, comprueba en el BOE que el acuerdo de convalidación está publicado y que no hay cambios posteriores.",
        ],
      },
      {
        heading: "VeriFactu y factura electrónica no son lo mismo",
        bullets: [
          "VeriFactu (Real Decreto 1007/2023) fija requisitos para el programa con el que facturas.",
          "La factura electrónica obligatoria (Real Decreto 238/2026) se refiere a las facturas entre empresarios y profesionales.",
          "Las sesiones que cobras a un particular no son operaciones entre empresarios. Las que facturas a una empresa, un club o una aseguradora sí pueden serlo.",
        ],
      },
      {
        heading: "Qué hacer ahora",
        bullets: [
          "Pregunta a tu proveedor de facturación qué fecha y qué modalidad tiene previstas.",
          "No firmes un contrato largo con prisa por una fecha que ya no está vigente.",
          "Habla con tu gestoría sobre tu caso: hay regímenes y territorios forales con reglas propias.",
        ],
        paragraphs: [
          "EasyPhysio no es un programa de facturación de tu consulta. Si cobras a través de él tu programa de ejercicios, sigues necesitando llevar tu facturación como decida tu gestoría.",
        ],
      },
    ],
    faq: [
      {
        q: "Mis facturas están exentas de IVA. ¿Me afecta igualmente?",
        a: "La exención del IVA no quita la obligación de expedir factura, que también alcanza a las operaciones exentas. Si tu programa entra en el ámbito del reglamento, la exención no lo saca por sí sola. Confírmalo con tu gestoría.",
      },
      {
        q: "¿Puedo seguir facturando con una plantilla de hoja de cálculo?",
        a: "Depende de si esa hoja actúa como sistema informático de facturación en el sentido del reglamento. Es una pregunta concreta para tu gestoría antes de 2028.",
      },
    ],
    sources: [
      { label: "BOE: Real Decreto-ley 43/2026", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701" },
      { label: "BOE: Real Decreto-ley 15/2025", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2025-24446" },
      { label: "BOE: Real Decreto 238/2026, disposición final cuarta", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-7295" },
      { label: "Agencia Tributaria: Orden HAC/1028/2026", url: "https://sede.agenciatributaria.gob.es/Sede/iva/novedades-iva/novedades-normativa-2026/orden-hac-1028-2026-2-electronica.html" },
    ],
  },
  {
    ...base,
    slug: "factura-fisioterapia-datos-obligatorios",
    metaTitle: "Factura de fisioterapia: datos obligatorios y modelo",
    description: "Qué debe llevar la factura de una sesión de fisioterapia según el Reglamento de facturación, con la mención de exención de IVA.",
    title: "Factura de fisioterapia: qué datos debe llevar",
    answer:
      "Número correlativo, fecha, tus datos y los del paciente, tu NIF, descripción del servicio, importe y, si está exenta de IVA, la referencia a la exención. Para importes de hasta 400 € puedes usar factura simplificada, con menos datos.",
    sections: [
      {
        heading: "Factura completa",
        table: {
          columns: ["Dato", "Ejemplo de cómo rellenarlo"],
          rows: [
            ["Número y serie", "2027-0014"],
            ["Fecha de expedición", "Y la fecha del servicio si es distinta"],
            ["Emisor", "Nombre o razón social, NIF y domicilio"],
            ["Destinatario", "Nombre y domicilio; NIF en los casos que exige el reglamento"],
            ["Descripción", "Sesión de fisioterapia, con precio unitario y descuentos"],
            ["IVA", "Tipo y cuota, o la mención de que la operación está exenta"],
            ["Total", "Importe a pagar"],
          ],
        },
        paragraphs: [
          "La mención de exención puede ser una referencia a las disposiciones aplicables, por ejemplo «Operación exenta de IVA, artículo 20.Uno.3.º de la Ley 37/1992», cuando tu servicio cumple esa exención.",
          "La descripción no necesita contar el diagnóstico. Escribe lo necesario para identificar el servicio y nada más, porque la factura la pueden ver gestorías, aseguradoras o empresas.",
        ],
      },
      {
        heading: "Factura simplificada",
        paragraphs: [
          "El artículo 4 del reglamento permite la factura simplificada cuando el importe no pasa de 400 € con IVA incluido. Si el paciente es empresario o profesional, o necesita la factura para ejercer un derecho de naturaleza tributaria, pide factura completa.",
        ],
      },
      {
        heading: "Cuándo entregarla",
        paragraphs: [
          "La regla general del artículo 11 es expedirla en el momento de realizarse la operación. Si el destinatario es empresario o profesional, antes del día 16 del mes siguiente. Y si cobras un anticipo, por ejemplo un bono, también corresponde factura por ese pago.",
          "Si facturas a empresas, mira también cuándo aplica la [retención de IRPF](/es/retencion-irpf-fisioterapeutas).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Tengo que dar factura aunque el paciente no la pida?",
        a: "El artículo 2 del Reglamento de facturación obliga a expedir factura por los servicios prestados en tu actividad, incluidos los exentos, con las excepciones que el propio reglamento prevé.",
      },
      {
        q: "¿La factura puede ir en inglés?",
        a: "El artículo 12 permite expedir facturas en cualquier lengua. La Administración puede pedir traducción al castellano o a otra lengua oficial.",
      },
    ],
    sources: [RD_FACTURAS, LEY_IVA],
  },
  {
    ...base,
    slug: "retencion-irpf-fisioterapeutas",
    metaTitle: "Retención de IRPF en facturas de fisioterapeuta: 15 % o 7 %",
    description: "Cuándo lleva retención tu factura de fisioterapia, a quién, qué tipo aplica y cómo comunicar el 7 % de inicio de actividad.",
    title: "Retención de IRPF en la factura de un fisioterapeuta autónomo",
    answer:
      "A un paciente particular no se le aplica retención. Cuando facturas como profesional a una empresa, una entidad o un autónomo que actúa en su actividad, la retención general es del 15 %, y del 7 % el año en que inicias la actividad profesional y los dos siguientes si cumples la condición.",
    sections: [
      {
        heading: "A quién le toca retener",
        table: {
          columns: ["Quién te paga", "¿Retención?"],
          rows: [
            ["Un paciente particular", "No"],
            ["Una clínica, sociedad, club o asociación", "Sí, como regla general"],
            ["Otro profesional autónomo, por un servicio de su actividad", "Sí, como regla general"],
          ],
        },
        paragraphs: [
          "El artículo 76 del Reglamento del IRPF señala como obligados a retener, entre otros, a las personas jurídicas y entidades y a los contribuyentes que ejercen actividades económicas cuando pagan rentas en el ejercicio de su actividad.",
          "Si trabajas por cuenta ajena no hay factura: la retención va en la nómina.",
        ],
      },
      {
        heading: "El 7 % de inicio de actividad",
        bullets: [
          "Vale en el año de inicio y los dos siguientes.",
          "Solo si no ejerciste ninguna actividad profesional en el año anterior a la fecha de inicio.",
          "Tienes que comunicarlo por escrito a quien te paga, que debe conservar la comunicación firmada.",
        ],
        paragraphs: [
          "Un texto suficiente para esa comunicación: «A efectos del artículo 95.1 del Reglamento del IRPF, comunico que inicié mi actividad profesional el [fecha] y que no ejercí actividad profesional alguna en el año anterior», con tu nombre, NIF, fecha y firma.",
        ],
      },
      {
        heading: "Cómo se ve en la factura",
        table: {
          columns: ["Concepto", "Importe"],
          rows: [
            ["Servicios de fisioterapia a una entidad (exentos de IVA)", "500,00 €"],
            ["Retención IRPF 15 %", "− 75,00 €"],
            ["Importe a percibir", "425,00 €"],
          ],
        },
        paragraphs: [
          "Los importes son solo un ejemplo de cálculo. La retención es un pago a cuenta de tu IRPF, no un gasto. Guarda los certificados de retenciones para la declaración anual y repasa con tu gestoría los [cambios del pago fraccionado](/es/pago-fraccionado-fisioterapeutas-2027).",
        ],
      },
    ],
    faq: [
      {
        q: "El centro me pide factura con retención y cobro por porcentaje. ¿Es correcto?",
        a: "Si facturas como profesional autónomo a una sociedad, la retención procede. Otra cuestión distinta es si la relación es de verdad por cuenta propia: eso depende de cómo trabajes y conviene revisarlo con un asesor laboral.",
      },
    ],
    sources: [{ label: "BOE: Reglamento del IRPF (Real Decreto 439/2007), artículos 76 y 95", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-6820" }],
  },
  {
    ...base,
    slug: "iva-fisioterapia-pilates-masaje",
    metaTitle: "IVA en fisioterapia: qué está exento y qué revisar",
    description: "La exención del IVA para la asistencia sanitaria, y por qué pilates, masaje, productos o formación hay que mirarlos aparte.",
    title: "IVA en fisioterapia: qué está exento y qué hay que mirar aparte",
    answer:
      "Está exenta la asistencia a personas físicas prestada por profesionales médicos o sanitarios (artículo 20.Uno.3.º de la Ley del IVA). La exención va unida a que el servicio sea asistencia sanitaria, no a que lo preste un fisioterapeuta.",
    sections: [
      {
        heading: "Cómo clasificar cada servicio",
        table: {
          columns: ["Servicio", "Pregunta que debes hacerte"],
          rows: [
            ["Sesión de fisioterapia para tratar o recuperar una disfunción", "Encaja en asistencia sanitaria prestada por un profesional sanitario"],
            ["Grupos de pilates o ejercicio", "¿Es un tratamiento individualizado con valoración y seguimiento clínico, o una actividad de bienestar o deporte?"],
            ["Masaje de relajación o estética", "¿Tiene finalidad sanitaria? Si no, no des por hecha la exención"],
            ["Venta de material (bandas, cojines, cremas)", "Es una entrega de bienes, no asistencia"],
            ["Charlas, cursos o asesoría a empresas", "¿Se presta asistencia a una persona concreta?"],
          ],
        },
        paragraphs: [
          "Las filas dudosas se deciden con hechos concretos y hay consultas de la Dirección General de Tributos sobre casos parecidos. Pide a tu gestoría que te indique cuál aplica al tuyo antes de poner precios.",
        ],
      },
      {
        heading: "Qué cambia si mezclas actividades",
        bullets: [
          "Las operaciones exentas y las que llevan IVA deben quedar separadas en la factura y en tu contabilidad.",
          "Con operaciones sujetas y no exentas aparecen obligaciones de declarar IVA que no tenías.",
          "La deducción del IVA que soportas se limita cuando parte de tu actividad está exenta.",
          "El epígrafe del impuesto de actividades económicas puede no cubrir la nueva actividad.",
        ],
      },
      {
        heading: "La mención en la factura",
        paragraphs: [
          "En las sesiones exentas, indica la exención. Mira qué otros datos debe llevar en la guía de [factura de fisioterapia](/es/factura-fisioterapia-datos-obligatorios).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Mi programa de ejercicios para casa lleva IVA?",
        a: "Depende de lo que sea. Un programa que tú prescribes y ajustas como parte de la asistencia a un paciente no es lo mismo que la venta de acceso a una aplicación o a vídeos. Consulta tu caso.",
      },
    ],
    sources: [LEY_IVA, RD_FACTURAS],
  },
  {
    ...base,
    slug: "darse-de-alta-autonomo-fisioterapeuta",
    metaTitle: "Alta como fisioterapeuta autónomo: pasos y plazos",
    description: "Los trámites para empezar por cuenta propia como fisioterapeuta, en orden, con los plazos de Hacienda y Seguridad Social.",
    title: "Darse de alta como fisioterapeuta autónomo: pasos en orden",
    answer:
      "Antes de atender al primer paciente necesitas tu título, la colegiación que corresponda, un seguro de responsabilidad, el alta censal en Hacienda y el alta en el Régimen de Autónomos. Si vas a tener consulta propia, también la autorización sanitaria de tu comunidad.",
    sections: [
      {
        heading: "La lista, en orden",
        table: {
          columns: ["Trámite", "Cuándo"],
          rows: [
            ["Colegiación en el colegio de fisioterapeutas de tu comunidad", "Antes de ejercer"],
            ["Seguro de responsabilidad, aval u otra garantía", "Antes de ejercer en el sector privado"],
            ["Autorización sanitaria, si abres centro o servicio", "Antes de iniciar la actividad"],
            ["Declaración censal de alta en Hacienda", "Antes de iniciar la actividad"],
            ["Alta en el Régimen de Autónomos", "Antes de empezar, como máximo 60 días naturales antes"],
          ],
        },
        paragraphs: [
          "En las tarifas del impuesto de actividades económicas, el grupo 836 de la sección de actividades profesionales recoge a los ayudantes técnicos sanitarios y fisioterapeutas.",
        ],
      },
      {
        heading: "La cuota reducida de inicio",
        paragraphs: [
          "El artículo 38 ter del Estatuto del Trabajo Autónomo prevé una cuota reducida durante los doce primeros meses naturales completos para quien se da de alta por primera vez o no ha estado de alta en los dos años anteriores (tres si ya disfrutó de la reducción). Puede prorrogarse otros doce si los rendimientos netos quedan por debajo del salario mínimo.",
          "Hay que pedirla en el momento del alta. El importe lo fija cada Ley de Presupuestos, así que compruébalo en la web de la Seguridad Social el día que hagas el trámite.",
        ],
      },
      {
        heading: "Después del alta",
        bullets: [
          "Decide cómo vas a numerar y guardar tus [facturas](/es/factura-fisioterapia-datos-obligatorios).",
          "Informa a quien te pague como profesional si te corresponde la [retención del 7 %](/es/retencion-irpf-fisioterapeutas).",
          "Organiza la [historia clínica](/es/historia-clinica-fisioterapia-contenido-minimo) y la información sobre datos personales desde el primer paciente.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo facturar sin estar dado de alta si son pocas sesiones?",
        a: "No cuentes con ello. El alta censal en Hacienda debe presentarse antes de iniciar la actividad, y el Régimen de Autónomos no tiene un mínimo de sesiones escrito que te libre del alta.",
      },
    ],
    sources: [
      { label: "BOE: Real Decreto 1065/2007, artículo 9 (censo)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-15984" },
      { label: "BOE: Real Decreto 84/1996, artículos 32 y 46 (altas)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1996-4447" },
      { label: "BOE: Ley 20/2007, Estatuto del Trabajo Autónomo, artículo 38 ter", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-13409" },
      { label: "BOE: tarifas del IAE (Real Decreto Legislativo 1175/1990)", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1990-23930" },
      { label: "BOE: Ley 44/2003, artículos 4 y 46", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" },
    ],
  },
  {
    ...base,
    slug: "pago-fraccionado-fisioterapeutas-2027",
    metaTitle: "Modelo 130 en 2027: cambios para fisioterapeutas autónomos",
    description: "Qué cambia el Real Decreto-ley 43/2026 en el pago fraccionado del IRPF y en los gastos de difícil justificación.",
    title: "Pago fraccionado del IRPF en 2027: qué cambia para un fisioterapeuta autónomo",
    answer:
      "El Real Decreto-ley 43/2026 fija desde el 1 de enero de 2027 un pago fraccionado en estimación directa del 20 %, o del 19 % si la cifra de negocios es inferior a 250.000 €, y describe en qué casos no hay que ingresarlo.",
    note: "Un real decreto-ley necesita convalidación del Congreso. Comprueba en el BOE que sigue vigente antes de aplicar estas cifras.",
    sections: [
      {
        heading: "Cuándo puedes no presentar pago fraccionado",
        bullets: [
          "Si, como profesional, al menos el 70 % de los ingresos de la actividad del año anterior llevaron retención o ingreso a cuenta.",
          "En estimación directa, si tu cifra de negocios es inferior a 85.000 € y además la cuota diferencial anterior fue negativa por un importe igual o superior a los pagos, en los términos del decreto-ley.",
        ],
        paragraphs: [
          "Un fisioterapeuta que solo atiende a particulares no tiene retenciones, así que no llega al 70 %. Quien factura casi todo a clínicas o empresas puede llegar.",
        ],
      },
      {
        heading: "Gastos de difícil justificación en 2026",
        paragraphs: [
          "Para 2026, el decreto-ley suma cinco puntos al porcentaje de gastos de difícil justificación de la estimación directa simplificada, con un límite de 3.000 € al año.",
        ],
      },
      {
        heading: "Qué preguntar a tu gestoría",
        bullets: [
          "Si te toca el 19 % o el 20 %.",
          "Si cumples alguna de las exclusiones y cómo se acredita.",
          "Si te interesa el nuevo régimen voluntario anual de IVA para pequeñas empresas previsto desde 2027, cuando tengas operaciones con IVA.",
        ],
        paragraphs: [
          "No confundas esto con la [retención en factura](/es/retencion-irpf-fisioterapeutas): la retención la ingresa quien te paga, el pago fraccionado lo ingresas tú.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cambia mi cuota de autónomos?",
        a: "Este apartado del decreto-ley trata del IRPF y del IVA. La cotización a la Seguridad Social va por sus propias normas.",
      },
    ],
    sources: [{ label: "BOE: Real Decreto-ley 43/2026, artículo 2", url: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-24701" }],
  },
  {
    ...base,
    slug: "abrir-clinica-fisioterapia-requisitos",
    metaTitle: "Requisitos para abrir una clínica de fisioterapia",
    description: "Autorización sanitaria, unidad U.59, seguro, publicidad y obligaciones desde el primer día para abrir una consulta de fisioterapia.",
    title: "Qué requisitos hay para abrir una clínica de fisioterapia",
    answer:
      "El requisito central es la autorización sanitaria de funcionamiento de tu comunidad autónoma, antes de empezar a atender (Real Decreto 1277/2003). El centro se autoriza con su oferta asistencial, donde fisioterapia es la unidad U.59.",
    sections: [
      {
        heading: "Las autorizaciones sanitarias",
        bullets: [
          "Instalación: tu comunidad puede exigirla para centros nuevos con obra o cambios importantes.",
          "Funcionamiento: obligatoria antes de iniciar la actividad, con la renovación que fije la comunidad.",
          "Modificación: si cambias estructura, titularidad u oferta asistencial.",
          "Cierre: puede exigirse al cesar definitivamente.",
        ],
        paragraphs: [
          "Los requisitos de local, equipamiento y personal y los impresos cambian de una comunidad a otra. Busca «autorización sanitaria de centros» en la consejería de sanidad de la tuya y confírmalo antes de firmar el alquiler.",
          "La autorización sanitaria no sustituye los trámites municipales de actividad y obra. Pregunta en el ayuntamiento.",
        ],
      },
      {
        heading: "Una vez autorizado",
        bullets: [
          "Distintivo visible con el tipo de centro y la oferta asistencial.",
          "Publicidad solo de lo autorizado y con el número de registro sanitario: mira la guía de [publicidad](/es/publicidad-fisioterapia-normativa).",
          "Seguro de responsabilidad o garantía equivalente.",
          "Historia clínica por paciente y protección de datos.",
          "Si atiendes menores de forma habitual, [certificado de delitos sexuales](/es/certificado-delitos-sexuales-fisioterapeuta) de quienes trabajen con ellos.",
        ],
      },
      {
        heading: "Orden práctico",
        table: {
          columns: ["Paso", "Por qué antes"],
          rows: [
            ["Consultar los requisitos autonómicos del local", "Evita alquilar un local que no se puede autorizar"],
            ["Consultar al ayuntamiento", "El uso del local puede no admitir la actividad"],
            ["Proyecto u obra, si hace falta", "La autorización se concede tras comprobar los requisitos"],
            ["Solicitar la autorización sanitaria", "No puedes atender sin ella"],
            ["Altas fiscales y de autónomos, seguro", "Ver la guía de [alta como autónomo](/es/darse-de-alta-autonomo-fisioterapeuta)"],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Necesito autorización si alquilo una sala en un centro ya autorizado?",
        a: "La autorización se concede por centro y por cada servicio de su oferta. Pregunta a la consejería si tu actividad queda amparada por la del centro, con su unidad U.59, o si necesitas una propia.",
      },
    ],
    sources: [{ label: "BOE: Real Decreto 1277/2003, autorización de centros sanitarios", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-19572" }],
  },
  {
    ...base,
    slug: "fisioterapia-a-domicilio-requisitos",
    metaTitle: "Fisioterapia a domicilio: requisitos para ofrecerla",
    description: "Qué comprobar antes de atender a domicilio como fisioterapeuta autónomo: autorización, seguro, historia clínica y factura.",
    title: "Fisioterapia a domicilio: qué comprobar antes de ofrecerla",
    answer:
      "Atender en casa del paciente no te libera de las obligaciones sanitarias. Necesitas título, colegiación, seguro de responsabilidad y alta como autónomo, y debes confirmar en tu comunidad cómo se autoriza o declara la actividad a domicilio, porque no lo regulan todas igual.",
    sections: [
      {
        heading: "La pregunta para la consejería de sanidad",
        paragraphs: [
          "Escríbelo así: «Soy fisioterapeuta colegiado y voy a prestar asistencia solo en el domicilio de los pacientes, sin local de atención. ¿Necesito autorización sanitaria, declaración o registro, y cuál?». Guarda la respuesta.",
          "El Real Decreto 1277/2003 exige la autorización autonómica para los centros, servicios y establecimientos sanitarios; cómo encaja un profesional sin local depende del desarrollo de cada comunidad.",
        ],
      },
      {
        heading: "Lo que te llevas a cada casa",
        bullets: [
          "La forma de registrar la visita en la historia clínica sin dejar papeles a la vista.",
          "El móvil o la tableta bloqueados y con copia de seguridad.",
          "El consentimiento preparado para las técnicas que lo exigen por escrito.",
          "La identificación profesional.",
        ],
      },
      {
        heading: "La factura",
        paragraphs: [
          "Para servicios a domicilio del consumidor, el Reglamento de facturación admite factura simplificada hasta 3.000 € con IVA incluido. Si el paciente necesita factura completa, dásela.",
          "Entre visita y visita, el paciente trabaja solo. Déjale el programa por escrito o en una aplicación y pide que anote lo que hace: tienes una [hoja para imprimir](/es/hoja-de-ejercicios-pacientes-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "¿El seguro de la clínica donde trabajo cubre mis domicilios?",
        a: "No lo des por hecho. Pide a la aseguradora o al colegio que confirme por escrito si cubre actividad por cuenta propia fuera del centro.",
      },
    ],
    sources: [
      { label: "BOE: Real Decreto 1277/2003", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-19572" },
      { label: "BOE: Ley 44/2003, artículos 4 y 46", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" },
      RD_FACTURAS,
    ],
  },
  {
    ...base,
    slug: "seguro-responsabilidad-civil-fisioterapeuta",
    metaTitle: "Seguro de responsabilidad civil para fisioterapeutas",
    description: "Es obligatorio en la sanidad privada. Qué dice la ley y qué revisar en la póliza antes de firmar o confiar en la del colegio.",
    title: "Seguro de responsabilidad civil del fisioterapeuta: obligatorio y qué revisar",
    answer:
      "Sí es obligatorio en la asistencia sanitaria privada. La Ley 44/2003 exige a los profesionales y a las entidades privadas un seguro de responsabilidad, un aval u otra garantía financiera que cubra los daños a las personas causados con la asistencia.",
    sections: [
      {
        heading: "Quién debe tenerlo",
        bullets: [
          "Los profesionales sanitarios que ejercen en la sanidad privada.",
          "Las personas jurídicas y entidades privadas que prestan servicios sanitarios.",
          "Las condiciones esenciales las fija cada comunidad autónoma, y los colegios pueden facilitar el cumplimiento.",
        ],
        paragraphs: [
          "No existe en esa ley una cuantía mínima única para toda España. Consulta la de tu comunidad y lo que ofrece tu colegio.",
        ],
      },
      {
        heading: "Qué revisar en la póliza",
        table: {
          columns: ["Punto", "Pregunta"],
          rows: [
            ["Actividades cubiertas", "¿Incluye todas tus técnicas, también las invasivas?"],
            ["Lugar", "¿Consulta, domicilio, campo deportivo, extranjero?"],
            ["Importe", "¿Cuál es el límite por siniestro y por año?"],
            ["Tiempo", "¿Qué pasa con reclamaciones presentadas después de cambiar de aseguradora o dejar de ejercer?"],
            ["Personas", "¿Cubre a quien trabaja contigo?"],
          ],
        },
      },
      {
        heading: "Qué ayuda ante una reclamación",
        paragraphs: [
          "Una [historia clínica](/es/historia-clinica-fisioterapia-contenido-minimo) fechada, con la valoración, el [consentimiento](/es/consentimiento-informado-fisioterapia) y lo que se hizo, es lo primero que te van a pedir.",
        ],
      },
    ],
    faq: [
      {
        q: "Trabajo como asalariado. ¿Necesito uno propio?",
        a: "Comprueba qué cubre el de tu empleador y si te cubre a ti personalmente. Si además atiendes por tu cuenta, esa actividad necesita su propia cobertura.",
      },
    ],
    sources: [{ label: "BOE: Ley 44/2003, artículos 4.8 y 46", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" }],
  },
  {
    ...base,
    slug: "cancelacion-citas-fisioterapia",
    metaTitle: "Cobrar una cita cancelada en fisioterapia: cómo avisar",
    description: "Cómo redactar una política de cancelación que el paciente conozca antes, con lo que dice la normativa de consumidores.",
    title: "Cita cancelada o paciente que no aparece: ¿se puede cobrar?",
    answer:
      "Solo tiene sentido si el paciente conoció y aceptó la condición antes de reservar, y si lo que cobras es proporcionado. La normativa de consumidores prohíbe las cláusulas que pongan obstáculos onerosos o desproporcionados al ejercicio de sus derechos y las penalizaciones que no se correspondan con daños reales al terminar un contrato.",
    sections: [
      {
        heading: "Antes de cobrar nada",
        bullets: [
          "Informa de la condición al reservar, por escrito y en palabras sencillas.",
          "Da un plazo de aviso que el paciente pueda cumplir y una vía fácil para avisar.",
          "Prevé excepciones por enfermedad o urgencia y di quién las decide.",
          "No cobres más de lo que puedas justificar.",
          "Guarda la prueba de que la aceptó.",
        ],
      },
      {
        heading: "Un texto para adaptar",
        paragraphs: [
          "«Si no puede venir, avísenos con [plazo] de antelación por teléfono o mensaje. Las citas anuladas con menos plazo o a las que no asista se cobrarán con [importe]. No se cobrará en caso de enfermedad o urgencia.»",
          "Es un modelo de partida, no un dictamen. Pide a la oficina de consumo o a un abogado que lo revise, porque el resultado de una reclamación depende de los hechos.",
        ],
      },
      {
        heading: "Menos plantones sin penalizar",
        bullets: [
          "Recordatorio el día anterior.",
          "Que la próxima cita quede fijada antes de que el paciente salga.",
          "Preguntar al que falta qué ha pasado antes de cobrar.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo quedarme con la sesión del bono?",
        a: "Aplica la misma lógica: la condición debe estar informada antes de comprar el bono y ser proporcionada. Mira la guía de [bonos de sesiones](/es/bonos-de-sesiones-fisioterapia).",
      },
    ],
    sources: [{ label: "BOE: Real Decreto Legislativo 1/2007, defensa de consumidores, artículos 60 y 62", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555" }],
  },
  {
    ...base,
    slug: "bonos-de-sesiones-fisioterapia",
    metaTitle: "Bonos de sesiones de fisioterapia: condiciones y factura",
    description: "Qué informar al vender un bono de sesiones, cómo facturar el pago anticipado y qué pasa con las sesiones no usadas.",
    title: "Vender bonos de sesiones de fisioterapia sin problemas después",
    answer:
      "Escribe antes de cobrar cuántas sesiones incluye, el precio total, hasta cuándo valen y qué se devuelve si el paciente no las usa. Los problemas aparecen con lo que no se dijo.",
    sections: [
      {
        heading: "Lo que debe saber el paciente antes de pagar",
        bullets: [
          "Precio total con impuestos.",
          "Número y tipo de sesiones, y duración de cada una.",
          "Plazo de uso y qué pasa al vencer.",
          "Condiciones de cancelación y de devolución.",
          "Si se puede ceder a otra persona.",
        ],
        paragraphs: [
          "La normativa de consumidores pide informar del precio total y de las condiciones de duración y resolución, y prohíbe cargas desproporcionadas al dar por terminado un contrato, como perder sin más las cantidades pagadas por servicios no prestados.",
        ],
      },
      {
        heading: "La parte fiscal",
        paragraphs: [
          "En el IVA, los pagos anticipados devengan el impuesto al cobrarse. Las sesiones de asistencia sanitaria están exentas, pero el cobro se factura igualmente: expide la factura del bono cuando lo cobras y lleva la cuenta de las sesiones gastadas.",
        ],
      },
      {
        heading: "Una ficha de control",
        table: {
          columns: ["Fecha", "Sesión", "Quedan", "Firma o confirmación"],
          rows: [
            ["", "1 de 10", "9", ""],
            ["", "2 de 10", "8", ""],
          ],
        },
      },
    ],
    faq: [
      {
        q: "¿Puedo poner que el bono no se devuelve en ningún caso?",
        a: "Una cláusula así es arriesgada frente a un consumidor, sobre todo si el paciente no puede continuar por un motivo de salud. Prevé la devolución de las sesiones no prestadas y consulta la redacción.",
      },
    ],
    sources: [{ label: "BOE: Real Decreto Legislativo 1/2007, artículos 60 y 62", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-20555" }, LEY_IVA],
  },
  {
    ...base,
    slug: "adherencia-ejercicios-domicilio",
    metaTitle: "Adherencia a ejercicios en casa: qué dicen los estudios",
    description: "Qué factores se asocian con que los pacientes hagan sus ejercicios, con los estudios originales y sus límites.",
    title: "Adherencia a los ejercicios en casa: qué se asocia con cumplir",
    answer:
      "Las revisiones apuntan a la autoeficacia, la motivación propia, el apoyo social, la intención y haber sido constante antes. En un estudio español, los pacientes que recibieron aclaración de sus dudas cumplían más la frecuencia semanal.",
    sections: [
      {
        heading: "Tres estudios que conviene conocer",
        table: {
          columns: ["Estudio", "Qué miró", "Qué encontró"],
          rows: [
            ["Medina-Mirapeix y cols., 2009", "184 pacientes con dolor crónico de cuello o lumbar en ocho centros de atención primaria", "Cumplimiento de la duración 70,9 % y de la frecuencia 60,7 %. Aclarar dudas se asoció a más frecuencia; supervisar el aprendizaje, a más duración"],
            ["Jack y cols., 2010", "Revisión de barreras en fisioterapia musculoesquelética", "Poca actividad previa, baja autoeficacia, depresión, ansiedad, poco apoyo y más dolor al ejercitarse"],
            ["Essery y cols., 2017", "Revisión de 30 estudios sobre terapias en casa", "La falta de adherencia puede llegar al 70 %. Predicen más cumplimiento la autoeficacia, la automotivación y el apoyo social"],
          ],
        },
        paragraphs: [
          "Son asociaciones: no demuestran que cambiar una cosa cambie el resultado. En el estudio español, además, la adherencia se midió un mes después del tratamiento.",
        ],
      },
      {
        heading: "Qué probar en la consulta",
        bullets: [
          "Pide al paciente que haga cada ejercicio delante de ti antes de irse.",
          "Pregunta qué dudas tiene y cuándo lo va a hacer.",
          "Separa en tus preguntas cuántos días lo hizo y cuánto rato.",
          "Si el ejercicio duele, decide de antemano qué hará y cómo te avisa.",
        ],
        paragraphs: [
          "Para ver qué está haciendo entre visitas, lee [cómo saber si el paciente hace los ejercicios](/es/saber-si-paciente-hace-ejercicios).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo saber al empezar quién va a cumplir?",
        a: "Un análisis en pacientes con lumbalgia halló tres trayectorias de adherencia y no pudo identificarlas con las características iniciales. Sus autores proponen vigilarla durante el tratamiento.",
      },
    ],
    sources: [
      { label: "Medina-Mirapeix y cols., BMC Musculoskelet Disord 2009", url: "https://pubmed.ncbi.nlm.nih.gov/19995464/" },
      { label: "Jack y cols., Manual Therapy 2010", url: "https://pubmed.ncbi.nlm.nih.gov/20163979/" },
      { label: "Essery y cols., Disability and Rehabilitation 2017", url: "https://pubmed.ncbi.nlm.nih.gov/27097761/" },
      { label: "Arensman y cols., Physical Therapy 2023", url: "https://pubmed.ncbi.nlm.nih.gov/37669137/" },
    ],
  },
  {
    ...base,
    slug: "app-o-papel-ejercicios-fisioterapia",
    metaTitle: "App o papel para ejercicios en casa: la evidencia",
    description: "Un ensayo favoreció la aplicación y una revisión no encontró diferencia. Qué significa al elegir cómo entregar el programa.",
    title: "¿Una app mejora la adherencia frente a la hoja de papel?",
    answer:
      "A veces, y poco. Un ensayo aleatorizado de cuatro semanas encontró mejor adherencia declarada con aplicación y apoyo remoto. Una revisión posterior en dolor crónico no halló que las intervenciones digitales mejoren la adherencia.",
    sections: [
      {
        heading: "Los dos resultados",
        table: {
          columns: ["Estudio", "Diseño", "Resultado"],
          rows: [
            ["Lambert y cols., 2017", "80 pacientes, 4 semanas. App con llamadas y mensajes frente a hoja en papel", "1,3 puntos más sobre 11 en adherencia declarada (IC 95 % 0,2 a 2,3). Los autores califican su importancia clínica de incierta"],
            ["Bunting y cols., 2021", "Revisión con 5 ensayos, 2 en el metaanálisis, artrosis de cadera o rodilla", "Sin diferencia significativa (DME 0,23; IC 95 % −0,10 a 0,57). Calidad de baja a moderada"],
          ],
        },
        paragraphs: [
          "En el ensayo, la aplicación iba con llamadas y mensajes, así que no se puede atribuir el efecto solo a la pantalla.",
        ],
      },
      {
        heading: "Cómo elegir, entonces",
        bullets: [
          "Si lo que necesitas es que el paciente vea el movimiento, el vídeo ayuda más que un dibujo pequeño.",
          "Si necesitas saber antes de la cita qué ha hecho y si le ha dolido, hace falta un registro que puedas consultar.",
          "Si el paciente no usa bien el móvil, una hoja clara es mejor que una cuenta que no abrirá.",
          "Lo que mejor se sostiene en los estudios es el seguimiento: preguntar, aclarar dudas y ajustar.",
        ],
        paragraphs: [
          "EasyPhysio es una de las opciones digitales: tú asignas, el paciente sigue los vídeos, anota el dolor y te escribe. Es gratis para el fisioterapeuta y hoy la aplicación no está en español: está en inglés, francés, alemán y neerlandés.",
        ],
      },
    ],
    faq: [
      {
        q: "¿La app sustituye la supervisión?",
        a: "Ningún estudio citado aquí lo plantea así. La app entrega el programa y recoge información; las decisiones siguen siendo tuyas.",
      },
    ],
    sources: [
      { label: "Lambert y cols., Journal of Physiotherapy 2017", url: "https://pubmed.ncbi.nlm.nih.gov/28662834/" },
      { label: "Bunting y cols., Physiotherapy 2021", url: "https://pubmed.ncbi.nlm.nih.gov/33316865/" },
    ],
  },
  {
    ...base,
    slug: "diario-de-dolor-imprimir",
    metaTitle: "Diario de dolor para imprimir (PDF) y cómo usarlo",
    description: "Plantilla en PDF para anotar el dolor, con consejos para que el registro sea real y no rellenado de golpe antes de la cita.",
    title: "Diario de dolor para imprimir: plantilla y cómo conseguir que sea fiable",
    answer:
      "Descarga el [diario de dolor en PDF](/telechargements/diario-dolor-imprimir.pdf). Para que sirva, pide pocas anotaciones, fácil de hacer en el momento, y repásalo con el paciente: en papel es habitual rellenarlo de memoria.",
    sections: [
      {
        heading: "El problema del papel",
        paragraphs: [
          "En un estudio con pacientes con dolor crónico, los diarios de papel parecían cumplidos en un 90 %, pero el registro electrónico que llevaban oculto mostró un cumplimiento real del 11 %. En el 32 % de los días, la carpeta ni se había abierto. Con un diario electrónico con ayudas, el cumplimiento real fue del 94 %.",
          "Era una investigación con tres anotaciones al día durante tres semanas. En una consulta se pide menos, pero la advertencia vale: no leas un diario en papel como un registro horario exacto.",
        ],
      },
      {
        heading: "Cómo pedirlo",
        bullets: [
          "Una pregunta concreta: dolor de 0 a 10 después de los ejercicios, por ejemplo.",
          "Un momento fijo del día, unido a algo que ya hace.",
          "Un espacio para una frase: qué estaba haciendo.",
          "Di que un hueco en blanco es preferible a un dato inventado.",
          "Explica cuándo no debe esperar a la cita y debe llamarte o ir a urgencias.",
        ],
      },
      {
        heading: "Qué mirar en la consulta",
        bullets: [
          "Si el dolor sube tras un ejercicio concreto.",
          "Cuánto tarda en volver a su nivel habitual.",
          "Días sin anotar: pregunta por ellos sin reproche.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo guardar la hoja en la historia clínica?",
        a: "Si la usas para decidir el tratamiento, incorpórala o resume lo relevante. Lleva datos de salud, así que trátala como el resto de la historia.",
      },
    ],
    sources: [
      { label: "Stone y cols., Control Clin Trials 2003", url: "https://pubmed.ncbi.nlm.nih.gov/12689739/" },
      { label: "Plantilla: diario de dolor en PDF", url: "/telechargements/diario-dolor-imprimir.pdf" },
    ],
  },
  {
    ...base,
    slug: "saber-si-paciente-hace-ejercicios",
    metaTitle: "¿Hace tu paciente los ejercicios? Cómo saberlo",
    description: "Preguntas, registros y señales para saber qué pasa entre sesiones, y por qué no basta con preguntar al principio.",
    title: "Cómo saber si el paciente está haciendo los ejercicios",
    answer:
      "No se puede adivinar al principio: hay que medirlo durante el tratamiento. Combina una pregunta sin juicio, pedir que te enseñe un ejercicio y un registro sencillo de días hechos.",
    sections: [
      {
        heading: "Preguntar de forma que se pueda decir que no",
        table: {
          columns: ["En vez de", "Prueba"],
          rows: [
            ["¿Has hecho los ejercicios?", "¿Cuántos días de esta semana te ha sido posible?"],
            ["¿Todo bien?", "¿Cuál te cuesta más o te has saltado?"],
            ["Tienes que hacerlos", "¿En qué momento del día te cabrían?"],
          ],
        },
      },
      {
        heading: "Pruebas que no dependen de la memoria",
        bullets: [
          "Que ejecute un ejercicio delante de ti: se nota enseguida si lo ha repetido.",
          "Una hoja con una casilla por día, como el [registro en PDF](/telechargements/registro-ejercicios-imprimir.pdf).",
          "Una aplicación que anote las sesiones completadas. Sigue siendo lo que el paciente marca, no una medición del movimiento.",
        ],
        paragraphs: [
          "En un análisis de pacientes con lumbalgia, 173 con datos de adherencia se repartieron en tres trayectorias: estable, creciente y decreciente. Las características iniciales no permitían saber en cuál acabaría cada uno.",
        ],
      },
      {
        heading: "Qué hacer con la respuesta",
        paragraphs: [
          "Si no los hace, cambia el plan antes de insistir: menos ejercicios, otro horario, otra posición. Anótalo en la historia. Con EasyPhysio ves las sesiones hechas y el dolor que declara el paciente, y puedes ajustar la sesión para esa persona; está en la [demo](/demo).",
        ],
      },
    ],
    faq: [
      {
        q: "¿Cumplir más garantiza mejor resultado?",
        a: "No siempre. Un estudio de cohorte en lumbalgia no encontró asociación entre la adherencia declarada y los cambios en función o dolor. Valora también al paciente, no solo las casillas.",
      },
    ],
    sources: [
      { label: "Arensman y cols., Physical Therapy 2023", url: "https://pubmed.ncbi.nlm.nih.gov/37669137/" },
      { label: "Arensman y cols., BMC Musculoskelet Disord 2024", url: "https://pubmed.ncbi.nlm.nih.gov/39090661/" },
    ],
  },
  {
    ...base,
    slug: "enviar-ejercicios-por-whatsapp",
    metaTitle: "Enviar ejercicios por WhatsApp a pacientes: qué cuidar",
    description: "El riesgo está en los datos de salud. Qué mandar, qué no, y qué revisar antes de usar mensajería con pacientes.",
    title: "Enviar ejercicios por WhatsApp: qué cuidar",
    answer:
      "Un aviso neutro por mensajería es muy distinto de enviar el diagnóstico, el nombre del programa o un vídeo del paciente. Los datos de salud son una categoría especial en el RGPD, así que manda por ese canal lo menos posible.",
    sections: [
      {
        heading: "Qué revela un mensaje",
        table: {
          columns: ["Contenido", "Cuánto dice del paciente"],
          rows: [
            ["«Tienes novedades. Entra aquí»", "Poco"],
            ["PDF titulado con su nombre y «rehabilitación de rodilla»", "Que es paciente y por qué"],
            ["Foto o vídeo suyo haciendo el ejercicio", "Imagen y salud juntas"],
          ],
        },
      },
      {
        heading: "Antes de usarlo como canal",
        bullets: [
          "Ten una base para tratar esos datos e informa al paciente: la [guía de protección de datos](/es/proteccion-datos-fisioterapia) explica el marco.",
          "Comprueba las condiciones del servicio que usas. Si un proveedor trata datos por tu cuenta, el artículo 28 del RGPD exige un contrato.",
          "Usa un número y un dispositivo de trabajo, con bloqueo y sin copias en la galería personal.",
          "No metas a varios pacientes en un grupo.",
          "Pasa lo relevante a la historia clínica y borra lo que no deba quedarse en el teléfono.",
        ],
        paragraphs: [
          "El artículo 32 del RGPD pide medidas de seguridad adecuadas al riesgo. Que el paciente te escriba primero no te quita esa obligación.",
        ],
      },
      {
        heading: "Alternativa",
        paragraphs: [
          "Si envías programas a menudo, una herramienta con cuenta para el paciente mantiene los ejercicios fuera del chat. En EasyPhysio, el botón de WhatsApp solo prepara un aviso neutro con un enlace, sin nombrar la sesión ni el problema.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Y si el paciente me pide que se lo mande por WhatsApp?",
        a: "Puedes tener en cuenta su preferencia, informando de los riesgos, pero sigues siendo responsable de cómo tratas esos datos.",
      },
    ],
    sources: [
      { label: "BOE: Reglamento (UE) 2016/679 (RGPD), artículos 9, 28 y 32", url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807" },
      { label: "AEPD: Guía para profesionales del sector sanitario", url: "https://www.aepd.es/guias/guia-profesionales-sector-sanitario.pdf" },
    ],
  },
  {
    ...base,
    slug: "ficha-de-valoracion-y-notas-de-sesion",
    metaTitle: "Ficha de valoración y notas de sesión en fisioterapia",
    description: "Qué apartados poner en la ficha inicial y en la nota de cada sesión, y qué entregar al paciente para casa.",
    title: "Ficha de valoración y notas de sesión: qué apartados poner",
    answer:
      "Separa dos documentos: una ficha inicial que se revisa y una nota corta por sesión. La nota debe permitir a otro fisio saber qué se hizo, cómo respondió el paciente y qué toca después.",
    sections: [
      {
        heading: "Ficha inicial",
        bullets: [
          "Datos de identificación y contacto.",
          "Motivo de consulta, inicio y evolución.",
          "Antecedentes, medicación e informes aportados.",
          "Exploración, pruebas y escalas, con su resultado y fecha.",
          "Objetivos del paciente con sus palabras.",
          "Plan y consentimiento.",
        ],
        paragraphs: [
          "Recoge lo que vayas a usar. El RGPD pide que los datos sean adecuados y limitados a lo necesario.",
        ],
      },
      {
        heading: "Nota de sesión",
        table: {
          columns: ["Apartado", "Pregunta que responde"],
          rows: [
            ["Qué cuenta el paciente", "¿Qué ha cambiado desde la última vez?"],
            ["Qué observo", "¿Qué medidas repito para comparar?"],
            ["Qué he hecho", "¿Técnicas, ejercicios y dosis?"],
            ["Cómo responde", "¿Hubo dolor o incidencias?"],
            ["Qué sigue", "¿Qué hará en casa y qué revisaré?"],
          ],
        },
        paragraphs: [
          "Aparte de tu nota, puedes dar al paciente una [hoja para que apunte lo que hará en casa](/telechargements/notas-sesion-fisioterapia.pdf).",
          "Escribe fecha y autor en cada nota. Si corriges, deja ver qué cambiaste en lugar de sobrescribir sin rastro. El contenido mínimo legal está en la guía de [historia clínica](/es/historia-clinica-fisioterapia-contenido-minimo).",
        ],
      },
    ],
    faq: [
      {
        q: "¿EasyPhysio guarda las notas de sesión?",
        a: "No. Sirve para el programa de ejercicios en casa. Las notas clínicas van en tu historia clínica.",
      },
    ],
    sources: [
      { label: "Hoja para el paciente: lo que me llevo de mi sesión (PDF)", url: "/telechargements/notas-sesion-fisioterapia.pdf" },
      { label: "BOE: Reglamento (UE) 2016/679, artículo 5", url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807" },
      LEY_41,
    ],
  },
  {
    ...base,
    slug: "primera-cita-fisioterapia-que-llevar",
    metaTitle: "Primera cita de fisioterapia: qué llevar (hoja PDF)",
    description: "Una hoja que puedes mandar o entregar al paciente nuevo para que la primera sesión empiece con la información a mano.",
    title: "Qué pedir al paciente antes de la primera cita de fisioterapia",
    answer:
      "Informes e imágenes que tenga, lista de medicación, ropa que permita explorar la zona y dos o tres cosas que quiere volver a hacer. Tienes una [hoja en PDF para el paciente](/telechargements/primera-cita-fisioterapia.pdf).",
    sections: [
      {
        heading: "La lista para el paciente",
        bullets: [
          "Informes médicos, pruebas de imagen y alta hospitalaria, si los tiene.",
          "Medicación que toma.",
          "Ropa cómoda.",
          "Desde cuándo ocurre y qué lo mejora o empeora.",
          "Qué actividades le gustaría recuperar.",
          "Sus preguntas, por escrito.",
        ],
      },
      {
        heading: "Cómo enviarla",
        paragraphs: [
          "Con la confirmación de la cita basta. No pidas que te reenvíe informes por un chat personal: que los traiga o usa un canal que hayas revisado para datos de salud.",
          "Informa también del precio y de la [política de cancelación](/es/cancelacion-citas-fisioterapia) antes de que venga.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Hace falta un volante médico?",
        a: "Depende de quién paga. Las aseguradoras y mutuas pueden exigir prescripción según su póliza. Que el paciente lo pregunte antes.",
      },
    ],
    sources: [{ label: "Plantilla: primera cita de fisioterapia en PDF", url: "/telechargements/primera-cita-fisioterapia.pdf" }],
  },
  {
    ...base,
    slug: "paciente-pide-copia-historia-clinica",
    metaTitle: "El paciente pide copia de su historia clínica de fisioterapia",
    description: "Qué entregar, qué puedes reservar y cómo responder cuando un paciente o su representante pide la historia clínica.",
    title: "Un paciente te pide su historia clínica: qué tienes que hacer",
    answer:
      "Tiene derecho a acceder a ella y a obtener copia (artículo 18 de la Ley 41/2002). También puede pedirla un representante debidamente acreditado. Lo que sí tiene límites son los datos de terceros y tus anotaciones subjetivas.",
    sections: [
      {
        heading: "Cómo responder, paso a paso",
        bullets: [
          "Anota la fecha de la petición.",
          "Comprueba que quien pide es el paciente o su representante acreditado.",
          "Reúne los documentos y revisa si hay datos de terceros.",
          "Entrega la copia por una vía segura y deja constancia de qué entregaste.",
          "Conserva tu original: entregar la copia no te libera del plazo de conservación.",
        ],
        paragraphs: [
          "El RGPD fija además que las peticiones de acceso se respondan en el plazo de un mes, ampliable en casos complejos, y que la primera copia sea gratuita.",
        ],
      },
      {
        heading: "Qué puedes reservar",
        table: {
          columns: ["Situación", "Qué dice el artículo 18"],
          rows: [
            ["Datos de terceros recogidos en interés terapéutico del paciente", "El acceso no puede perjudicar su confidencialidad"],
            ["Tus anotaciones subjetivas", "Puedes oponer su reserva"],
            ["Paciente fallecido", "Acceso para personas vinculadas por razones familiares o de hecho, salvo que lo hubiera prohibido, con límites"],
          ],
        },
      },
      {
        heading: "Si trabajas solo",
        paragraphs: [
          "El artículo 17.5 hace responsables de la gestión y custodia de la documentación a los profesionales que ejercen de forma individual. Ten decidido dónde está cada historia y cómo la sacas. El plazo mínimo se explica en la guía de [conservación](/es/conservacion-historia-clinica-fisioterapia).",
        ],
      },
    ],
    faq: [
      {
        q: "Me debe dinero. ¿Puedo retener la copia?",
        a: "El artículo 18 no condiciona el acceso a estar al corriente de pago. Reclama la deuda por otra vía.",
      },
    ],
    sources: [LEY_41, { label: "BOE: Reglamento (UE) 2016/679, artículos 12 y 15", url: "https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807" }],
  },
  {
    ...base,
    slug: "gastos-deducibles-fisioterapeuta-autonomo",
    metaTitle: "Gastos deducibles del fisioterapeuta autónomo en el IRPF",
    description: "Los gastos con límite escrito en la ley (seguro de enfermedad, suministros en casa, comidas) y cómo ordenar el resto.",
    title: "Qué gastos puede deducir un fisioterapeuta autónomo en el IRPF",
    answer:
      "En estimación directa se restan los gastos de la actividad. La ley fija reglas concretas para tres que generan dudas: el seguro de enfermedad, los suministros de la vivienda donde trabajas en parte y las comidas.",
    sections: [
      {
        heading: "Los tres con regla propia",
        table: {
          columns: ["Gasto", "Regla del artículo 30 de la Ley del IRPF"],
          rows: [
            ["Seguro de enfermedad", "Tuyo, de tu cónyuge e hijos menores de 25 que convivan contigo: hasta 500 € por persona, 1.500 € por persona con discapacidad"],
            ["Suministros de casa", "Si afectas parte de la vivienda: el 30 % de la proporción de metros dedicados a la actividad, salvo prueba de otro porcentaje"],
            ["Comidas", "En hostelería, pagadas por medio electrónico, con los límites de las dietas de los trabajadores"],
          ],
        },
        paragraphs: [
          "Ejemplo de suministros: si usas 15 de 90 metros, el porcentaje es el 30 % de un sexto, es decir, el 5 % de esas facturas.",
        ],
      },
      {
        heading: "El resto: tres preguntas antes de apuntarlo",
        bullets: [
          "¿Está ligado a la actividad y puedes explicarlo?",
          "¿Tienes factura a tu nombre y constancia del pago?",
          "¿Es un gasto del año o un bien que dura y se amortiza, como una camilla o un ecógrafo?",
        ],
        paragraphs: [
          "Como tus sesiones suelen estar [exentas de IVA](/es/iva-fisioterapia-pilates-masaje), la deducción del IVA que pagas en las compras está limitada; pregunta a tu gestoría cómo se registra.",
          "En estimación directa simplificada hay además una cantidad por gastos de difícil justificación; mira los [cambios de 2026 y 2027](/es/pago-fraccionado-fisioterapeutas-2027).",
        ],
      },
    ],
    faq: [
      {
        q: "¿La cuota del colegio y el seguro profesional se pueden restar?",
        a: "Son gastos ligados a ejercer. Guarda el justificante y confirma con tu gestoría su tratamiento en tu caso.",
      },
    ],
    sources: [{ label: "BOE: Ley 35/2006 del IRPF, artículo 30", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764" }],
  },
  {
    ...base,
    slug: "cuanto-tiempo-guardar-facturas-fisioterapia",
    metaTitle: "Cuánto tiempo guardar facturas en una consulta de fisio",
    description: "El plazo fiscal de las facturas no es el mismo que el de la historia clínica. Qué guardar y cómo ordenarlo.",
    title: "Cuánto tiempo hay que guardar las facturas de una consulta de fisioterapia",
    answer:
      "El Reglamento de facturación remite a la Ley General Tributaria, cuyo plazo general de prescripción es de cuatro años. Algunas situaciones lo alargan, así que no destruyas nada por contar cuatro años desde la fecha de la factura sin revisarlo.",
    sections: [
      {
        heading: "Qué hay que conservar",
        bullets: [
          "Las facturas que recibes.",
          "Las copias de las que emites.",
          "Los justificantes contables que respaldan tus declaraciones.",
        ],
        paragraphs: [
          "Deben guardarse con su contenido original y de forma ordenada.",
        ],
      },
      {
        heading: "Por qué puede ser más de cuatro años",
        bullets: [
          "La prescripción se cuenta desde el final del plazo para declarar, no desde la fecha de la factura, y puede interrumpirse.",
          "Las bases o deducciones pendientes de compensar pueden comprobarse hasta diez años.",
          "Las facturas de bienes que amortizas siguen haciendo falta mientras declares la amortización.",
        ],
      },
      {
        heading: "No mezcles los dos archivos",
        table: {
          columns: ["Documento", "Referencia del plazo"],
          rows: [
            ["Facturas y justificantes", "Plazos tributarios"],
            ["Historia clínica", "Mínimo cinco años desde el alta de cada proceso, según la ley estatal, y lo que añada tu comunidad"],
          ],
        },
        paragraphs: [
          "La [conservación de la historia clínica](/es/conservacion-historia-clinica-fisioterapia) tiene su propia guía.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo tirar el papel si las escaneo?",
        a: "La digitalización de facturas tiene requisitos propios para que la copia sustituya al original. Compruébalos antes de destruir nada.",
      },
    ],
    sources: [
      { label: "BOE: Real Decreto 1619/2012, artículo 19", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2012-14696" },
      { label: "BOE: Ley 58/2003, General Tributaria, artículos 66, 66 bis y 70", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186" },
      LEY_41,
    ],
  },
  {
    ...base,
    slug: "colegiacion-fisioterapeuta-obligatoria",
    metaTitle: "¿Es obligatorio colegiarse para ejercer como fisioterapeuta?",
    description: "Qué dicen la ley de profesiones sanitarias y la de colegios profesionales, y qué comprobar en tu comunidad autónoma.",
    title: "¿Es obligatorio estar colegiado para ejercer como fisioterapeuta?",
    answer:
      "Lo es cuando una ley estatal así lo establece, y el ejercicio exige siempre el título. Antes de trabajar, por cuenta propia o ajena, confirma en el colegio de tu comunidad si te exige el alta y en qué plazo.",
    sections: [
      {
        heading: "Lo que dice la norma",
        bullets: [
          "La Ley 44/2003 exige el título para ejercer una profesión sanitaria.",
          "También exige estar colegiado cuando una ley estatal establezca esa obligación.",
          "La Ley 2/1974 dice que la colegiación es obligatoria cuando así lo establezca una ley estatal, y que la cuota de inscripción no puede superar los costes de tramitación.",
          "Además, no estar inhabilitado y, en el sector privado, tener seguro, aval o garantía.",
        ],
      },
      {
        heading: "Qué preguntar al colegio",
        bullets: [
          "Si tengo que colegiarme aunque trabaje por cuenta ajena o en la sanidad pública.",
          "En qué colegio, si vivo en una comunidad y atiendo en otra.",
          "Si puedo atender ocasionalmente fuera de mi comunidad y si hay que avisar.",
          "Qué incluye la cuota: por ejemplo, si hay [seguro de responsabilidad](/es/seguro-responsabilidad-civil-fisioterapeuta).",
        ],
        paragraphs: [
          "El número de colegiado es además un dato que conviene tener a mano en la publicidad y en los informes.",
        ],
      },
    ],
    faq: [
      {
        q: "Tengo el título de otro país. ¿Puedo colegiarme directamente?",
        a: "Primero hace falta que el título esté reconocido u homologado en España. Pregunta a la Administración competente por el procedimiento que te corresponde y después al colegio.",
      },
    ],
    sources: [
      { label: "BOE: Ley 44/2003, artículo 4", url: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-21340" },
      { label: "BOE: Ley 2/1974, sobre Colegios Profesionales, artículo 3", url: "https://www.boe.es/buscar/act.php?id=BOE-A-1974-289" },
    ],
  },
  {
    ...base,
    slug: "resenas-google-fisioterapia",
    metaTitle: "Reseñas en Google para fisioterapeutas: qué está prohibido",
    description: "Cómo pedir reseñas sin incentivos ni filtros y cómo contestar sin revelar datos de salud del paciente.",
    title: "Reseñas en Google de tu consulta: cómo pedirlas y cómo contestar",
    answer:
      "Puedes pedir opiniones sobre experiencias reales, pero Google prohíbe ofrecer pagos, descuentos o regalos a cambio. Al contestar, no confirmes que la persona es paciente ni menciones su problema.",
    sections: [
      {
        heading: "Lo que las normas de Google no permiten",
        bullets: [
          "Ofrecer incentivos por publicar, cambiar o retirar una reseña.",
          "Contenido que no responda a una experiencia real.",
          "Reseñas con conflicto de intereses, por ejemplo de quien trabaja contigo o de familiares.",
          "Publicar contra un competidor para perjudicarle.",
        ],
        paragraphs: [
          "La publicidad sanitaria añade sus propios límites: mira la guía de [publicidad en fisioterapia](/es/publicidad-fisioterapia-normativa) antes de reutilizar opiniones en tu web.",
        ],
      },
      {
        heading: "Cómo pedirla",
        paragraphs: [
          "Un texto neutro, el mismo para todos: «Si quiere contar su experiencia en la consulta, aquí tiene el enlace. Es voluntario y puede escribir lo que considere». No elijas solo a los contentos ni dictes el contenido.",
        ],
      },
      {
        heading: "Cómo contestar",
        table: {
          columns: ["Evita", "Mejor"],
          rows: [
            ["«Su rodilla mejoró mucho»", "«Gracias por tomarse el tiempo de escribir»"],
            ["«Usted faltó a dos citas»", "«Nos gustaría revisarlo en privado. Puede llamarnos a la consulta»"],
          ],
        },
        paragraphs: [
          "Aunque el paciente haya contado su problema en la reseña, tú sigues obligado a la confidencialidad.",
        ],
      },
    ],
    faq: [
      {
        q: "¿Puedo sortear una sesión entre quienes opinen?",
        a: "No. Es un incentivo a cambio de una reseña, justo lo que las normas de Google excluyen.",
      },
    ],
    sources: [
      { label: "Google: contenido prohibido y restringido en Maps", url: "https://support.google.com/contributionpolicy/answer/7400114?hl=es" },
      LEY_41,
    ],
  },
  {
    ...base,
    slug: "cuantos-fisioterapeutas-hay-en-espana",
    metaTitle: "Cuántos fisioterapeutas hay en España: cifras oficiales del INE",
    description: "Fisioterapeutas colegiados en España a 31 de diciembre de 2025, por comunidad autónoma, sexo y edad, según el INE.",
    title: "Cuántos fisioterapeutas hay en España, por comunidad autónoma",
    answer:
      "A 31 de diciembre de 2025 había 74.990 fisioterapeutas colegiados en España, un 4,7 % más que un año antes (71.638), según el INE (publicado el 27 de mayo de 2026). La cifra cuenta colegiados, incluidos 987 jubilados, no personas en activo.",
    sections: [
      {
        heading: "Por comunidad autónoma de colegiación",
        paragraphs: [
          "La tasa es la que publica el INE: colegiados por cada 100.000 habitantes. Madrid, Cataluña y Andalucía suman 37.870, algo más de la mitad del total.",
        ],
        table: {
          columns: ["Comunidad o ciudad autónoma", "Colegiados", "Por 100.000 habitantes"],
          rows: [
            ["Comunidad de Madrid", "13.788", "192,32"],
            ["Cataluña", "13.199", "160,93"],
            ["Andalucía", "10.883", "124,40"],
            ["Comunitat Valenciana", "7.656", "138,49"],
            ["Galicia", "3.796", "139,15"],
            ["País Vasco", "3.775", "167,57"],
            ["Castilla y León", "3.662", "151,41"],
            ["Canarias", "3.143", "138,10"],
            ["Castilla-La Mancha", "2.699", "125,26"],
            ["Región de Murcia", "2.506", "156,07"],
            ["Aragón", "2.091", "151,32"],
            ["Illes Balears", "1.845", "146,43"],
            ["Principado de Asturias", "1.786", "174,83"],
            ["Extremadura", "1.379", "130,67"],
            ["Cantabria", "1.122", "187,92"],
            ["Comunidad Foral de Navarra", "1.057", "153,19"],
            ["La Rioja", "454", "137,78"],
            ["Melilla", "84", "96,67"],
            ["Ceuta", "65", "77,19"],
            ["España", "74.990", "151,22"],
          ],
        },
      },
      {
        heading: "Por sexo y edad",
        paragraphs: ["Son 45.279 mujeres (60,38 %) y 29.711 hombres (39,62 %). El 72,2 % tiene menos de 45 años."],
        table: {
          columns: ["Edad", "Colegiados"],
          rows: [
            ["Menos de 35 años", "30.819"],
            ["De 35 a 44", "23.353"],
            ["De 45 a 54", "16.249"],
            ["De 55 a 64", "3.246"],
            ["De 65 a 69", "505"],
            ["70 o más", "818"],
          ],
        },
      },
      {
        heading: "Qué no dicen estas cifras",
        bullets: [
          "Cuántos ejercen: la estadística cuenta personas colegiadas.",
          "Cuántos trabajan en la sanidad pública, en una clínica privada o por cuenta propia.",
          "Dónde trabaja cada uno: el reparto es por colegio de inscripción.",
        ],
        paragraphs: ["Si vas a empezar a ejercer, mira la guía sobre [colegiación](/es/colegiacion-fisioterapeuta-obligatoria)."],
      },
    ],
    faq: [
      {
        q: "¿Qué comunidad tiene más fisioterapeutas por habitante?",
        a: "En los datos de 2025, la Comunidad de Madrid, con 192,32 colegiados por cada 100.000 habitantes, seguida de Cantabria con 187,92.",
      },
      {
        q: "¿Cada cuánto se actualiza la cifra?",
        a: "El INE publica la estadística de profesionales sanitarios colegiados una vez al año. Los datos de 2025 se publicaron el 27 de mayo de 2026.",
      },
    ],
    sources: [
      { label: "INE: profesionales sanitarios colegiados 2025 (nota de prensa)", url: "https://ine.es/dyngs/Prensa/es/EPSC2025.htm" },
      { label: "INE: fisioterapeutas por comunidad y provincia de colegiación, edad y sexo (tabla 79802)", url: "https://www.ine.es/jaxi/Tabla.htm?tpx=79802" },
      { label: "INE: tasas de fisioterapeutas por 100.000 habitantes (tabla 79806)", url: "https://www.ine.es/jaxi/Tabla.htm?tpx=79806" },
    ],
  },
];

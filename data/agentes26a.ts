export type AgentSource = {
  title: string;
  rawModule: string;
  release: string;
  description: string;
  link: string;
};

export const AGENTS_SOURCE: AgentSource[] = [
  {
    "title": "Agente de gastos: finalización de gastos de empleados y mejoras de cumplimiento",
    "rawModule": "ERP - Finanzas: Agentes ERP",
    "release": "26A",
    "description": "Con Touchless Expenses, los empleados pueden capturar fácilmente los detalles del proyecto, mantenerse dentro de los límites de gasto diario mediante la aplicación de políticas, resolver duplicados con un proceso guiado de fusión de dos elementos y gestionar las obligaciones de las tarjetas corporativas con controles de antigüedad y disputas. Estas capacidades mejoradas...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/erp/26a/fins26a/26A-fin-wn-f43352.htm"
  },
  {
    "title": "Agente de contabilidad para una experiencia de contabilidad general basada en inteligencia artificial",
    "rawModule": "ERP - Finanzas: Agentes ERP",
    "release": "26A",
    "description": "Supervise de forma proactiva saldos, diarios y transacciones para optimizar las operaciones financieras utilizando el Agente de contabilidad. Con monitoreo asistido rápidamente, Ledger Agent proporciona información y explicaciones claras generadas por IA sobre los datos de Ledger y Subledger, presentándolos a los contadores en...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/erp/26a/fins26a/26A-fin-wn-f44033.htm"
  },
  {
    "title": "Agente de Cuentas por Pagar para la Ingestión, Cumplimiento y Control de Facturas",
    "rawModule": "ERP - Finanzas: Agentes ERP",
    "release": "26A",
    "description": "El Agente de Cuentas por Pagar ofrece automatización y mejores prácticas en todo el ciclo de vida de la factura, lo que permite un procesamiento casi sin contacto. Al reducir el esfuerzo manual, las organizaciones reducen los errores, mejoran la eficiencia y permiten que los equipos se concentren en actividades estratégicas. Con el tiempo, las cuentas por pagar pasan de...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/erp/26a/fins26a/26A-fin-wn-f44034.htm"
  },
  {
    "title": "Agente de Pagos para Opciones de Pago, Ofertas y Ejecución",
    "rawModule": "ERP - Finanzas: Agentes ERP",
    "release": "26A",
    "description": "El Agente de Pagos de Oracle transforma el proceso de pagos de centrarse únicamente en pagar a los proveedores a utilizar la información de pago pendiente para evaluar las opciones de pago y los beneficios a la luz de los objetivos de capital de trabajo. El agente trabaja con los usuarios para gestionar y optimizar el proceso de pago...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/erp/26a/fins26a/26A-fin-wn-f44035.htm"
  },
  {
    "title": "Los agentes de IA promueven la comprensión del riesgo de los procesos comerciales",
    "rawModule": "ERP - Gestión de Riesgos",
    "release": "26A",
    "description": "Cuatro agentes de IA de Assurance Advisor aprovechan los informes instantáneos de riesgo y seguridad para proporcionar información valiosa a los propietarios de procesos sobre el riesgo en sus procesos comerciales. Estos agentes incluyen el asesor de aseguramiento de fuente para liquidar, el asesor de aseguramiento de pedidos para cobrar, el asesor de aseguramiento de registro para informar...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/erp/26a/risk26a/26A-risk-wn-f42325.htm"
  },
  {
    "title": "Carga de documentos de política habilitada en agentes de IA de licencia y ausencia",
    "rawModule": "HCM - Gestión de ausencias",
    "release": "26A",
    "description": "Puede utilizar la herramienta Lookup_leave_and_absence_policies ahora incluida en Agentes de IA: agente de IA del analista de licencias y ausencias para empleados y agente de IA del analista de licencias y ausencias (Mi equipo) para gerentes para cargar su política y otros documentos relevantes. Puede obtener respuestas a la política...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/amg-26a/26A-absence-mgmt-wn-f43347.htm"
  },
  {
    "title": "Asistente de tiempo libre - Agente de IA",
    "rawModule": "HCM - Gestión de ausencias",
    "release": "26A",
    "description": "El Asistente de tiempo libre es su asistente digital impulsado por IA que le ayuda a registrar ausencias, principalmente vacaciones o bajas por enfermedad, utilizando la interfaz de chat de IA en lugar de navegar a la tarea Agregar ausencia en la aplicación.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/amg-26a/26A-absence-mgmt-wn-f43346.htm"
  },
  {
    "title": "Comparación salarial entre pares Introducción en My Team Compensation Advisor",
    "rawModule": "HCM - Compensación",
    "release": "26A",
    "description": "Vea cómo se comparan los salarios de los miembros de su equipo con roles similares en la empresa utilizando el agente de IA My Team Compensation Advisor. Con este agente, puede comparar el salario anual a tiempo completo de cada reportado con el de un grupo de pares según el grado, el empleador legal y la moneda del salario.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/comp-26a/26A-compensation-wn-f41768.htm"
  },
  {
    "title": "Agente de IA para el cargador de datos HCM",
    "rawModule": "HCM - HCM común",
    "release": "26A",
    "description": "Esta mejora presenta un equipo de agentes de IA preconfigurado para HCM Data Loader (HDL) llamado Data Loader Advisor que puede integrar en la página Importar y cargar datos de Redwood. El equipo de agentes de IA proporciona herramientas para documentos y herramientas para objetos comerciales, lo que le permite acceder a publicaciones...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hcom-26a/26A-hcm-common-wn-f42003.htm"
  },
  {
    "title": "Autoservicio para empleados con asistencia de IA",
    "rawModule": "HCM - HCM común",
    "release": "26A",
    "description": "El agente de Employee Concierge actúa como el único punto de entrada para los empleados que buscan ayuda con diversos aspectos de su empleo, incluida la compensación, los beneficios, los permisos y ausencias y la nómina.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hcom-26a/26A-hcm-common-wn-f42388.htm"
  },
  {
    "title": "Gestión de equipos con asistencia de IA",
    "rawModule": "HCM - HCM común",
    "release": "26A",
    "description": "El agente Manager Concierge actúa como el único punto de entrada para los gerentes que buscan ayuda con la gestión del equipo. Brinda soporte para consultas relacionadas con compensaciones, licencias y ausencias, gestión de talentos y detalles laborales de los miembros de su equipo.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hcom-26a/26A-hcm-common-wn-f42389.htm"
  },
  {
    "title": "Analice la composición del equipo con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El Agente Analista del Equipo de Empleo es un asistente conversacional que ayuda a los gerentes y especialistas de RR.HH. a comprender rápidamente la estructura y distribución de sus equipos. Proporciona información rápida y en lenguaje natural sin necesidad de que los usuarios naveguen por varias páginas de la interfaz de usuario o creen repositorios...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41354.htm"
  },
  {
    "title": "Analice las estructuras de la fuerza laboral con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "Workforce Structures Insight Analyst es su asistente predefinido con tecnología de inteligencia artificial para brindarle una descripción general completa de las estructuras de la fuerza laboral de su organización. El Asistente actúa como un compañero inteligente que ayuda a facilitar el proceso de visualización y comparación de la fuerza laboral...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41343.htm"
  },
  {
    "title": "Cambie las horas de trabajo con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El agente asesor de cambios de horas de trabajo es un asistente conversacional diseñado para ayudar a los gerentes y especialistas de recursos humanos a actualizar las horas de trabajo asignadas de un empleado a través de una interacción guiada, eficiente y consciente de las políticas. En lugar de realizar múltiples pasos manuales en diferentes...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41355.htm"
  },
  {
    "title": "Cree trabajos con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "Jobs Assistant es su asistente predefinido con tecnología de inteligencia artificial para agilizar el proceso de creación de empleo. El Asistente actúa como un compañero inteligente que ayuda a que el proceso de creación de empleo sea más rápido y eficiente en general.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41342.htm"
  },
  {
    "title": "Gestione viajes con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "Journeys Assistant es su asistente digital impulsado por inteligencia artificial para administrar, rastrear y responder consultas relacionadas con viajes y tareas de viaje, brindando a los usuarios soporte rápido e inteligente.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41413.htm"
  },
  {
    "title": "Administre registros de documentos propios con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El Asistente de gestión de registros de documentos es su asistente con tecnología de inteligencia artificial diseñado para agilizar la creación, organización y recuperación de registros de documentos de manera rápida y precisa. Aprovechando las tecnologías avanzadas de modelos de lenguaje grande (LLM), el asistente comprende el contexto de...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41384.htm"
  },
  {
    "title": "Recuperar contactos de representantes con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El Agente Representante es su asistente impulsado por IA diseñado para agilizar la recuperación de los contactos representativos del propio usuario de forma rápida y precisa. Entiende el contexto del usuario de autoservicio y responde con los representantes relevantes del usuario. Desarrollado por Ora...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f42679.htm"
  },
  {
    "title": "Actualice el estado civil de los empleados con asistencia de IA",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El Asistente personal de información legislativa - Agente AI permite a los empleados actualizar su estado civil. Construido sobre el marco AI Agent de Oracle y impulsado por modelos de lenguaje grande (LLM) avanzados, el agente interpreta preguntas en lenguaje natural y ofrece información precisa basada en roles...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41795.htm"
  },
  {
    "title": "Ver información personal de los empleados con asistencia de IA: mejoras",
    "rawModule": "HCM - Recursos Humanos",
    "release": "26A",
    "description": "El Asistente de información personal es su asistente digital impulsado por inteligencia artificial que responde de manera experta preguntas sobre información personal. El Asistente de información personal facilita que los empleados verifiquen la información personal, todo dentro de una experiencia de conversación segura. B...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/hure-26a/26A-hr-wn-f41796.htm"
  },
  {
    "title": "Asesor de búsqueda inteligente del catálogo de aprendizaje",
    "rawModule": "HCM - Aprendizaje y Desarrollo",
    "release": "26A",
    "description": "Puede utilizar el agente Asesor de búsqueda inteligente del catálogo de aprendizaje de AI para buscar en el catálogo de aprendizaje utilizando preguntas más allá de los simples términos de búsqueda y obtener resultados enfocados y de mayor calidad. Los resultados son semánticamente relevantes para sus preguntas y términos de búsqueda, y tienen en cuenta quién...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/lear-26a/26A-learning-wn-f42538.htm"
  },
  {
    "title": "Administrador de nómina Solución de problemas del agente AI",
    "rawModule": "HCM - Nómina",
    "release": "26A",
    "description": "Payroll Run Analyst es un asistente con tecnología de inteligencia artificial diseñado para administradores de nómina. Cuando se activa en la página Resultados de nómina, le ayuda a validar los resultados de nómina de un empleado, como por ejemplo, revisar y validar el estado de ganancias. Aprovecha el AI Agent de Oracle para...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/payr-26a/26A-payroll-wn-f40762.htm"
  },
  {
    "title": "Mejoras del entrenador profesional",
    "rawModule": "HCM - Reclutamiento",
    "release": "26A",
    "description": "Career Coach ahora utiliza el modelo Supervisor que consolida a todos los agentes bajo un mismo paraguas, agilizando el intercambio de información y eliminando redundancias. El agente ahora está preconfigurado y es ejecutable, lo que elimina la necesidad de crear agentes a partir de plantillas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/recr-26a/26A-recruiting-wn-f41437.htm"
  },
  {
    "title": "Mejora del asesor de selección de solicitantes de empleo: autenticidad del candidato",
    "rawModule": "HCM - Reclutamiento",
    "release": "26A",
    "description": "La plantilla del agente de selección de solicitantes de empleo se ha actualizado para utilizar una verificación de autenticidad basada en IA que analiza los perfiles de los candidatos y ofrece puntuaciones de confianza.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/recr-26a/26A-recruiting-wn-f41600.htm"
  },
  {
    "title": "Experiencia Redwood: AI Agent Studio para el flujo de creación de ofertas de trabajo",
    "rawModule": "HCM - Reclutamiento",
    "release": "26A",
    "description": "Aproveche el nuevo Agente de creación de ofertas de trabajo disponible en AI Agent Studio para ayudarlo a crear una oferta de trabajo en Redwood.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/recr-26a/26A-recruiting-wn-f40644.htm"
  },
  {
    "title": "Experiencia Redwood: AI Agent Studio para el flujo de creación de solicitudes de empleo",
    "rawModule": "HCM - Reclutamiento",
    "release": "26A",
    "description": "Aproveche el nuevo Agente de creación de solicitudes de empleo disponible en AI Agent Studio para ayudarlo a crear una solicitud de empleo en Redwood.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/recr-26a/26A-recruiting-wn-f40278.htm"
  },
  {
    "title": "Redwood: Agente asistente de objetivos de empleados",
    "rawModule": "HCM - Gestión del Talento",
    "release": "26A",
    "description": "El Asistente de objetivos de empleado es su asistente digital impulsado por inteligencia artificial que lo ayudará a administrar sus objetivos de desempeño y desarrollo. Este asistente digital le permite realizar estas tareas a través de una interfaz segura y conversacional:",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/tama-26a/26A-talent-mgmt-wn-f42371.htm"
  },
  {
    "title": "Redwood: Agente asistente de evaluación del desempeño del gerente",
    "rawModule": "HCM - Gestión del Talento",
    "release": "26A",
    "description": "El agente asistente de evaluación del desempeño del gerente es un asistente digital impulsado por inteligencia artificial que lo ayudará a ver el desempeño de su equipo. Este asistente digital le permite ver información de rendimiento a través de una interfaz segura y conversacional.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/hcm/26a/tama-26a/26A-talent-mgmt-wn-f42849.htm"
  },
  {
    "title": "Asesor de cuentas de IA para Oracle Sales Cloud",
    "rawModule": "Ventas: núcleo común de automatización de ventas",
    "release": "26A",
    "description": "Bienvenido a la página de actualizaciones de preparación, donde puede mantenerse informado sobre nuestras últimas funciones, mejoras y anuncios. Si está buscando actualizaciones anteriores, utilice la lista desplegable para navegar cómodamente entre estas páginas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/scdm-26a/26A-cdm-wn-f41628.htm"
  },
  {
    "title": "Un administrador puede crear una acción global para mostrar el equipo de agentes en un cajón.",
    "rawModule": "Ventas: núcleo común de automatización de ventas",
    "release": "26A",
    "description": "Un administrador puede crear un equipo de agentes de IA y utilizar la acción global para mostrarlo en un cajón. Esta acción se puede mostrar en la página Lista del Panel de ventas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/scdm-26a/26A-cdm-wn-f41158.htm"
  },
  {
    "title": "Documento de producto de ventas: una herramienta RAG de agente de IA",
    "rawModule": "Ventas - Automatización de la fuerza de ventas",
    "release": "26A",
    "description": "Documentos de productos de ventas: es un tipo de documento de herramienta de agente (es decir, RAG) que se incluye en Oracle AI Agent Studio. Los administradores pueden cargar material de ventas seleccionado (catálogo de ventas, dependencias de productos, lista de precios, hojas de datos de productos, por qué comprar, historias de éxito de clientes, etc. en formato PDF)...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/sfau-26a/26A-sf-automation-wn-f41898.htm"
  },
  {
    "title": "Asesor de Investigación de Créditos de Compensación de Incentivos",
    "rawModule": "Ventas - Gestión del rendimiento de ventas",
    "release": "26A",
    "description": "Solucione fácilmente problemas de crédito para los participantes de compensación de incentivos mediante el uso de agentes de IA. Descubra fácilmente por qué un participante no recibió crédito por una oferta específica haciéndole la pregunta al agente en lenguaje natural y pídale que le proporcione el motivo, sin tener...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/salm-26a/26A-spm-wn-f41856.htm"
  },
  {
    "title": "Asistente de investigación de disputas sobre incentivos",
    "rawModule": "Ventas - Gestión del rendimiento de ventas",
    "release": "26A",
    "description": "Utiliza agentes de IA generativa para automatizar el lento proceso de investigación de preguntas y disputas de los beneficiarios. Al recuperar de forma inteligente datos del plan, registros de transacciones y documentos relevantes, el Agente permite a los equipos de compensación resolver problemas de compensación rápidamente y de acuerdo...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/salm-26a/26A-spm-wn-f41561.htm"
  },
  {
    "title": "Asistente del remitente del proceso de incentivos",
    "rawModule": "Ventas - Gestión del rendimiento de ventas",
    "release": "26A",
    "description": "Envíe procesos de compensación de incentivos fácilmente utilizando agentes de IA generativa. Envíe fácilmente procesos como ejecutar asignaciones de participantes, implementar planes de compensación, implementar reglas de asignación de participantes, clasificar créditos, implementar reglas de clasificación, implementar reglas de crédito, enviar cálculos...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/sales/26a/salm-26a/26A-spm-wn-f41855.htm"
  },
  {
    "title": "Agente de IA: Asistente de tareas de inventario",
    "rawModule": "SCM - Gestión avanzada de inventario",
    "release": "26A",
    "description": "Cuando las operaciones se ejecutan a plena capacidad en varios turnos con un flujo aparentemente constante de tareas, asignar manualmente cada nueva tarea puede llevar mucho tiempo para usted y otros gerentes. Como resultado, puede decidir depender simplemente de que los usuarios autoasignen tareas a medida que surjan...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41422.htm"
  },
  {
    "title": "Agente de IA: Procesador de mensajes B2B: analice tipos de documentos adicionales",
    "rawModule": "SCM: mensajería de colaboración",
    "release": "26A",
    "description": "Puede utilizar el agente de IA del procesador de mensajes B2B para recuperar detalles de mensajes para tipos de documentos adicionales, como aviso de envío anticipado, factura, acuse de recibo de factura, aviso de recibo y documentos de factura de Brasil. El agente brinda información como la referencia del socio comercial...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/order26a/26A-order-mgmt-wn-f42054.htm"
  },
  {
    "title": "Agente de IA: Asistente de expresión de medidas de planificación",
    "rawModule": "SCM - Gestión de la demanda",
    "release": "26A",
    "description": "Implemente un agente de IA a través de AI Agent Studio para traducir los requisitos comerciales proporcionados en lenguaje natural en expresiones de medida sintácticamente correctas para Oracle Fusion Cloud Supply Chain Planning. El agente de IA aprovecha el conocimiento integral de la sintaxis para medir...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/demand26a/26A-demand-wn-f41463.htm"
  },
  {
    "title": "Agente de IA: Asesor de análisis de recuento de ciclos",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Los recuentos cíclicos sirven como una forma clave de garantizar que la cantidad física disponible coincida con la cantidad disponible reflejada en Oracle Fusion Cloud Inventory Management. Proporcionan información sobre si las transacciones se registran con precisión, si hay casos de robo o si...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41416.htm"
  },
  {
    "title": "Agente de IA: Asistente de procesamiento de cumplimiento: use lógica adicional de recolección y envío",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "El agente de IA del Asistente de procesamiento de cumplimiento se ha mejorado para brindarle más control sobre qué material se selecciona y envía. Con esta actualización, ahora puede realizar pedidos de recogida exprés sin reservas detalladas. El agente sugiere un subinventario basado en valores predeterminados o disponibilidad de artículos...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41433.htm"
  },
  {
    "title": "Agente de IA: Asesor de antigüedad de inventario",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "El inventario de existencias muertas o de movimiento lento puede afectar negativamente a una empresa al aumentar los costos de almacenamiento, crear oportunidades perdidas y provocar pérdidas financieras debido a la falta de espacio para artículos de alta demanda. Para minimizar estos efectos, las empresas deben revisar periódicamente el pe...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41414.htm"
  },
  {
    "title": "Agente de IA: Asistente de reserva de inventario",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "En industrias de cumplimiento rápido y justo a tiempo, administrar eficientemente las reservas de pedidos es esencial para satisfacer la demanda y garantizar la satisfacción del cliente. Los administradores de pedidos necesitan la flexibilidad para crear y actualizar reservas rápidamente a medida que cambian las circunstancias o cuando los clientes...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41415.htm"
  },
  {
    "title": "Agente de IA: Asesor de estimación de costos de destino",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Estimar con precisión los costos de entrega antes del abastecimiento ha requerido tradicionalmente un análisis manual de datos históricos y componentes de costos, lo que a menudo genera retrasos e inconsistencias en la planificación de adquisiciones. Los usuarios carecían de una herramienta inteligente basada en datos para pronosticar los costos de aterrizaje esperados...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f42412.htm"
  },
  {
    "title": "Agente de IA: Asesor de estimación de costos de órdenes de trabajo de mantenimiento",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Puede utilizar el agente de IA de estimación de costos de órdenes de trabajo de mantenimiento para estimar instantáneamente el costo de una orden de trabajo de mantenimiento antes de su ejecución o procesamiento de costos. Al ingresar un número de orden de trabajo, puede ver un desglose estimado de los costos de material, mano de obra y equipo...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f42399.htm"
  },
  {
    "title": "Agente de IA: recuerda al asistente de curación",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Ahora puede cargar cartas de retirada de proveedores en formato PDF directamente desde la interfaz de usuario y dejar que el agente de IA las convierta automáticamente en avisos de retirada. En lugar de leer archivos PDF manualmente e ingresar datos, simplemente cargue una carta de proveedor en PDF. Esto desencadena un proceso programado...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41608.htm"
  },
  {
    "title": "Agente AI: Asistente de creación de recibos",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Para recibir envíos entrantes de manera rápida y eficiente, es fundamental mantener las operaciones de su almacén o almacén funcionando sin problemas, y es una forma rápida de crear un recibo sin ingresar información manualmente en la aplicación. Por ejemplo, pides algunos artículos promocionales que...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41429.htm"
  },
  {
    "title": "Agente de IA: Asesor de ubicación de existencias",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Las imprecisiones del inventario son un desafío común en los almacenes y almacenes. Cuando los registros de inventario son incorrectos, los operadores del almacén dedican tiempo y esfuerzo adicionales a ubicar el stock en ubicaciones alternativas. Esto a menudo significa que tienen que dejar lo que están haciendo y comenzar a investigar...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f41424.htm"
  },
  {
    "title": "Agente de IA: Asistente de acumulación de proveedores",
    "rawModule": "SCM - Gestión de inventario",
    "release": "26A",
    "description": "Al cierre del período, los usuarios suelen pasar horas revisando y liquidando manualmente las acumulaciones de recibos, comparando cada uno con la política y verificando detalles en múltiples pantallas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/inv26a/26A-inventory-wn-f42406.htm"
  },
  {
    "title": "Agente de IA: Asesor de piezas de servicio",
    "rawModule": "SCM-Mantenimiento",
    "release": "26A",
    "description": "El agente Service Part Advisor aprovecha las recomendaciones basadas en IA para ayudarle a solicitar las piezas correctas. El agente de IA analiza el uso histórico de piezas a partir de solicitudes de servicio resueltas y órdenes de trabajo para sugerir los requisitos de piezas más adecuados.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/maint26a/26A-maintenance-wn-f39376.htm"
  },
  {
    "title": "Agente de IA: Asistente de asignación de operaciones",
    "rawModule": "SCM - Fabricación",
    "release": "26A",
    "description": "El Asistente de Asignación de Operaciones recomienda la asignación y reasignación de operaciones de órdenes de trabajo en un centro de trabajo durante el turno para garantizar el cumplimiento del cronograma, aumentar la productividad y mitigar el impacto de interrupciones no planificadas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/mfg26a/26A-mfg-wn-f41690.htm"
  },
  {
    "title": "Agente de IA: Asistente de envío de procesamiento externo",
    "rawModule": "SCM - Fabricación",
    "release": "26A",
    "description": "Las empresas que operan en industrias reguladas que subcontratan operaciones de fabricación generalmente retienen el control sobre los componentes y los envían junto con los ensamblajes parcialmente terminados a sus proveedores.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/mfg26a/26A-mfg-wn-f41738.htm"
  },
  {
    "title": "Agente de IA: asistencia de sincronización de órdenes de trabajo",
    "rawModule": "SCM - Fabricación",
    "release": "26A",
    "description": "Utilice un agente de IA para analizar el impacto de realizar cambios en la definición de trabajo e implementar estos cambios en órdenes de trabajo publicadas y no publicadas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/mfg26a/26A-mfg-wn-f41723.htm"
  },
  {
    "title": "Agente de IA: diagnosticar reglas del configurador",
    "rawModule": "SCM - Gestión de pedidos",
    "release": "26A",
    "description": "Utilice un agente de IA para automatizar la forma de diagnosticar y solucionar problemas de las reglas del configurador. El agente prueba sistemáticamente cada regla de su modelo, identifica reglas y escenarios que podrían causar comportamientos contradictorios o conflictivos y luego le permite saber cuáles necesitan su atención. Usar...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/order26a/26A-order-mgmt-wn-f42435.htm"
  },
  {
    "title": "Agente de IA: Asistente de excepciones de pedidos: mejore las respuestas, extensiones, excepciones y recuperación",
    "rawModule": "SCM - Gestión de pedidos",
    "release": "26A",
    "description": "Puede utilizar el Asistente de excepción de pedidos a partir de la actualización 25D. Ahora puedes usarlo para hacer más. Procesar respuestas no procesadas de envío y recepción. Obtenga más sugerencias para optimizar las extensiones de gestión de pedidos, cerrar pedidos, limpiar datos suplementarios y reso...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/order26a/26A-order-mgmt-wn-f42918.htm"
  },
  {
    "title": "Agente AI: Convertidor de órdenes de compra a órdenes de venta",
    "rawModule": "SCM - Gestión de pedidos",
    "release": "26A",
    "description": "Utilice un agente de IA en Oracle Order Management para convertir automáticamente una orden de compra de un archivo PDF en una orden de venta. El agente tomará los archivos PDF que cargue y que contengan sus órdenes de compra y los convertirá en órdenes de venta.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/order26a/26A-order-mgmt-wn-f41786.htm"
  },
  {
    "title": "Agente de IA: Asistente de abastecimiento autónomo",
    "rawModule": "SCM - Adquisiciones",
    "release": "26A",
    "description": "Utilice agentes de IA para automatizar el proceso de abastecimiento desde la creación hasta la adjudicación de negociaciones de gran volumen y de menor costo, lo que reduce el esfuerzo del comprador y al mismo tiempo mantiene el cumplimiento de las políticas y los resultados competitivos. Las nuevas plantillas de Agentic AI en AI Agent Studio aceleran el proceso de origen a pago...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/proc26a/26A-procurement-wn-f41767.htm"
  },
  {
    "title": "Agente AI: Asistente de resolución de errores de precios de compra externos",
    "rawModule": "SCM - Adquisiciones",
    "release": "26A",
    "description": "Utilice el Asistente de resolución de errores de precios de compra externos para revisar y resumir los errores que encuentre al importar precios de compra externos desde aplicaciones externas. También puede sugerir soluciones para los errores y guiarlo sobre cómo solucionarlos.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/proc26a/26A-procurement-wn-f41864.htm"
  },
  {
    "title": "Agente de IA: Asesor de Producto 360: obtenga respuestas concisas para las consultas de los usuarios",
    "rawModule": "SCM - Gestión del ciclo de vida del producto",
    "release": "26A",
    "description": "El agente de Product 360 Advisor ahora puede responder a consultas de seguimiento basadas en los resultados de su asesor de productos, alineándose con sus preferencias y permitiendo conversaciones dinámicas y bidireccionales. Puede realizar consultas específicas desde la página de artículos y obtener una respuesta clara y concisa directamente...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/plm26a/26A-plm-wn-f41960.htm"
  },
  {
    "title": "Agente de IA: Asesor de comparación de productos: responda preguntas de seguimiento",
    "rawModule": "SCM - Gestión del ciclo de vida del producto",
    "release": "26A",
    "description": "El agente del Asesor de comparación de productos ahora puede responder consultas de seguimiento sobre los resultados de las comparaciones de productos y ayudarlo a tomar decisiones informadas alineadas con sus preferencias.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/plm26a/26A-plm-wn-f41963.htm"
  },
  {
    "title": "Agente de IA: utilice el asistente de reemplazo de componentes mejorado",
    "rawModule": "SCM - Gestión del ciclo de vida del producto",
    "release": "26A",
    "description": "Ahora puede utilizar el Asistente de reemplazo de componentes mejorado, un agente de inteligencia artificial que puede identificar el artículo según el número de pieza del fabricante (MPN) compartido por el fabricante. Este elemento interno se utiliza para realizar una búsqueda de componentes en todas las estructuras afectadas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/plm26a/26A-plm-wn-f42907.htm"
  },
  {
    "title": "Agente de IA: Asistente del ciclo de planificación",
    "rawModule": "SCM - Planificación de ventas y operaciones",
    "release": "26A",
    "description": "El Asistente del ciclo de planificación ayuda a los participantes en la planificación de ventas y operaciones a gestionar las tareas del ciclo de planificación directamente dentro del espacio de trabajo de Planificación de la cadena de suministro de Redwood. Los usuarios pueden recuperar, revisar y actualizar tareas sin cambiar entre paneles o áreas de trabajo. El agente habilita...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/sop26a/26A-sales-ops-wn-f41451.htm"
  },
  {
    "title": "Agente AI: Asistente de liberación de órdenes de planificación",
    "rawModule": "SCM - Planificación de suministro",
    "release": "26A",
    "description": "Utilice un agente de IA de flujo de trabajo en Oracle AI Agent Studio llamado Asistente de liberación de pedidos de planificación para ayudar a gestionar los pedidos planificados desde Oracle Supply Planning. En lugar de revisar manualmente cada pedido, utilice el agente de IA. El Asistente de liberación de pedidos aplica las reglas comerciales que le interesan...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/scm/26a/scp26a/26A-sc-planning-wn-f41468.htm"
  },
  {
    "title": "Agente de IA: Asistente de vencimiento de inventario",
    "rawModule": "SCM - Gestión de almacenes",
    "release": "26A",
    "description": "Como novedad en 26A, el agente Asistente de vencimiento de inventario es un poderoso asistente impulsado por inteligencia artificial diseñado para que los supervisores de almacén y administradores de inventario monitoreen y administren proactivamente la vida útil del inventario. Esta herramienta inteligente ayuda a identificar, aislar y asegurar productos controlados por lotes que...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/logistics/26a/wms26a/26A-wms-wn-f42576.htm"
  },
  {
    "title": "Agente de IA: Asistente de gestión de tareas",
    "rawModule": "SCM - Gestión de almacenes",
    "release": "26A",
    "description": "Oracle WMS ofrece capacidades avanzadas de gestión de tareas a través de agentes de IA integrados en Redwood UI y Redwood Mobile. Ahora presentamos un nuevo Asistente de gestión de tareas (Agente AI) que ayuda con las siguientes acciones:",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/logistics/26a/wms26a/26A-wms-wn-f42822.htm"
  },
  {
    "title": "Agente de IA: Asesor de investigación de ondas",
    "rawModule": "SCM - Gestión de almacenes",
    "release": "26A",
    "description": "El agente AI Wave Research Advisor es una solución inteligente y automatizada diseñada para simplificar y mejorar la revisión de las oleadas del almacén. Al analizar datos de registros de ondas, métricas y entidades relacionadas, el agente ofrece información consolidada e inmediata sin necesidad de uso...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/logistics/26a/wms26a/26A-wms-wn-f42424.htm"
  },
  {
    "title": "Historial de chat en el portal DCS",
    "rawModule": "Servicio - Atención al cliente digital",
    "release": "26A",
    "description": "Esta característica 26A permite mostrar el historial de chat en el portal. El usuario final autenticado puede acceder al historial de chat desde la barra lateral de navegación y ver una lista de interacciones de chat anteriores. Al hacer clic en una interacción de chat, puede ver la transcripción completa y descargar archivos adjuntos. Esta funda...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bdcs-26a/26A-b2b-dcs--wn-f41038.htm"
  },
  {
    "title": "Utilice la mesa de ayuda Obtenga asistencia de IA para los empleados",
    "rawModule": "Servicio - Mesa de ayuda",
    "release": "26A",
    "description": "La interfaz de usuario de los empleados de My Help ahora incluye una opción para Gen AI Assistance que brinda a los empleados la oportunidad de tener una sesión de conversación de preguntas y respuestas con un agente de AI.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/shde-26a/26A-helpdesk-wn-f41717.htm"
  },
  {
    "title": "Agente de IA: KM - Respuesta a preguntas",
    "rawModule": "Servicio - Gestión del Conocimiento",
    "release": "26A",
    "description": "Este agente está diseñado para generar respuestas basadas en el conocimiento de su empresa en la variedad más amplia posible de circunstancias. Devolvemos texto sin formato con una longitud moderada, lo que lo hace adecuado para su uso en una amplia variedad de lugares y circunstancias, desde preguntas y respuestas...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bbkm-26a/26A-b2b-km-wn-f41873.htm"
  },
  {
    "title": "Escuche los eventos del ciclo de vida del artículo en Knowledge Authoring",
    "rawModule": "Servicio - Gestión del Conocimiento",
    "release": "26A",
    "description": "A medida que sus autores trabajan en artículos de conocimiento, puede activar código para hacer cosas como activar un agente de IA o escribir datos en otro sistema/objeto. Casi cualquier acción manual que un autor complete en un artículo de conocimientos durante la creación ahora activará un evento que le dará acceso a la información...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bbkm-26a/26A-b2b-km-wn-f41506.htm"
  },
  {
    "title": "Marcar automáticamente correos electrónicos devueltos o correos electrónicos fuera de la oficina para solicitudes de servicio",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "El agente controlador de mensajes de correo electrónico entrantes del servicio impulsado por IA detecta respuestas devueltas y fuera de la oficina (OOO), actualizando la solicitud de servicio (SR) principal para notificar a los representantes de servicio al cliente sobre fallas en la entrega o falta de disponibilidad del cliente.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f42009.htm"
  },
  {
    "title": "Mejoras al Asistente de creación de solicitudes de servicio",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "El Asistente de creación de solicitudes de servicio se ha mejorado para generar borradores de solicitudes de servicio más completos y precisos a partir de entradas no estructuradas, como mensajes cortos o transcripciones de chat. El asistente ahora identifica e incluye automáticamente detalles del Producto y Categoría, reescribe...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f42529.htm"
  },
  {
    "title": "Función global para la integración de agentes de IA en Oracle Fusion Service",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "Ahora puede iniciar UI de agente personalizadas, creadas con Oracle AI Agent Studio, directamente desde Fusion Service. Esta nueva extensibilidad permite a los implementadores del sistema integrar agentes impulsados ​​por IA en el área de trabajo del Centro de servicio. Sus agentes personalizados pueden automatizar los flujos de trabajo, ayudar con la recuperación de conocimientos...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f41784.htm"
  },
  {
    "title": "Proporcione encuestas sobre el centro de servicio y la mesa de ayuda a través de agentes de IA conversacionales",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "Con la IA generativa habilitada para el Centro de servicios de Redwood, los administradores del Centro de servicios y de la mesa de ayuda pueden recopilar comentarios de los usuarios finales sobre el cierre de una Solicitud de servicio, una Solicitud de servicio interna o una Solicitud de servicio de la Mesa de ayuda. Con esta función configurada, un agente en tiempo de ejecución de encuestas puede ser...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f43394.htm"
  },
  {
    "title": "Cree rápidamente encuestas para el centro de servicio y la mesa de ayuda",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "Con la IA generativa habilitada para el Centro de servicios de Redwood, los administradores del Centro de servicios y de la mesa de ayuda pueden crear y actualizar rápidamente encuestas que recopilan comentarios de los usuarios finales. Con esta función configurada, se puede utilizar un agente de creación de encuestas para crear o actualizar encuestas desde una convención...",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f43393.htm"
  },
  {
    "title": "Admite conocimientos relacionados con la IA en Service Express Reports",
    "rawModule": "Servicio - Centro de Servicio",
    "release": "26A",
    "description": "Los indicadores relacionados con la IA en las solicitudes de servicio ahora están disponibles para su uso en los informes de Service Express. Esto permite a los usuarios incluir estas banderas como columnas en informes, aplicar filtros basados ​​en ellas y realizar agregaciones como recuentos, sumas y promedios alrededor de ellas.",
    "link": "https://docs.oracle.com/en/cloud/saas/readiness/service/26a/bsvc-26a/26A-b2b-service-wn-f40618.htm"
  }
];

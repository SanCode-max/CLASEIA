/** Catálogo oficial de cursos (5 ítems). */
export const COURSES = [
  {
    id: "fundamentos-ia",
    title: "Fundamentos de Inteligencia Artificial",
    emoji: "🧠",
    level: "Principiante",
    duration: "40 horas",
    modules: 6,
    description:
      "Base sólida en IA: historia, agentes, búsqueda, representación del conocimiento, ética y aplicaciones actuales.",
    instructor: "Fabio Alejandro Sastoque Rincón",
    syllabus: [
      {
        title: "Historia y evolución de la IA (1950–hoy)",
        topics: [
          "Hitos históricos y cambios de paradigma",
          "Inviernos de la IA y factores de resurgimiento",
          "Panorama actual de la disciplina",
        ],
      },
      {
        title: "Conceptos clave: agentes inteligentes y entornos",
        topics: [
          "Definición de agente racional",
          "Tipos de entornos y percepción-acción",
          "Medidas de desempeño y racionalidad",
        ],
      },
      {
        title: "Búsqueda: BFS, DFS, A*",
        topics: [
          "Espacio de estados y formulación de problemas",
          "Búsqueda no informada e informada",
          "Propiedades y comparación de algoritmos",
        ],
      },
      {
        title: "Lógica proposicional y representación del conocimiento",
        topics: [
          "Sintaxis y semántica",
          "Inferencia y resolución",
          "Introducción a ontologías y reglas",
        ],
      },
      {
        title: "Ética en IA, sesgos y responsabilidad",
        topics: [
          "Sesgos algorítmicos y datos",
          "Transparencia y equidad",
          "Marcos de gobernanza responsable",
        ],
      },
      {
        title: "Aplicaciones actuales: NLP, visión, robótica",
        topics: [
          "Visión por computador en producción",
          "Modelos de lenguaje y asistentes",
          "Robótica y sistemas embebidos",
        ],
      },
    ],
  },
  {
    id: "intro-ml",
    title: "Introducción a Machine Learning",
    emoji: "📊",
    level: "Principiante–Intermedio",
    duration: "48 horas",
    modules: 6,
    description:
      "Del paradigma clásico al aprendizaje automático: supervisado, no supervisado, refuerzo, datos y evaluación rigurosa.",
    instructor: "Fabio Alejandro Sastoque Rincón",
    syllabus: [
      {
        title: "¿Qué es ML? Diferencia con IA clásica",
        topics: [
          "Aprendizaje inductivo vs diseño de reglas",
          "Datos, etiquetas y generalización",
          "Panorama de enfoques modernos",
        ],
      },
      {
        title: "Aprendizaje supervisado: regresión y clasificación",
        topics: [
          "Regresión lineal y regularización",
          "Clasificadores lineales y probabilísticos",
          "Árboles y ensembles introductorios",
        ],
      },
      {
        title: "Aprendizaje no supervisado: clustering y reducción dimensional",
        topics: [
          "K-means y clustering jerárquico",
          "PCA y visualización",
          "Detección de anomalías",
        ],
      },
      {
        title: "Aprendizaje por refuerzo: fundamentos",
        topics: [
          "MDP y función de valor",
          "Exploración vs explotación",
          "Introducción a Q-learning",
        ],
      },
      {
        title: "Preprocesamiento y feature engineering",
        topics: [
          "Imputación y escalado",
          "Codificación de variables categóricas",
          "Selección de características",
        ],
      },
      {
        title: "Evaluación: métricas, overfitting, validación cruzada",
        topics: [
          "Sesgo vs varianza",
          "Validación cruzada y separación train/val/test",
          "Métricas por tipo de problema",
        ],
      },
    ],
  },
  {
    id: "ml-algoritmos-geneticos",
    title: "Machine Learning y Algoritmos Genéticos",
    emoji: "🧬",
    level: "Intermedio",
    duration: "48 horas",
    modules: 6,
    description:
      "Computación evolutiva para optimización compleja: representación, operadores genéticos, fitness y aplicaciones reales.",
    instructor: "Fabio Alejandro Sastoque Rincón",
    syllabus: [
      {
        title: "Computación evolutiva: inspiración biológica",
        topics: [
          "Evolución como metaheurística",
          "Balance exploración-explotación",
          "Cuándo usar GA frente a otros métodos",
        ],
      },
      {
        title: "Representación de individuos y poblaciones",
        topics: [
          "Codificación binaria y real",
          "Poblaciones diversas y elitismo",
          "Restricciones en el espacio de búsqueda",
        ],
      },
      {
        title: "Operadores: selección, cruce y mutación",
        topics: [
          "Esquemas de selección",
          "Operadores de recombinación",
          "Mutación adaptativa",
        ],
      },
      {
        title: "Función de aptitud (fitness) y criterios de convergencia",
        topics: [
          "Diseño de fitness multiobjetivo",
          "Prematuramente convergencia",
          "Criterios de parada estadísticos",
        ],
      },
      {
        title: "Aplicaciones: optimización, scheduling, diseño de redes",
        topics: [
          "Problemas NP-duros",
          "Planificación y rutas",
          "Neuroevolución introductoria",
        ],
      },
      {
        title: "Comparativa con algoritmos de búsqueda clásicos",
        topics: [
          "GA vs búsqueda local y simulated annealing",
          "Hibridación con gradientes",
          "Estudios de caso",
        ],
      },
    ],
  },
  {
    id: "deep-learning-fundamentos",
    title: "Deep Learning Fundamentos",
    emoji: "⚡",
    level: "Intermedio–Avanzado",
    duration: "60 horas",
    modules: 6,
    description:
      "Redes neuronales profundas de principio a producción: arquitecturas, frameworks, regularización y transfer learning.",
    instructor: "Fabio Alejandro Sastoque Rincón",
    syllabus: [
      {
        title: "Redes neuronales artificiales: perceptrón y MLP",
        topics: [
          "Activaciones y función de pérdida",
          "Capas densas y representaciones latentes",
          "Inicialización y normalización de entradas",
        ],
      },
      {
        title: "Backpropagation y descenso del gradiente",
        topics: [
          "Cadena y grafos de cómputo",
          "Optimizadores (SGD, Adam)",
          "Learning rate y schedules",
        ],
      },
      {
        title: "Arquitecturas: Dense, CNN, RNN, LSTM",
        topics: [
          "Convolución y pooling",
          "Secuencias y dependencias temporales",
          "Cuándo usar cada familia",
        ],
      },
      {
        title: "Frameworks: TensorFlow y PyTorch",
        topics: [
          "Tensores y autograd",
          "Entrenamiento en GPU",
          "Checkpoints y experimentación",
        ],
      },
      {
        title: "Regularización: dropout, batch normalization",
        topics: [
          "Augmentación de datos",
          "Early stopping",
          "Generalización en redes profundas",
        ],
      },
      {
        title: "Transfer learning y fine-tuning",
        topics: [
          "Modelos preentrenados",
          "Congelación de capas",
          "Ajuste en dominios cercanos",
        ],
      },
    ],
  },
  {
    id: "aplicaciones-deep-learning",
    title: "Aplicaciones de Deep Learning",
    emoji: "🚀",
    level: "Avanzado",
    duration: "60 horas",
    modules: 6,
    description:
      "Visión, NLP, IA generativa, recomendadores y despliegue; cierra con un proyecto end-to-end.",
    instructor: "Fabio Alejandro Sastoque Rincón",
    syllabus: [
      {
        title: "Visión por computador: detección y segmentación (YOLO, Mask R-CNN)",
        topics: [
          "Objetivos de detección vs clasificación",
          "Arquitecturas modernas de detección",
          "Segmentación semántica e instancia",
        ],
      },
      {
        title: "Procesamiento de lenguaje natural: transformers y BERT",
        topics: [
          "Atención y self-attention",
          "Pretraining y fine-tuning",
          "Evaluación en tareas downstream",
        ],
      },
      {
        title: "IA Generativa: GANs y Diffusion Models",
        topics: [
          "Entrenamiento adversario",
          "Estabilidad y modos colapsados",
          "Diffusion para imagen y texto",
        ],
      },
      {
        title: "Sistemas de recomendación con DL",
        topics: [
          "Filtrado colaborativo profundo",
          "Sesiones y secuencias",
          "Cold start y fairness",
        ],
      },
      {
        title: "Despliegue de modelos: APIs y producción",
        topics: [
          "Empaquetado y versionado",
          "Latencia y monitoreo",
          "Buenas prácticas MLOps introductorias",
        ],
      },
      {
        title: "Proyecto final: pipeline end-to-end",
        topics: [
          "Definición del problema y datos",
          "Entrenamiento y validación",
          "Demo y documentación técnica",
        ],
      },
    ],
  },
];

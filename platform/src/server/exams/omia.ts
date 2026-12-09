import type { Exam } from "./index";

// Template exam covering the 9 modules of https://comi.mx/omia/learn.
// Copy this file to create a new exam; `answer` is the 0-based index of the correct option.
export const omiaExam: Exam = {
  id: "omia-diagnostico",
  title: "Examen diagnóstico OMIA",
  description:
    "Opción múltiple sobre los 9 módulos de la guía de la Olimpiada Mexicana de Inteligencia Artificial.",
  instructions: [
    "El examen tiene un límite de tiempo. El reloj sigue corriendo aunque cierres la pestaña.",
    "Tus respuestas se guardan automáticamente mientras contestas.",
    "Tienes 3 intentos en total por cuenta de Google. Se conserva la calificación más alta.",
    "Al terminar tu último intento podrás ver las respuestas correctas.",
    "Durante el examen se registra tu actividad en esta página: salir de la pestaña o ventana, copiar y pegar, y cambios de respuesta.",
  ],
  timeLimitMin: 75,
  questions: [
    // ── Módulo 1: Orientación ─────────────────────────────────────────
    {
      id: "m1-restart",
      topic: "Orientación",
      prompt:
        "¿Por qué conviene ejecutar «Restart & Run All» antes de entregar un notebook?",
      options: [
        "Porque libera la memoria de la GPU y acelera el entrenamiento.",
        "Porque comprueba que el notebook corre de principio a fin sin depender de estado oculto del kernel.",
        "Porque instala automáticamente las dependencias que faltan.",
        "Porque fija las semillas aleatorias de todas las librerías.",
      ],
      answer: 1,
    },
    {
      id: "m1-pathlib",
      topic: "Orientación",
      prompt:
        "¿Qué ventaja tiene construir rutas con pathlib (por ejemplo Path('datos') / 'train.csv') en lugar de concatenar cadenas?",
      options: [
        "Lee el archivo más rápido.",
        "Comprime automáticamente los archivos grandes.",
        "Usa el separador correcto en cada sistema operativo y evita errores de concatenación.",
        "Descarga el archivo si no existe.",
      ],
      answer: 2,
    },
    // ── Módulo 2: Datos ───────────────────────────────────────────────
    {
      id: "m2-shape-slice",
      topic: "Datos",
      prompt: "Si temperaturas tiene shape (4, 3), ¿qué shape tiene el resultado?",
      code: "temperaturas[:, 2]",
      options: ["(3,)", "(4, 1)", "(4,)", "(1, 3)"],
      answer: 2,
    },
    {
      id: "m2-mean-axis",
      topic: "Datos",
      prompt: "Para X con shape (4, 3), ¿qué shape tiene X.mean(axis=0)?",
      options: ["(3,)", "(4,)", "(4, 3)", "() — un escalar"],
      answer: 0,
    },
    {
      id: "m2-broadcast",
      topic: "Datos",
      prompt:
        "M tiene shape (4, 3) y v tiene shape (4,). ¿Qué ocurre al evaluar M + v en NumPy?",
      options: [
        "Se suma v a cada columna.",
        "Se suma v a cada fila.",
        "Se lanza ValueError: las formas no son compatibles para broadcasting.",
        "NumPy rellena v con ceros hasta tener shape (4, 3).",
      ],
      answer: 2,
    },
    {
      id: "m2-nan-dtype",
      topic: "Datos",
      prompt:
        "Un CSV tiene una columna de enteros con una celda vacía. ¿Qué dtype le asigna pd.read_csv a esa columna?",
      options: ["int64", "float64", "object", "bool"],
      answer: 1,
    },
    {
      id: "m2-isna",
      topic: "Datos",
      prompt: "¿Cuál expresión cuenta correctamente los valores faltantes por columna?",
      options: [
        "(df == float('nan')).sum()",
        "df.count()",
        "df.isna().sum()",
        "df.dropna().sum()",
      ],
      answer: 2,
    },
    {
      id: "m2-scaler-leak",
      topic: "Datos",
      prompt: "¿Cómo se evita la fuga de datos al escalar con StandardScaler?",
      options: [
        "Ajustar (fit) el escalador con todos los datos antes de partirlos.",
        "Ajustar el escalador solo con entrenamiento y usar transform en validación y prueba.",
        "Ajustar un escalador distinto para cada partición.",
        "No escalar la partición de prueba.",
      ],
      answer: 1,
    },
    {
      id: "m2-group-split",
      topic: "Datos",
      prompt:
        "Un dataset tiene varias filas por paciente. ¿Qué herramienta evita que un mismo paciente aparezca en entrenamiento y en prueba?",
      options: [
        "train_test_split con shuffle=True",
        "train_test_split con stratify=y",
        "GroupShuffleSplit con groups=paciente_id",
        "KFold con n_splits=10",
      ],
      answer: 2,
    },
    {
      id: "m2-dot",
      topic: "Datos",
      prompt: "¿Cuánto vale el producto punto de a = [1, 2, 3] y b = [4, 5, 6]?",
      options: ["15", "32", "[4, 10, 18]", "77"],
      answer: 1,
    },
    {
      id: "m2-cond-prob",
      topic: "Datos",
      prompt:
        "De 200 correos, 50 son spam. 40 de los spam y 10 de los no-spam contienen la palabra «gratis». ¿Cuál es P(spam | «gratis»)?",
      options: ["0.25", "0.40", "0.80", "0.20"],
      answer: 2,
    },
    // ── Módulo 3: Aprendizaje supervisado ─────────────────────────────
    {
      id: "m3-dummy",
      topic: "Aprendizaje supervisado",
      prompt:
        "La prueba tiene 235 piezas buenas y 15 defectuosas. ¿Qué accuracy obtiene DummyClassifier(strategy='most_frequent') si la clase mayoritaria es «buena»?",
      options: ["0.500", "0.060", "0.940", "1.000"],
      answer: 2,
    },
    {
      id: "m3-recall",
      topic: "Aprendizaje supervisado",
      prompt:
        "La matriz de confusión de scikit-learn (filas = real, columnas = predicha, orden 0, 1) es la siguiente. ¿Cuál es el recall de la clase 1?",
      code: "[[233,  2],\n [ 10,  5]]",
      options: ["5 / 7 ≈ 0.714", "5 / 15 ≈ 0.333", "238 / 250 = 0.952", "5 / 12 ≈ 0.417"],
      answer: 1,
    },
    {
      id: "m3-auc-baseline",
      topic: "Aprendizaje supervisado",
      prompt:
        "Un modelo asigna la misma probabilidad a todas las muestras. ¿Qué ROC-AUC obtiene?",
      options: ["0.0", "0.5", "1.0", "Igual a su accuracy"],
      answer: 1,
    },
    {
      id: "m3-rmse",
      topic: "Aprendizaje supervisado",
      prompt:
        "Dos modelos de regresión tienen el mismo MAE, pero B tiene un RMSE mucho mayor que A. ¿Qué indica?",
      options: [
        "B comete algunos errores grandes; RMSE castiga más los errores grandes.",
        "B está mejor calibrado.",
        "A sobreajusta.",
        "Hay un error: MAE y RMSE siempre coinciden.",
      ],
      answer: 0,
    },
    {
      id: "m3-lasso",
      topic: "Aprendizaje supervisado",
      prompt: "¿Qué diferencia práctica hay entre Lasso (L1) y Ridge (L2) al aumentar α?",
      options: [
        "Ridge anula coeficientes; Lasso solo los reduce.",
        "Lasso puede volver exactamente cero algunos coeficientes; Ridge los reduce sin anularlos.",
        "Ambos anulan los mismos coeficientes.",
        "Ninguno cambia los coeficientes, solo el intercepto.",
      ],
      answer: 1,
    },
    {
      id: "m3-logreg-c",
      topic: "Aprendizaje supervisado",
      prompt: "En LogisticRegression de scikit-learn, ¿qué efecto tiene disminuir C?",
      options: [
        "Menos regularización.",
        "Más regularización (C es el inverso de la fuerza de penalización).",
        "Cambia el umbral de decisión a C.",
        "Aumenta el número de iteraciones.",
      ],
      answer: 1,
    },
    {
      id: "m3-threshold",
      topic: "Aprendizaje supervisado",
      prompt:
        "Si bajas el umbral de decisión de 0.5 a 0.1 en un clasificador binario, lo usual es que:",
      options: [
        "Suban la precisión y el recall.",
        "Baje el recall y suba la precisión.",
        "Suba (o se mantenga) el recall y baje la precisión.",
        "No cambie nada, porque predict_proba no depende del umbral.",
      ],
      answer: 2,
    },
    {
      id: "m3-cv-pipeline",
      topic: "Aprendizaje supervisado",
      prompt:
        "¿Por qué se mete el escalador dentro de un Pipeline al usar GridSearchCV?",
      options: [
        "Para que el escalador se ajuste solo con los folds de entrenamiento de cada partición y no haya fuga.",
        "Porque GridSearchCV no acepta datos sin escalar.",
        "Para que el modelo entrene más rápido.",
        "Para evitar tener que usar un conjunto de prueba.",
      ],
      answer: 0,
    },
    {
      id: "m3-overfit",
      topic: "Aprendizaje supervisado",
      prompt: "Error de entrenamiento 0.01 y error de validación 0.35. ¿Qué diagnóstico es más probable?",
      options: ["Underfitting", "Overfitting", "Fuga de datos en validación", "Modelo bien ajustado"],
      answer: 1,
    },
    {
      id: "m3-scaling",
      topic: "Aprendizaje supervisado",
      prompt: "¿En cuál de estos modelos el escalado de variables casi no cambia el resultado?",
      options: ["KNeighborsClassifier", "SVC con kernel RBF", "DecisionTreeClassifier", "K-means"],
      answer: 2,
    },
    {
      id: "m3-boosting",
      topic: "Aprendizaje supervisado",
      prompt: "En gradient boosting, ¿qué aprende cada árbol nuevo?",
      options: [
        "Una muestra bootstrap independiente de los árboles anteriores.",
        "Los residuos (el gradiente negativo de la pérdida) del ensemble actual.",
        "Solo las muestras bien clasificadas.",
        "Las mismas etiquetas originales con otra semilla.",
      ],
      answer: 1,
    },
    {
      id: "m3-bagging",
      topic: "Aprendizaje supervisado",
      prompt: "¿Qué reduce principalmente el bagging (por ejemplo, RandomForest)?",
      options: ["El sesgo", "La varianza", "El tiempo de inferencia", "El número de variables"],
      answer: 1,
    },
    // ── Módulo 4: Aprendizaje no supervisado ──────────────────────────
    {
      id: "m4-inertia",
      topic: "Aprendizaje no supervisado",
      prompt: "¿Por qué la inercia de K-means no basta para elegir k?",
      options: [
        "Porque siempre baja (o se mantiene) al aumentar k.",
        "Porque depende de la semilla y nunca se repite.",
        "Porque solo funciona con k = 2.",
        "Porque mide la distancia entre centroides, no entre puntos.",
      ],
      answer: 0,
    },
    {
      id: "m4-silhouette",
      topic: "Aprendizaje no supervisado",
      prompt: "¿En qué rango está el coeficiente de silueta?",
      options: ["0 a 1", "−1 a 1", "0 a ∞", "−∞ a ∞"],
      answer: 1,
    },
    {
      id: "m4-pca-scale",
      topic: "Aprendizaje no supervisado",
      prompt:
        "Con el dataset wine sin escalar, la primera componente de PCA explica 99.8 % de la varianza. ¿Por qué?",
      options: [
        "Porque los datos solo tienen una dimensión real.",
        "Porque una variable con varianza enorme (prolina) domina; hay que estandarizar antes.",
        "Porque PCA siempre concentra casi todo en la primera componente.",
        "Porque hay valores faltantes.",
      ],
      answer: 1,
    },
    {
      id: "m4-dbscan",
      topic: "Aprendizaje no supervisado",
      prompt: "En DBSCAN de scikit-learn, ¿qué significa la etiqueta −1?",
      options: [
        "El primer cluster.",
        "Un punto de ruido que no pertenece a ningún cluster.",
        "Un punto núcleo.",
        "Un error de convergencia.",
      ],
      answer: 1,
    },
    {
      id: "m4-tsne",
      topic: "Aprendizaje no supervisado",
      prompt: "Al leer un gráfico de t-SNE, ¿qué afirmación es correcta?",
      options: [
        "Las distancias entre clusters lejanos son confiables.",
        "El tamaño de cada cluster refleja su varianza real.",
        "Preserva sobre todo vecindarios locales; las distancias globales no deben interpretarse.",
        "Es un método lineal equivalente a PCA.",
      ],
      answer: 2,
    },
    // ── Módulo 5: Redes neuronales ────────────────────────────────────
    {
      id: "m5-grad-accum",
      topic: "Redes neuronales",
      prompt: "¿Por qué se llama optimizer.zero_grad() en cada iteración?",
      options: [
        "Porque backward() acumula (suma) en .grad en lugar de reemplazar.",
        "Para reiniciar los pesos del modelo.",
        "Para bajar la tasa de aprendizaje.",
        "Porque si no, step() no actualiza los pesos.",
      ],
      answer: 0,
    },
    {
      id: "m5-lr",
      topic: "Redes neuronales",
      prompt:
        "Para L(w) = (w − 3)² con descenso por gradiente, cada paso multiplica la distancia al mínimo por (1 − 2η). ¿Con qué η diverge?",
      options: ["η = 0.1", "η = 0.5", "η = 0.9", "η = 1.1"],
      answer: 3,
    },
    {
      id: "m5-params",
      topic: "Redes neuronales",
      prompt: "¿Cuántos parámetros entrenables tiene este modelo?",
      code: "nn.Sequential(nn.Linear(2, 8), nn.ReLU(), nn.Linear(8, 3))",
      options: ["40", "48", "51", "13"],
      answer: 2,
    },
    {
      id: "m5-ce-softmax",
      topic: "Redes neuronales",
      prompt: "¿Qué debe recibir nn.CrossEntropyLoss como predicción?",
      options: [
        "Probabilidades después de softmax.",
        "Logits sin activación final; aplica log_softmax por dentro.",
        "Etiquetas one-hot en float.",
        "La salida de una sigmoide.",
      ],
      answer: 1,
    },
    {
      id: "m5-linear-stack",
      topic: "Redes neuronales",
      prompt: "Dos capas nn.Linear seguidas, sin activación entre ellas, equivalen a:",
      options: [
        "Una red más expresiva que una sola capa.",
        "Una sola capa lineal.",
        "Una capa con ReLU.",
        "Una red que no se puede entrenar.",
      ],
      answer: 1,
    },
    {
      id: "m5-eval",
      topic: "Redes neuronales",
      prompt: "¿Qué hace model.eval() en PyTorch?",
      options: [
        "Desactiva el cálculo de gradientes.",
        "Pone capas como Dropout y BatchNorm en modo inferencia.",
        "Evalúa el modelo en el conjunto de prueba.",
        "Congela todos los pesos.",
      ],
      answer: 1,
    },
    // ── Módulo 6: Representaciones y atención ─────────────────────────
    {
      id: "m6-sqrt-dk",
      topic: "Representaciones y atención",
      prompt: "En softmax(QKᵀ / √d_k)V, ¿para qué se divide entre √d_k?",
      options: [
        "Para que los pesos sumen 1.",
        "Para que los puntajes no crezcan con la dimensión y el softmax no se sature.",
        "Para aplicar la máscara causal.",
        "Para normalizar V.",
      ],
      answer: 1,
    },
    {
      id: "m6-positional",
      topic: "Representaciones y atención",
      prompt: "¿Por qué un transformer necesita codificación posicional?",
      options: [
        "Porque la atención por sí sola no distingue el orden de los tokens.",
        "Para reducir el número de parámetros.",
        "Para reemplazar la máscara causal.",
        "Porque softmax requiere posiciones.",
      ],
      answer: 0,
    },
    {
      id: "m6-freeze",
      topic: "Representaciones y atención",
      prompt: "Al hacer fine-tuning, ¿cómo se congela una capa preentrenada en PyTorch?",
      options: [
        "model.eval()",
        "Poner requires_grad = False en sus parámetros.",
        "Llamar torch.no_grad() una vez al inicio del script.",
        "Borrarla del state_dict.",
      ],
      answer: 1,
    },
    {
      id: "m6-lora",
      topic: "Representaciones y atención",
      prompt: "¿Qué hace LoRA?",
      options: [
        "Entrena todos los pesos con una tasa de aprendizaje baja.",
        "Congela los pesos originales y entrena una actualización de bajo rango W + B·A.",
        "Cuantiza el modelo a 4 bits.",
        "Elimina capas del modelo para hacerlo más pequeño.",
      ],
      answer: 1,
    },
    // ── Módulo 7: Visión por computadora ──────────────────────────────
    {
      id: "m7-conv-out",
      topic: "Visión por computadora",
      prompt:
        "Una imagen de 32×32 pasa por una convolución con kernel 5, padding 0 y stride 1. ¿Qué tamaño espacial tiene la salida?",
      options: ["32×32", "30×30", "28×28", "27×27"],
      answer: 2,
    },
    {
      id: "m7-conv-params",
      topic: "Visión por computadora",
      prompt: "¿Cuántos parámetros tiene esta capa (pesos + sesgos)?",
      code: "nn.Conv2d(3, 16, kernel_size=3)",
      options: ["144", "432", "448", "160"],
      answer: 2,
    },
    {
      id: "m7-iou",
      topic: "Visión por computadora",
      prompt:
        "Dos cajas tienen área 4 cada una y su intersección tiene área 2. ¿Cuál es su IoU?",
      options: ["1/2", "1/3", "2/3", "1/4"],
      answer: 1,
    },
    {
      id: "m7-nms",
      topic: "Visión por computadora",
      prompt: "¿Qué hace Non-Maximum Suppression (NMS) en detección de objetos?",
      options: [
        "Elimina cajas que se traslapan mucho con otra de mayor puntaje.",
        "Normaliza las imágenes antes de la red.",
        "Elimina las clases con pocas muestras.",
        "Reduce el tamaño de la imagen con max pooling.",
      ],
      answer: 0,
    },
    // ── Módulo 8: Lenguaje y audio ────────────────────────────────────
    {
      id: "m8-tfidf",
      topic: "Lenguaje y audio",
      prompt: "En TF-IDF, ¿qué peso recibe una palabra que aparece en casi todos los documentos?",
      options: ["Alto", "Bajo", "Siempre 1", "Igual a su frecuencia"],
      answer: 1,
    },
    {
      id: "m8-temperature",
      topic: "Lenguaje y audio",
      prompt: "Al generar texto, ¿qué efecto tiene subir la temperatura?",
      options: [
        "La distribución se vuelve más plana y el texto más diverso.",
        "El modelo siempre elige el token más probable.",
        "Aumenta la longitud de contexto.",
        "Reduce la perplejidad del modelo.",
      ],
      answer: 0,
    },
    {
      id: "m8-perplexity",
      topic: "Lenguaje y audio",
      prompt: "Al comparar dos modelos de lenguaje en el mismo texto, ¿cuál es mejor?",
      options: [
        "El de mayor perplejidad.",
        "El de menor perplejidad.",
        "La perplejidad no sirve para comparar.",
        "El que tiene más parámetros.",
      ],
      answer: 1,
    },
    {
      id: "m8-sample-rate",
      topic: "Lenguaje y audio",
      prompt: "Un clip de 3 segundos grabado a 16 kHz, mono, ¿cuántas muestras tiene?",
      options: ["16 000", "48 000", "5 333", "3 000"],
      answer: 1,
    },
    // ── Módulo 9: Problemas integrados ────────────────────────────────
    {
      id: "m9-leaderboard",
      topic: "Problemas integrados",
      prompt:
        "En una competencia con leaderboard público y privado, ¿qué estrategia es más sana?",
      options: [
        "Elegir el envío con mejor puntaje público.",
        "Confiar en una validación local sólida y no sobreajustar al leaderboard público.",
        "Gastar todos los envíos al final.",
        "Entrenar con los datos de prueba públicos.",
      ],
      answer: 1,
    },
    {
      id: "m9-ablation",
      topic: "Problemas integrados",
      prompt: "¿Qué es una ablación bien hecha?",
      options: [
        "Cambiar varios componentes a la vez para ahorrar tiempo.",
        "Quitar o cambiar un componente a la vez y medir con la misma validación (y varias semillas).",
        "Probar el modelo final en el conjunto de prueba muchas veces.",
        "Reducir el tamaño del dataset.",
      ],
      answer: 1,
    },
    {
      id: "m9-repro",
      topic: "Problemas integrados",
      prompt: "¿Qué ayuda más a que un envío sea reproducible desde una copia limpia?",
      options: [
        "Guardar las salidas de las celdas en el notebook.",
        "Fijar semillas y versiones (requirements.txt) y probar la ejecución completa desde cero.",
        "Usar siempre la GPU.",
        "Descargar los datos dentro del script en cada ejecución.",
      ],
      answer: 1,
    },
  ],
};

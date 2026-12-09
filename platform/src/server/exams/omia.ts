import type { Exam } from "./index";

// Template exam covering the 9 modules of https://comi.mx/omia/learn, written at secundaria level.
// Copy this file to create a new exam; `answer` is the 0-based index of the correct option.
export const omiaExam: Exam = {
  id: "omia-diagnostico",
  title: "Examen diagnóstico OMIA",
  description:
    "50 preguntas de opción múltiple sobre los 9 temas de la guía de la Olimpiada Mexicana de Inteligencia Artificial, explicadas con ejemplos sencillos.",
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
      id: "s1-restart",
      topic: "Orientación",
      prompt:
        "Un notebook es como un cuaderno con celdas de código. Antes de entregarlo, ¿por qué conviene usar «Restart & Run All» (reiniciar y correr todo)?",
      options: [
        "Para comprobar que todo funciona en orden, de arriba a abajo, sin depender de cosas que corriste antes.",
        "Para que el código corra más rápido.",
        "Para borrar los errores de ortografía.",
        "Para guardar el archivo en la nube.",
      ],
      answer: 0,
    },
    {
      id: "s1-seed",
      topic: "Orientación",
      prompt: "¿Para qué sirve escribir random.seed(42) al inicio de un programa?",
      code: "import random\nrandom.seed(42)",
      options: [
        "Para que el programa use 42 datos.",
        "Para que los números «al azar» salgan iguales cada vez que corres el programa.",
        "Para que el programa termine en 42 segundos.",
        "Para que nunca salgan números repetidos.",
      ],
      answer: 1,
    },
    {
      id: "s1-index",
      topic: "Orientación",
      prompt: "En Python, ¿qué imprime este código?",
      code: "lista = [10, 20, 30]\nprint(lista[0])",
      options: ["0", "10", "20", "Un error, porque las listas empiezan en 1"],
      answer: 1,
    },
    // ── Módulo 2: Datos ───────────────────────────────────────────────
    {
      id: "s2-shape",
      topic: "Datos",
      prompt:
        "Una tabla tiene las calificaciones de 4 alumnos (filas) en 3 materias (columnas). ¿Cuál es su forma (shape)?",
      options: ["(3, 4)", "(4, 3)", "(12,)", "(7,)"],
      answer: 1,
    },
    {
      id: "s2-mean-axis",
      topic: "Datos",
      prompt:
        "Con esa misma tabla de 4 alumnos y 3 materias, calculas el promedio de cada materia (de cada columna). ¿Cuántos promedios obtienes?",
      options: ["1", "3", "4", "12"],
      answer: 1,
    },
    {
      id: "s2-nan",
      topic: "Datos",
      prompt:
        "En una tabla de pandas a un alumno le falta su edad (la celda está vacía). ¿Cómo aparece ese dato faltante?",
      options: ["0", "NaN", "\"vacío\"", "-1"],
      answer: 1,
    },
    {
      id: "s2-split",
      topic: "Datos",
      prompt:
        "¿Por qué separamos los datos en «entrenamiento» y «prueba» antes de crear un modelo?",
      options: [
        "Para que el modelo aprenda el doble de rápido.",
        "Para medir al modelo con datos que nunca vio, como un examen con preguntas nuevas.",
        "Porque los datos no caben en la memoria.",
        "Para tener menos datos y terminar antes.",
      ],
      answer: 1,
    },
    {
      id: "s2-leak",
      topic: "Datos",
      prompt:
        "Si por accidente el modelo «ve» los datos de prueba mientras aprende (fuga de datos), ¿qué pasa?",
      options: [
        "Su calificación se ve mejor de lo que realmente es, como si hubiera visto las respuestas del examen.",
        "El modelo deja de funcionar.",
        "La calificación siempre sale 0.",
        "No pasa nada.",
      ],
      answer: 0,
    },
    {
      id: "s2-dot",
      topic: "Datos",
      prompt:
        "El producto punto multiplica posición por posición y suma los resultados. ¿Cuánto vale [1, 2] · [3, 4]?",
      options: ["10", "11", "[3, 8]", "24"],
      answer: 1,
    },
    {
      id: "s2-median",
      topic: "Datos",
      prompt:
        "Las edades de un grupo son 12, 13, 13, 14 y 80 (¡el 80 es el profe!). ¿Qué medida casi no cambia por culpa del 80?",
      options: ["La media (promedio)", "La mediana (el valor de en medio)", "La suma", "El valor máximo"],
      answer: 1,
    },
    {
      id: "s2-prob",
      topic: "Datos",
      prompt:
        "En un salón de 30 alumnos, 12 usan lentes. Si eliges a un alumno al azar, ¿qué probabilidad hay de que use lentes?",
      options: ["0.12", "0.30", "0.40", "0.60"],
      answer: 2,
    },
    // ── Módulo 3: Aprendizaje supervisado ─────────────────────────────
    {
      id: "s3-supervised",
      topic: "Aprendizaje supervisado",
      prompt: "¿Qué significa «aprendizaje supervisado»?",
      options: [
        "Que un profesor vigila la computadora.",
        "Que el modelo aprende con ejemplos que ya traen la respuesta correcta (etiquetas).",
        "Que el modelo aprende sin ningún dato.",
        "Que el modelo solo puede usarse en la escuela.",
      ],
      answer: 1,
    },
    {
      id: "s3-regression",
      topic: "Aprendizaje supervisado",
      prompt: "Quieres predecir el precio de una casa en pesos. ¿Qué tipo de problema es?",
      options: ["Clasificación", "Regresión (predecir un número)", "Agrupamiento (clustering)", "Ninguno"],
      answer: 1,
    },
    {
      id: "s3-baseline",
      topic: "Aprendizaje supervisado",
      prompt:
        "De 100 correos, 90 NO son spam. Un modelo «flojo» siempre responde «no es spam». ¿Qué porcentaje de aciertos (exactitud) tiene?",
      options: ["10 %", "50 %", "90 %", "100 %"],
      answer: 2,
    },
    {
      id: "s3-baseline-why",
      topic: "Aprendizaje supervisado",
      prompt: "¿Por qué ese modelo «flojo» no sirve, aunque acierte 90 %?",
      options: [
        "Porque nunca detecta ningún correo de spam.",
        "Porque 90 % es una calificación baja.",
        "Porque tarda mucho.",
        "Sí sirve; 90 % es excelente.",
      ],
      answer: 0,
    },
    {
      id: "s3-recall",
      topic: "Aprendizaje supervisado",
      prompt:
        "Hay 10 personas enfermas. Un modelo logra detectar a 6 de ellas. ¿Cuál es su «recall» (qué parte de los enfermos encontró)?",
      options: ["0.4", "0.6", "0.75", "1.0"],
      answer: 1,
    },
    {
      id: "s3-precision",
      topic: "Aprendizaje supervisado",
      prompt:
        "El modelo dijo «enfermo» a 8 personas y 6 de ellas sí estaban enfermas. ¿Cuál es su «precisión» (cuántas veces acertó al decir «enfermo»)?",
      options: ["0.60", "0.75", "0.80", "0.25"],
      answer: 1,
    },
    {
      id: "s3-overfit",
      topic: "Aprendizaje supervisado",
      prompt:
        "Un alumno se memoriza las respuestas de la guía, pero reprueba cuando el examen trae preguntas nuevas. En IA, ¿cómo se llama cuando un modelo hace eso?",
      options: ["Sobreajuste (overfitting)", "Subajuste (underfitting)", "Normalización", "Validación"],
      answer: 0,
    },
    {
      id: "s3-linear",
      topic: "Aprendizaje supervisado",
      prompt: "Un modelo lineal predice con la fórmula y = 2x + 1. ¿Qué predice cuando x = 3?",
      options: ["6", "7", "5", "9"],
      answer: 1,
    },
    {
      id: "s3-cv",
      topic: "Aprendizaje supervisado",
      prompt: "¿Qué hace la validación cruzada?",
      options: [
        "Revisa la ortografía de los datos.",
        "Divide los datos en varias partes y prueba el modelo varias veces, usando cada vez una parte distinta como prueba.",
        "Cruza dos modelos para crear uno nuevo.",
        "Usa los datos de prueba para entrenar.",
      ],
      answer: 1,
    },
    {
      id: "s3-forest",
      topic: "Aprendizaje supervisado",
      prompt: "¿Qué es un «Random Forest» (bosque aleatorio)?",
      options: [
        "Un solo árbol de decisión muy grande.",
        "Muchos árboles de decisión que «votan» juntos para dar la respuesta.",
        "Un programa para dibujar árboles.",
        "Una red neuronal con forma de árbol.",
      ],
      answer: 1,
    },
    // ── Módulo 4: Aprendizaje no supervisado ──────────────────────────
    {
      id: "s4-unsupervised",
      topic: "Aprendizaje no supervisado",
      prompt: "¿Qué hace el aprendizaje NO supervisado?",
      options: [
        "Busca grupos o patrones en datos que no traen respuestas (sin etiquetas).",
        "Aprende solo cuando nadie lo ve.",
        "Predice siempre la misma respuesta.",
        "Necesita que cada dato tenga su respuesta correcta.",
      ],
      answer: 0,
    },
    {
      id: "s4-kmeans-k",
      topic: "Aprendizaje no supervisado",
      prompt: "Usas K-means con k = 3 sobre los datos de tus compañeros. ¿Qué obtienes?",
      options: ["3 columnas nuevas", "3 grupos", "3 predicciones", "3 errores"],
      answer: 1,
    },
    {
      id: "s4-centroid",
      topic: "Aprendizaje no supervisado",
      prompt:
        "En K-means, el centro de un grupo es el promedio de sus puntos. Si un grupo tiene los puntos (0, 0), (2, 0) y (1, 3), ¿cuál es su centro?",
      options: ["(1, 1)", "(3, 3)", "(1, 0)", "(2, 3)"],
      answer: 0,
    },
    {
      id: "s4-scale",
      topic: "Aprendizaje no supervisado",
      prompt:
        "Agrupas alumnos por estatura en metros (≈1.5) y peso en gramos (≈50 000). ¿Qué problema hay si no escalas los datos?",
      options: [
        "Ninguno.",
        "El peso, por tener números mucho más grandes, decide casi solo cómo se forman los grupos.",
        "La estatura se vuelve más importante que el peso.",
        "K-means no acepta decimales.",
      ],
      answer: 1,
    },
    {
      id: "s4-pca",
      topic: "Aprendizaje no supervisado",
      prompt: "¿Para qué se usa PCA?",
      options: [
        "Para reducir muchas columnas a unas pocas, conservando la mayor información posible (por ejemplo, para graficar en 2D).",
        "Para agregar más columnas.",
        "Para corregir datos faltantes.",
        "Para entrenar una red neuronal.",
      ],
      answer: 0,
    },
    // ── Módulo 5: Redes neuronales ────────────────────────────────────
    {
      id: "s5-neuron",
      topic: "Redes neuronales",
      prompt:
        "Una neurona calcula: entrada × peso + sesgo. Si la entrada es 2, el peso es 3 y el sesgo es 1, ¿cuánto da?",
      options: ["6", "7", "5", "8"],
      answer: 1,
    },
    {
      id: "s5-relu",
      topic: "Redes neuronales",
      prompt:
        "La función ReLU deja pasar los números positivos y convierte los negativos en 0. ¿Cuánto vale ReLU(−4)?",
      options: ["−4", "4", "0", "1"],
      answer: 2,
    },
    {
      id: "s5-loss",
      topic: "Redes neuronales",
      prompt: "¿Qué mide la función de pérdida (loss) al entrenar una red?",
      options: [
        "Cuánta memoria usa la computadora.",
        "Qué tan equivocado está el modelo; queremos que baje.",
        "Cuántos datos se perdieron.",
        "Cuánto tiempo tarda en entrenar.",
      ],
      answer: 1,
    },
    {
      id: "s5-gd",
      topic: "Redes neuronales",
      prompt:
        "El descenso por gradiente es como bajar una montaña con neblina, dando pasos hacia donde más baja el terreno. ¿Qué es la «tasa de aprendizaje»?",
      options: ["El tamaño de cada paso", "La altura de la montaña", "El número de montañas", "La velocidad de la computadora"],
      answer: 0,
    },
    {
      id: "s5-lr-big",
      topic: "Redes neuronales",
      prompt: "¿Qué puede pasar si la tasa de aprendizaje es demasiado grande?",
      options: [
        "El modelo aprende perfecto en un paso.",
        "Los pasos son tan grandes que se «brinca» el punto más bajo y el error no baja (o crece).",
        "El modelo usa menos datos.",
        "Nada, siempre es mejor que sea grande.",
      ],
      answer: 1,
    },
    {
      id: "s5-epoch",
      topic: "Redes neuronales",
      prompt: "Al entrenar una red neuronal, ¿qué es una «época»?",
      options: [
        "Una pasada completa por todos los datos de entrenamiento.",
        "Un año de entrenamiento.",
        "Una capa de la red.",
        "El resultado final del modelo.",
      ],
      answer: 0,
    },
    // ── Módulo 6: Representaciones y atención ─────────────────────────
    {
      id: "s6-embedding",
      topic: "Representaciones y atención",
      prompt: "¿Qué es un «embedding» de palabras?",
      options: [
        "Una forma de convertir palabras en listas de números, donde palabras parecidas quedan cerca.",
        "Un diccionario impreso.",
        "Un corrector de ortografía.",
        "Una imagen de la palabra.",
      ],
      answer: 0,
    },
    {
      id: "s6-attention",
      topic: "Representaciones y atención",
      prompt:
        "En «El perro no cruzó la calle porque estaba cansado», el mecanismo de atención ayuda a la IA a...",
      options: [
        "Contar cuántas palabras hay.",
        "Fijarse en otras palabras de la oración para entender que «estaba cansado» se refiere al perro.",
        "Traducir la oración al inglés siempre.",
        "Borrar las palabras que no importan.",
      ],
      answer: 1,
    },
    {
      id: "s6-next-token",
      topic: "Representaciones y atención",
      prompt: "Los modelos de lenguaje como los chatbots, ¿qué aprenden a predecir?",
      options: [
        "La siguiente palabra (o pedazo de palabra) del texto.",
        "El clima de mañana.",
        "La edad de quien escribe.",
        "El número de letras de una oración.",
      ],
      answer: 0,
    },
    {
      id: "s6-finetune",
      topic: "Representaciones y atención",
      prompt: "¿Qué es hacer «fine-tuning» (ajuste fino)?",
      options: [
        "Entrenar un modelo desde cero con millones de datos.",
        "Tomar un modelo ya entrenado y ajustarlo con pocos datos para una tarea nueva.",
        "Borrar un modelo y empezar otro.",
        "Hacer más pequeña la pantalla.",
      ],
      answer: 1,
    },
    // ── Módulo 7: Visión por computadora ──────────────────────────────
    {
      id: "s7-pixels",
      topic: "Visión por computadora",
      prompt: "Para una computadora, una imagen en blanco y negro de 8 × 8 píxeles es...",
      options: [
        "Una tabla de 64 números (qué tan claro es cada píxel).",
        "Un solo número.",
        "Una palabra.",
        "Un sonido.",
      ],
      answer: 0,
    },
    {
      id: "s7-rgb",
      topic: "Visión por computadora",
      prompt:
        "Una imagen a color de 10 × 10 píxeles tiene 3 canales (rojo, verde y azul). ¿Cuántos números la forman?",
      options: ["100", "30", "300", "13"],
      answer: 2,
    },
    {
      id: "s7-conv",
      topic: "Visión por computadora",
      prompt: "En una red convolucional (CNN), ¿qué hace un filtro de convolución?",
      options: [
        "Se desliza por la imagen buscando patrones pequeños, como bordes o líneas.",
        "Le quita el color a la imagen.",
        "Guarda la imagen en el disco.",
        "Hace la imagen más grande.",
      ],
      answer: 0,
    },
    {
      id: "s7-augment",
      topic: "Visión por computadora",
      prompt:
        "Tienes pocas fotos de gatos y las volteas, giras o recortas un poco para tener más ejemplos. ¿Cómo se llama esto?",
      options: ["Aumento de datos (data augmentation)", "Fuga de datos", "Sobreajuste", "Compresión"],
      answer: 0,
    },
    {
      id: "s7-detection",
      topic: "Visión por computadora",
      prompt: "¿Cuál es la diferencia entre clasificar una imagen y detectar objetos en ella?",
      options: [
        "Son lo mismo.",
        "Detectar, además de decir qué hay, marca dónde está con una caja.",
        "Clasificar marca dónde está cada objeto.",
        "Detectar solo funciona con fotos en blanco y negro.",
      ],
      answer: 1,
    },
    // ── Módulo 8: Lenguaje y audio ────────────────────────────────────
    {
      id: "s8-tokens",
      topic: "Lenguaje y audio",
      prompt:
        "Tokenizar es partir un texto en pedazos. Si separamos por palabras, ¿cuántos tokens tiene «me gusta la IA»?",
      options: ["1", "4", "13", "3"],
      answer: 1,
    },
    {
      id: "s8-count",
      topic: "Lenguaje y audio",
      prompt:
        "Para clasificar textos, una idea sencilla es contar palabras. En «hola hola mundo», ¿cuántas veces aparece «hola»?",
      options: ["1", "2", "3", "0"],
      answer: 1,
    },
    {
      id: "s8-temperature",
      topic: "Lenguaje y audio",
      prompt: "Si subes la «temperatura» de un modelo que genera texto, sus respuestas se vuelven...",
      options: [
        "Más variadas y creativas (pero con más riesgo de decir cosas raras).",
        "Siempre exactamente iguales.",
        "Más cortas.",
        "Más lentas.",
      ],
      answer: 0,
    },
    {
      id: "s8-audio",
      topic: "Lenguaje y audio",
      prompt:
        "Un micrófono guarda 16 000 números (muestras) por cada segundo de sonido. ¿Cuántos números tiene una grabación de 2 segundos?",
      options: ["8 000", "16 000", "32 000", "18 000"],
      answer: 2,
    },
    // ── Módulo 9: Problemas integrados ────────────────────────────────
    {
      id: "s9-first-step",
      topic: "Problemas integrados",
      prompt: "En una competencia de IA te dan un problema nuevo. ¿Qué conviene hacer primero?",
      options: [
        "Entender qué datos entran, qué hay que predecir y cómo te van a calificar.",
        "Entrenar el modelo más grande que exista.",
        "Enviar una respuesta al azar.",
        "Copiar el código de otro equipo.",
      ],
      answer: 0,
    },
    {
      id: "s9-one-change",
      topic: "Problemas integrados",
      prompt: "Quieres saber qué mejoró tu modelo. ¿Cómo debes hacer tus experimentos?",
      options: [
        "Cambiar muchas cosas a la vez.",
        "Cambiar una sola cosa a la vez y medir con los mismos datos de validación.",
        "No anotar nada para ir más rápido.",
        "Probar solo con los datos de entrenamiento.",
      ],
      answer: 1,
    },
    {
      id: "s9-leaderboard",
      topic: "Problemas integrados",
      prompt:
        "En la competencia hay una tabla de posiciones pública, pero la calificación final usa datos secretos. ¿Qué es lo más inteligente?",
      options: [
        "Hacer cambios solo para subir en la tabla pública.",
        "Confiar en tu propia validación y no obsesionarte con la tabla pública.",
        "Enviar cientos de respuestas al azar.",
        "No revisar nada antes de enviar.",
      ],
      answer: 1,
    },
    {
      id: "s9-repro",
      topic: "Problemas integrados",
      prompt: "¿Qué ayuda a que otra persona obtenga exactamente tu mismo resultado?",
      options: [
        "Fijar semillas, anotar las versiones de las librerías y dejar instrucciones para correr todo desde cero.",
        "Usar una computadora más rápida.",
        "Borrar el código al terminar.",
        "Enviar solo una captura de pantalla.",
      ],
      answer: 0,
    },
    {
      id: "s9-check",
      topic: "Problemas integrados",
      prompt:
        "Tu archivo de respuestas debe tener 1000 filas, pero revisas y tiene 998. ¿Qué haces?",
      code: "assert len(respuestas) == 1000",
      options: [
        "Lo envío así; nadie se dará cuenta.",
        "Busco qué filas faltan y lo arreglo antes de enviar.",
        "Agrego 2 filas con números al azar.",
        "Borro más filas para que quede parejo.",
      ],
      answer: 1,
    },
  ],
};

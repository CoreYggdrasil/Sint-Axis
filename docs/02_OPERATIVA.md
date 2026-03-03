# **📁 1️⃣ 01_SYSTEM_VISION.md**
**Propósito y filosofía**

Te dejo borrador inicial editable:

\# Sint-Axis — System Vision\
\
\## Propósito\
\
Sint-Axis es un sistema de gobierno personal estructural.\
No es un gestor de tareas.\
No es un chatbot.\
No es un optimizador de productividad.\
\
Es un sistema arquitectónico para evaluar coherencia entre proyectos,\
ritmo personal y evolución estructural.\
\
\## Principios\
\
- Coherencia > Velocidad\
- Consolidación > Épica\
- Arquitectura > Feature rápida\
- Criterio humano siempre prioritario\
- Las entidades tienen responsabilidades claras\
- Nada de lógica duplicada\
- Tipado fuerte y explícito\
\
\## Horizonte temporal\
\
Sint-Axis no está diseñado para lanzarse rápido.\
Está diseñado para madurar correctamente.\
\
Primero arquitectura sólida.\
Después interfaz.\
Después uso real progresivo.\
\
\## Regla fundamental\
\
El sistema nunca sustituye el criterio del usuario.\
Solo detecta, nombra y propone.

# **📁 2️⃣ 02_DOMAIN_MODEL.md**
**Modelo de dominio real**

\# Domain Model\
\
\## Entidades principales\
\
\### System\
Responsable de:\
- evaluateAlignment\
- generar SystemReport\
- registrar señales estructurales\
\
No:\
- gestiona contexto conversacional\
- decide por el usuario\
\
\---\
\
\### Spine\
Interpreta si algo merece ser comunicado.\
Puede devolver mensaje o null.\
No dramatiza.\
\
\---\
\
\### Alux\
Explorador conceptual.\
Baja frecuencia.\
Creativo.\
Nunca invasivo.\
\
\---\
\
\### Engine\
Orquestador.\
No decide.\
Ejecuta flujo.\
\
\---\
\
\### ContextRoom\
Buffer cognitivo estructurado.\
No responde siempre.\
Procesa por ciclos.\
Puede generar respuestas emergentes.

# **📁 3️⃣ 03_SIGNAL_SYSTEM.md**
**Señales y reglas**

\# Signal System\
\
\## Categorías\
\
- risk\
- tension\
- opportunity\
- blockage\
\
export const signalCategories = [...]\
export type SignalCategory = ...\
\
\## Tendencias\
\
type Trend = "rising" | "stable" | "falling"\
\
\## Reglas\
\
- Las señales deben generarse mediante buildSignalId(...)\
- No se permiten IDs hardcodeados dispersos\
- evaluateAlignment no debe mezclar evaluación con mutación innecesaria\
- Las categorías deben mantenerse tipadas\
\
\## Principio\
\
Las señales representan estado estructural,\
no emoción ni dramatización.

# **📁 4️⃣ 04_ALIGNMENT_FLOW.md**
**Cómo piensa evaluateAlignment**

\# Alignment Flow\
\
evaluateAlignment debe:\
\
1\. Analizar proyectos\
2\. Detectar inestabilidad estructural\
3\. Detectar oportunidades latentes\
4\. Sincronizar señales con CoherenceRegistry\
5\. Construir SystemReport\
6\. Adjuntar coherenceTrend\
7\. No mezclar responsabilidades innecesarias\
\
Objetivo futuro:\
Dividir en sub-funciones puras cuando sea oportuno.

# **📁 5️⃣ 05_CONTEXTROOM_RULES.md**
\# ContextRoom\
\
\## Propósito\
\
Evitar reactividad inmediata.\
Introducir procesamiento estructural por ciclos.\
\
\## Reglas\
\
- No interrumpe siempre\
- Puede generar mensaje emergente\
- Está conectado al Engine\
- No vive dentro de System\
\
\## Filosofía\
\
ContextRoom no es chat.\
Es digestión estructural.

# **📁 6️⃣ 06_CONVENTIONS.md**
\# Conventions\
\
\## Idioma\
\
Dominio conceptual en inglés.\
Reflexión estratégica puede estar en español.\
\
\## Estilo de código\
\
- Tipado explícito\
- Nada implícito si puede declararse\
- Evitar lógica duplicada\
- Responsabilidades claras\
\
\## Arquitectura\
\
Si una función empieza a hacer demasiado:\
Se evalúa separación.\
No antes.\
No por ansiedad.

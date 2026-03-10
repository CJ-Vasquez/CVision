# CVision - Analizador de Currículums con IA

CVision es una plataforma web "Freemium" que utiliza Inteligencia Artificial (Google Gemini) para auditar Currículums Vitae completos en segundos, emulando los exigentes filtros ATS (Applicant Tracking Systems) de recursos humanos.

## 🚀 Memoria del Proyecto (Avance Actual)

Hasta el momento, la fase 1 (Core Application) ha sido desarrollada y validada por completo:

### Lo que hemos logrado (MVP Completado):
1. **Frontend Premium (Next.js & Tailwind CSS):** 
   - Landing page diseñada con estética moderna (Dark mode, neon glows, glassmorphism).
   - Sistema de Bento Grid para las características del producto.
   - Componente interactivo `ResumeUploader` para arrastrar y soltar archivos PDF de hasta 5MB.
2. **Backend Serverless (Next.js API Routes):**
   - Sistema de parseo en memoria RAM usando `pdf2json`: El PDF se lee, se le extrae el texto plano y se descarta sin guardarse al disco (costo 0 de storage).
   - Integración nativa con **Google Gemini (Generative AI)** usando un motor de peticiones robusto (`undici`) para burlar los bloqueos de red de Node.js en Windows.
3. **Módulo de "Job Match" (Feature Top-Tier):**
   - El sistema es capaz de recibir un _Job Description_ opcional pegado por el usuario.
   - La IA cruza ambos textos y dictamina un % de encaje real, devolviendo palabras clave exactas que el CV cumple y las críticas que le faltan (Missing Keywords).
4. **Paywall Freemium (Ingresos):**
   - Modelo táctico implementado: El usuario gratis recibe su Puntuación general y solo 3 recomendaciones de mejora legibles.
   - El resto del reporte queda ofuscado visualmente (Blur effect) bajo un candado, requiriendo registro/pago para desbloquearse.

---

## 🔮 Proyección (Siguientes Pasos)

Con el núcleo del negocio funcionando, la siguiente fase corresponde a **Persistencia y Rentabilidad**:

1. **Base de Datos (Integración de MongoDB Atlas):**
   - Creación de Free Cluster y modelos de datos para almacenar el historial de los CVs procesados.
   - Guardar las métricas para que el usuario pueda ver su progreso en su cuenta.
2. **Sistema de Autenticación:**
   - Implementar `NextAuth.js` para permitir "Login con Google" o Email.
   - Bloquear a los usuarios anónimos de usos repetidos/masivos.
3. **Expansión de Micro-Servicios:**
   - Cover Letter Generator (A partir del CV, generar la carta perfecta a un clic).
   - Generación de posibles "Preguntas Trampa" que RH te haría por los vacíos detectados en tu currículum.
4. **Despliegue y Monetización:**
   - Hosting definitivo 100% gratuito en Vercel.
   - Conectar un procesador de pagos (Stripe) para automatizar el desbloqueo del contenido ofuscado en formato $2 a $5 USD.

## Stack Tecnológico Actual
- **Framework:** Next.js 14+ (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS + Lucide React (Iconos)
- **IA:** `@google/generative-ai` (Gemini 2.5 Flash)
- **PDF Extractor:** `pdf2json`
- **Networking:** `undici` (Custom Fetcher)

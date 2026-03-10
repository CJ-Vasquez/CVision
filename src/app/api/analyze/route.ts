import { NextRequest, NextResponse } from 'next/server';

import PDFParser from 'pdf2json';

export async function POST(req: NextRequest) {
    try {
        const formData = await req.formData();
        const file = formData.get('cv') as File;

        if (!file) {
            return NextResponse.json(
                { error: 'No se encontró ningún archivo en la petición.' },
                { status: 400 }
            );
        }

        // Validar tipo de archivo
        if (file.type !== 'application/pdf') {
            return NextResponse.json(
                { error: 'Solo se permiten archivos PDF por el momento.' },
                { status: 400 }
            );
        }

        // Validar tamaño (máx 5MB)
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { error: 'El archivo excede el límite de 5MB.' },
                { status: 400 }
            );
        }

        // Convertir a Buffer
        const arrayBuffer = await file.arrayBuffer();
        const buffer = Buffer.from(arrayBuffer);

        // Promise wrapper para usar pdf2json event emitter
        const extractedText = await new Promise<string>((resolve, reject) => {
            const pdfParser = new PDFParser(null, true);

            pdfParser.on('pdfParser_dataError', (errData: any) => {
                reject(errData.parserError);
            });

            pdfParser.on('pdfParser_dataReady', (pdfData: any) => {
                // Obtenemos el texto plano decodificando la repuesta raw (URI decoded)
                const text = pdfParser.getRawTextContent();
                resolve(text);
            });

            pdfParser.parseBuffer(buffer);
        });

        if (!extractedText || extractedText.trim().length === 0) {
            return NextResponse.json(
                { error: 'No se pudo extraer texto del PDF. Asegúrate de que no sea una imagen escaneada.' },
                { status: 400 }
            );
        }

        // Integración de Google Gemini API
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey === 'tu_api_key_aqui') {
            return NextResponse.json(
                { error: 'Falta configurar la API Key de Gemini en el archivo .env.local.' },
                { status: 500 }
            );
        }

        const { GoogleGenerativeAI } = require('@google/generative-ai');
        const { fetch: undiciFetch } = require('undici');

        // Forzamos el uso de Undici (más estable en Node) pasándolo en el constructor
        const genAI = new GoogleGenerativeAI(apiKey);

        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' }, {
            customFetch: undiciFetch
        });

        const jobDescription = formData.get('jobDescription') as string | null;

        let prompt = `
      Eres un reclutador experto y especialista en sistemas ATS (Applicant Tracking Systems).
      Analiza el siguiente texto extraído de un currículum vitae y evalúa su calidad, impacto y compatibilidad general con filtros ATS.
      `;

        if (jobDescription && jobDescription.trim() !== '') {
            prompt += `
      ATENCIÓN: EL CANDIDATO DESEA APLICAR A ESTA OFERTA LABORAL EN ESPECÍFICO:
      """
      ${jobDescription}
      """
      Evalúa rigurosamente el nivel de coincidencia ("Match") entre el CV y los requisitos de esta oferta laboral. Identifica las palabras clave exactas que la oferta pide y que el CV sí tiene (matching_keywords) y las que le faltan para pasar el filtro (missing_keywords).
      `;
        }

        prompt += `
      Currículum:
      """
      ${extractedText}
      """
      
      Devuelve ÚNICAMENTE un objeto JSON válido con la siguiente estructura exacta, sin markdown ni backticks:
      {
        "score": 0, // Puntuación sobre 100 de calidad y estructura del CV
        "improvements": [
          {
            "section": "Tíulo de sección",
            "issue": "Problema",
            "suggestion": "Mejora sugerida"
          }
        ],
        "summary": "Resumen corto del perfil"`;

        if (jobDescription && jobDescription.trim() !== '') {
            prompt += `,
        "job_match": {
          "percentage": 0, // Puntuación real de afinidad con la oferta (0 a 100)
          "missing_keywords": ["Falta X", "Falta Y"],
          "matching_keywords": ["Tiene Z"]
        }`;
        }

        prompt += `\n      }\n    `;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        // Parsear el JSON limpiando posibles etiquetas de markdown
        const jsonString = responseText.replace(/```json/g, '').replace(/```/g, '').trim();
        const analysisData = JSON.parse(jsonString);

        return NextResponse.json({
            success: true,
            data: analysisData,
            wordCount: extractedText.split(/\s+/).length
        });

    } catch (error: any) {
        console.error('Error al procesar PDF/IA:', error);
        return NextResponse.json(
            { error: error.message || 'Ocurrió un error inesperado al analizar el documento.' },
            { status: 500 }
        );
    }
}

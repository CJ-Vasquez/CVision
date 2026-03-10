'use client';

import { useState, useRef } from 'react';
import { UploadCloud, ArrowRight, FileType, CheckCircle, Loader2, Zap, Target, Lock } from 'lucide-react';

export default function ResumeUploader() {
    const [isHovering, setIsHovering] = useState(false);
    const [file, setFile] = useState<File | null>(null);
    const [jobDescription, setJobDescription] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState<string | null>(null);

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault();
        setIsHovering(true);
    };

    const handleDragLeave = () => {
        setIsHovering(false);
    };

    const validateAndSetFile = (selectedFile: File) => {
        setError(null);
        if (selectedFile.type !== 'application/pdf') {
            setError('Solo se aceptan archivos PDF por ahora.');
            return;
        }
        if (selectedFile.size > 5 * 1024 * 1024) {
            setError('El archivo supera el límite de 5MB.');
            return;
        }
        setFile(selectedFile);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsHovering(false);

        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            validateAndSetFile(e.dataTransfer.files[0]);
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            validateAndSetFile(e.target.files[0]);
        }
    };

    const handleAnalyze = async () => {
        if (!file) return;

        setIsLoading(true);
        setError(null);

        const formData = new FormData();
        formData.append('cv', file);
        if (jobDescription.trim() !== '') {
            formData.append('jobDescription', jobDescription);
        }

        try {
            const response = await fetch('/api/analyze', {
                method: 'POST',
                body: formData,
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Hubo un error al procesar el archivo');
            }

            setResult(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="w-full">
            <div
                className={`premium-card p-12 text-center relative overflow-hidden flex flex-col items-center justify-center transition-all ${isHovering ? 'border-primary shadow-[0_0_30px_rgba(92,107,192,0.2)]' : ''} ${!file ? 'cursor-pointer group' : ''}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => !file && fileInputRef.current?.click()}
            >
                <input
                    type="file"
                    ref={fileInputRef}
                    className="hidden"
                    accept="application/pdf"
                    onChange={handleFileChange}
                />

                {/* Subtle glow effect behind icon */}
                {!file && (
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-primary/10 rounded-full blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
                )}

                {!file ? (
                    <>
                        <div className={`w-16 h-16 rounded-2xl bg-border/40 flex items-center justify-center mb-6 relative z-10 border border-border/80 shadow-sm transition-transform duration-300 ${isHovering ? '-translate-y-2' : 'group-hover:-translate-y-2'}`}>
                            <UploadCloud className="w-8 h-8 text-foreground/90" />
                        </div>

                        <h3 className="text-2xl font-semibold tracking-tight mb-2 relative z-10">Desliza tu PDF aquí</h3>
                        <p className="text-muted-foreground text-sm relative z-10 tracking-wide uppercase font-medium">O haz clic para explorar • Máx 5MB</p>
                    </>
                ) : (
                    <div className="flex flex-col items-center w-full max-w-lg mx-auto animate-in zoom-in-95 duration-300 cursor-default" onClick={(e) => e.stopPropagation()}>
                        <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center mb-4 border border-emerald-500/20">
                            <FileType className="w-8 h-8 text-emerald-400" />
                        </div>
                        <h3 className="text-xl font-semibold tracking-tight mb-1 max-w-full truncate px-4">{file.name}</h3>
                        <p className="text-muted-foreground text-sm mb-6">{(file.size / 1024 / 1024).toFixed(2)} MB • Listo para auditar</p>

                        <div className="w-full text-left mb-8">
                            <label className="text-sm font-medium text-foreground/80 mb-3 block border-l-2 border-primary pl-2">
                                ¿Aplicas a un puesto específico? <span className="text-primary text-xs ml-1 px-2 py-0.5 rounded-full bg-primary/10">Premium</span>
                            </label>
                            <textarea
                                value={jobDescription}
                                onChange={(e) => setJobDescription(e.target.value)}
                                placeholder="Pega aquí la descripción de la vacante (Job Description) para ver tu % de Match y palabras clave que te faltan..."
                                className="w-full h-28 bg-background border border-border/80 rounded-xl p-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all resize-none shadow-sm"
                            />
                        </div>

                        {error && (
                            <div className="text-red-400 text-sm mb-4 bg-red-400/10 px-4 py-2 rounded-lg border border-red-400/20 w-full text-left">
                                {error}
                            </div>
                        )}

                        <button
                            onClick={(e) => { e.stopPropagation(); handleAnalyze(); }}
                            disabled={isLoading}
                            className="btn-primary w-full flex items-center justify-center gap-2 text-base px-8 py-3.5 relative z-10 hover:bg-white hover:text-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Ejecutando SDK Motor de IA...
                                </>
                            ) : (
                                <>
                                    Comenzar Análisis en vivo <Zap className="w-4 h-4 ml-1" />
                                </>
                            )}
                        </button>

                        {!isLoading && (
                            <button
                                onClick={(e) => { e.stopPropagation(); setFile(null); setResult(null); setError(null); setJobDescription(''); }}
                                className="mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
                            >
                                Cambiar archivo
                            </button>
                        )}
                    </div>
                )}
            </div>

            {result && result.data && (
                <div className="mt-12 w-full animate-in slide-in-from-bottom-8 duration-700">
                    <div className="premium-card p-8 border-primary/20">
                        <div className="flex flex-col md:flex-row items-center gap-6 mb-8 pb-8 border-b border-border/50">
                            <div className="flex-shrink-0 flex items-center justify-center w-24 h-24 rounded-full bg-background border-4 border-primary shadow-[0_0_20px_rgba(92,107,192,0.3)]">
                                <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-br from-primary to-white">
                                    {result.data.score}
                                </span>
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold tracking-tight mb-2">Puntuación ATS General</h3>
                                <p className="text-muted-foreground leading-relaxed">
                                    {result.data.summary}
                                </p>
                            </div>
                        </div>

                        {result.data.job_match && (
                            <div className="mb-10 p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-indigo-500/5 border border-primary/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                                    <Target className="w-32 h-32" />
                                </div>
                                <div className="flex items-center gap-4 mb-5 relative z-10">
                                    <div className="w-16 h-16 rounded-full flex items-center justify-center bg-background border-2 border-primary shadow-sm">
                                        <span className="text-xl font-bold text-primary">{result.data.job_match.percentage}%</span>
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold tracking-tight">Match con la Oferta</h4>
                                        <p className="text-sm text-muted-foreground">Afinidad real contra los requisitos solicitados.</p>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-4 mt-6 relative z-10">
                                    <div className="bg-background/80 rounded-xl p-4 border border-border/50 shadow-sm">
                                        <h5 className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                            <CheckCircle className="w-4 h-4" /> Palabras Clave Encontradas
                                        </h5>
                                        <div className="flex flex-wrap gap-2">
                                            {result.data.job_match.matching_keywords?.map((kw: string, i: number) => (
                                                <span key={i} className="px-2.5 py-1 bg-emerald-500/10 text-emerald-400 text-xs font-medium rounded-md border border-emerald-500/20">{kw}</span>
                                            ))}
                                            {(!result.data.job_match.matching_keywords || result.data.job_match.matching_keywords.length === 0) && (
                                                <span className="text-sm text-muted-foreground">Ninguna coincidencia exacta detectada.</span>
                                            )}
                                        </div>
                                    </div>
                                    <div className="bg-background/80 rounded-xl p-4 border border-border/50 shadow-sm">
                                        <h5 className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-3 flex items-center gap-2">
                                            <Target className="w-4 h-4" /> Palabras Clave Faltantes
                                        </h5>
                                        <div className="flex flex-wrap gap-2">
                                            {result.data.job_match.missing_keywords?.map((kw: string, i: number) => (
                                                <span key={i} className="px-2.5 py-1 bg-red-500/10 text-red-400 text-xs font-medium rounded-md border border-red-500/20">{kw}</span>
                                            ))}
                                            {(!result.data.job_match.missing_keywords || result.data.job_match.missing_keywords.length === 0) && (
                                                <span className="text-sm text-muted-foreground">¡Felicidades! Cumples con las palabras clave.</span>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        <h4 className="text-lg font-semibold tracking-tight mb-6 flex items-center gap-2">
                            <Zap className="w-5 h-5 text-primary" />
                            Oportunidades de Mejora
                        </h4>

                        <div className="grid gap-4 relative">
                            {result.data.improvements.slice(0, 3).map((imp: any, idx: number) => (
                                <div key={idx} className="bg-background/50 border border-border/50 rounded-xl p-5 hover:border-primary/30 transition-colors">
                                    <div className="flex items-center gap-2 mb-3">
                                        <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold tracking-wide uppercase">
                                            {imp.section}
                                        </span>
                                    </div>
                                    <div className="grid md:grid-cols-2 gap-4">
                                        <div>
                                            <h5 className="text-sm font-medium text-red-400 mb-1">Problema detectado:</h5>
                                            <p className="text-sm text-muted-foreground">{imp.issue}</p>
                                        </div>
                                        <div>
                                            <h5 className="text-sm font-medium text-emerald-400 mb-1">Sugerencia (Ejemplo):</h5>
                                            <p className="text-sm text-foreground">{imp.suggestion}</p>
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {/* Paywall Blur Effect para resultados adicionales */}
                            {result.data.improvements.length > 3 && (
                                <div className="relative mt-2">
                                    <div className="bg-background/50 border border-border/50 rounded-xl p-5 blur-[4px] opacity-60 select-none pointer-events-none">
                                        <div className="flex items-center gap-2 mb-3">
                                            <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold uppercase">Experiencia</span>
                                        </div>
                                        <div className="grid md:grid-cols-2 gap-4">
                                            <div>
                                                <h5 className="text-sm font-medium text-red-400 mb-1">Problema detectado:</h5>
                                                <p className="text-sm text-muted-foreground">Falta de métricas de impacto en la gestión de proyectos de desarrollo web...</p>
                                            </div>
                                            <div>
                                                <h5 className="text-sm font-medium text-emerald-400 mb-1">Sugerencia:</h5>
                                                <p className="text-sm text-foreground">Aumentó la retención de usuarios un 25% tras rediseñar...</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
                                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                                            <Lock className="w-6 h-6 text-primary" />
                                        </div>
                                        <h4 className="text-lg font-bold">Desbloquea {result.data.improvements.length - 3} advertencias críticas más</h4>
                                        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
                                            Pásate a CVision PRO para ver todos los errores ocultos que te están costando entrevistas de trabajo.
                                        </p>
                                        <button className="mt-4 bg-white text-black font-semibold uppercase tracking-wider text-xs px-6 py-2.5 rounded-full hover:scale-105 transition-transform">
                                            Actualizar a PRO
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>

                        <button className="w-full mt-8 btn-primary hover:bg-primary/90 text-primary-foreground border-transparent bg-primary shadow-[0_0_20px_rgba(92,107,192,0.4)] transition-all">
                            Crear Cuenta y Guardar Progreso
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

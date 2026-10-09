import React from 'react';
import { ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full border-t border-slate-200 dark:border-neutral-800 bg-white dark:bg-[#090b0e] mt-24 py-12 text-slate-600 dark:text-neutral-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Main 4-Column Grid (Figma Spec) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Col 1: Brand & Academic Statement */}
          <div className="space-y-3">
            <a href="#/" className="flex items-center gap-2 group">
              <div className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/30 dark:bg-amber-500/15 dark:border-amber-500/30 flex items-center justify-center font-serif font-black text-[#0066cc] dark:text-amber-400 text-sm group-hover:scale-105 transition-transform">
                ∇
              </div>
              <span className="font-extrabold text-base text-slate-900 dark:text-slate-100">
                SalvaParciales
              </span>
            </a>

            <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed">
              Repositorio colaborativo de resolución rigurosa de guías y exámenes universitarios. Soporte integral de fórmulas bajo estándar ISO 80000-2.
            </p>

            <div className="pt-1 flex items-center gap-2 text-[10px] font-mono text-slate-500 dark:text-neutral-400">
              <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-neutral-800/80 border border-slate-200 dark:border-neutral-700/60">
                LaTeX Engine v2.4
              </span>
              <span className="text-emerald-500 font-semibold flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Peer-Reviewed
              </span>
            </div>
          </div>

          {/* Col 2: Cátedras & Facultades */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Cátedras & Facultades
            </h4>
            <ul className="text-xs space-y-1.5 text-slate-500 dark:text-neutral-400">
              <li>
                <a href="#/materias" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  UTN — Regionales FRBA, FRC, FRP
                </a>
              </li>
              <li>
                <a href="#/materias" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  FIUBA — Facultad de Ingeniería UBA
                </a>
              </li>
              <li>
                <a href="#/materias" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Exactas UBA — FCEyN
                </a>
              </li>
              <li>
                <a href="#/materias" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  ITBA & Universidades Nacionales
                </a>
              </li>
              <li>
                <a href="#/materias" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Instituto Balseiro & UNLP
                </a>
              </li>
            </ul>
          </div>

          {/* Col 3: Ecosistema Académico */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Ecosistema Académico
            </h4>
            <ul className="text-xs space-y-1.5 text-slate-500 dark:text-neutral-400">
              <li>
                <a href="#/formulas" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Biblioteca LaTeX Verificada (Fórmulas)
                </a>
              </li>
              <li>
                <a href="#/examenes" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Formatos de Examen Resueltos
                </a>
              </li>
              <li>
                <a href="#/material-catedra" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Material Oficial de Cátedra
                </a>
              </li>
              <li>
                <a href="#/dashboard" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Panel del Estudiante
                </a>
              </li>
              <li>
                <a href="#/favoritos" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Ejercicios y Fórmulas Guardadas
                </a>
              </li>
              <li>
                <a href="#/comunidad" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
                  Docentes & Ayudantes Certificados
                </a>
              </li>
            </ul>
          </div>

          {/* Col 4: Rigor & Legal */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-900 dark:text-slate-100">
              Rigor & Legal
            </h4>
            <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed">
              Material con fines pedagógicos y de acreditación académica abierta conforme a licencias de estudio colaborativo.
            </p>
            <div className="text-[11px] font-mono text-[#0066cc] dark:text-amber-400 font-semibold">
              Estándar Matemático: ISO 80000-2:2019
            </div>
            <div className="text-[11px] text-slate-400 dark:text-neutral-500">
              Licencia Creative Commons Atribución-CompartirIgual 4.0
            </div>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-6 border-t border-slate-200 dark:border-neutral-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 dark:text-neutral-400 gap-4">
          <p>© 2026 SalvaParciales. Todos los derechos reservados. Desarrollado para la comunidad universitaria.</p>
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <a href="#/material-catedra" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
              Términos Académicos
            </a>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <a href="#/material-catedra" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
              Privacidad
            </a>
            <span className="text-slate-300 dark:text-neutral-700">•</span>
            <a href="#/comunidad" className="hover:text-[#0066cc] dark:hover:text-amber-400 transition-colors">
              Reportar Inconsistencia de Ejercicio
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;

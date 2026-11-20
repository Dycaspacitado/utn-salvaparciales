import React, { useState } from 'react';
import {
  X,
  Bell,
  CheckCircle2,
  MessageSquare,
  FileCheck2,
  BookOpen,
  Calendar,
  Search,
  Filter,
  Sparkles,
  ExternalLink,
  Check,
  ChevronRight,
} from 'lucide-react';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenPublicationReview?: () => void;
  onSelectExercise?: (unitId: string, exerciseId: string) => void;
}

interface NotificationItem {
  id: string;
  type: 'answer' | 'correction' | 'publication' | 'guide' | 'exam';
  badgeLabel: string;
  title: string;
  snippet: string;
  timeAgo: string;
  isUnread: boolean;
  linkUnitId?: string;
  linkExerciseId?: string;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'answer',
    badgeLabel: 'RESPUESTA NUEVA',
    title: 'Marcos Vidal (JTP) respondió tu consulta',
    snippet: '“La orientación de C debe ser compatible con el versor normal n según la regla de la mano derecha...”',
    timeAgo: 'hace 8 min',
    isUnread: true,
    linkUnitId: 'optica',
    linkExerciseId: 'ejercicio-01',
  },
  {
    id: 'notif-2',
    type: 'correction',
    badgeLabel: 'CORRECCIÓN DOCENTE',
    title: 'Corrección aprobada en Guía 4 · Ej. 14',
    snippet: 'Se ajustó el signo del rotor en el paso 2 y se incorporó el paso de verificación por Stokes.',
    timeAgo: 'hace 32 min',
    isUnread: true,
    linkUnitId: 'optica',
    linkExerciseId: 'ejercicio-02',
  },
  {
    id: 'notif-3',
    type: 'publication',
    badgeLabel: 'PUBLICACIÓN APROBADA',
    title: 'Tu resolución #SP-24819 fue aprobada',
    snippet: 'Guía 06 de Análisis Matemático II ya está visible en el catálogo oficial para toda la facultad.',
    timeAgo: 'hace 2 h',
    isUnread: true,
  },
  {
    id: 'notif-4',
    type: 'guide',
    badgeLabel: 'NUEVA GUÍA',
    title: 'Nueva guía resuelta en Física I',
    snippet: 'Óptica Geométrica y Ondas — 24 ejercicios resueltos paso a paso con trazado de rayos.',
    timeAgo: 'ayer 18:24',
    isUnread: false,
    linkUnitId: 'optica',
    linkExerciseId: 'ejercicio-01',
  },
  {
    id: 'notif-5',
    type: 'exam',
    badgeLabel: 'ALERTA DE PARCIAL',
    title: '1° Parcial Física I se rinde en 12 días',
    snippet: 'Comisión 12 Cátedra Roitman · Aula Magna Campus Medrano UTN FRBA.',
    timeAgo: 'hace 2 días',
    isUnread: false,
  },
  {
    id: 'notif-6',
    type: 'answer',
    badgeLabel: 'RESPUESTA NUEVA',
    title: '3 ayudantes aportaron soluciones alternativas',
    snippet: 'Deducción del ángulo de desviación mínima en prisma equilátero sin aproximación paraxial.',
    timeAgo: 'hace 3 días',
    isUnread: false,
    linkUnitId: 'optica',
    linkExerciseId: 'ejercicio-02',
  },
];

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  onOpenPublicationReview,
  onSelectExercise,
}) => {
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const [filterTab, setFilterTab] = useState<'all' | 'unread' | 'answers' | 'corrections' | 'guides'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const unreadCount = notifications.filter((n) => n.isUnread).length;
  const answersCount = notifications.filter((n) => n.type === 'answer').length;
  const correctionsCount = notifications.filter((n) => n.type === 'correction').length;

  const markAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isUnread: false })));
  };

  const toggleReadStatus = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isUnread: !n.isUnread } : n))
    );
  };

  const handleNotificationClick = (notif: NotificationItem) => {
    toggleReadStatus(notif.id);
    if (notif.type === 'publication' && onOpenPublicationReview) {
      onClose();
      onOpenPublicationReview();
    } else if (notif.linkUnitId && notif.linkExerciseId && onSelectExercise) {
      onClose();
      onSelectExercise(notif.linkUnitId, notif.linkExerciseId);
    }
  };

  const filteredNotifications = notifications.filter((n) => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (!n.title.toLowerCase().includes(q) && !n.snippet.toLowerCase().includes(q)) {
        return false;
      }
    }
    if (filterTab === 'unread') return n.isUnread;
    if (filterTab === 'answers') return n.type === 'answer';
    if (filterTab === 'corrections') return n.type === 'correction';
    if (filterTab === 'guides') return n.type === 'guide';
    return true;
  });

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-900/60 dark:bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 w-full max-w-full flex justify-end pl-0 sm:pl-10">
        <div
          className="w-full max-w-[100vw] sm:max-w-md md:max-w-lg min-w-0 overflow-x-hidden bg-white dark:bg-[#141210] border-l border-slate-200 dark:border-[#2a241e] shadow-2xl flex flex-col justify-between"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="p-4 sm:p-6 min-w-0 border-b border-slate-200 dark:border-[#241e18] bg-slate-50/50 dark:bg-[#181512] space-y-3 shrink-0">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-amber-500/20 text-blue-700 dark:text-amber-400 flex items-center justify-center">
                  <Bell className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700 dark:text-amber-400">
                    ACTIVIDAD ACADÉMICA
                  </div>
                  <h2 className="text-lg font-bold text-slate-900 dark:text-neutral-100 leading-tight">
                    Centro de notificaciones
                  </h2>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-xl hover:bg-slate-200 dark:hover:bg-[#25201a] text-slate-500 dark:text-neutral-400 transition-colors"
                aria-label="Cerrar notificaciones"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-500 dark:text-neutral-400">
              Respuestas, correcciones, publicaciones y novedades de las materias que seguís.
            </p>

            {/* Métricas Rápidas en Fila */}
            <div className="grid grid-cols-4 gap-2 pt-1 text-center font-bold">
              <div className="p-2 rounded-xl bg-white dark:bg-[#1f1a15] border border-slate-200/80 dark:border-[#2e261e]">
                <div className="text-base text-blue-700 dark:text-amber-400">{unreadCount}</div>
                <div className="text-[9px] font-normal text-slate-500 dark:text-neutral-400">sin leer</div>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#1f1a15] border border-slate-200/80 dark:border-[#2e261e]">
                <div className="text-base text-slate-800 dark:text-neutral-200">{answersCount}</div>
                <div className="text-[9px] font-normal text-slate-500 dark:text-neutral-400">respuestas</div>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#1f1a15] border border-slate-200/80 dark:border-[#2e261e]">
                <div className="text-base text-slate-800 dark:text-neutral-200">{correctionsCount}</div>
                <div className="text-[9px] font-normal text-slate-500 dark:text-neutral-400">correcciones</div>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-[#1f1a15] border border-slate-200/80 dark:border-[#2e261e]">
                <div className="text-base text-emerald-600 dark:text-emerald-400">4</div>
                <div className="text-[9px] font-normal text-slate-500 dark:text-neutral-400">materias</div>
              </div>
            </div>

            {/* Barra de Búsqueda */}
            <div className="relative pt-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar en notificaciones..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white dark:bg-[#151210] border border-slate-200 dark:border-[#2f2720] text-xs text-slate-900 dark:text-neutral-100 placeholder-slate-400 dark:placeholder-neutral-600 focus:outline-none focus:ring-2 focus:ring-[#0066cc] dark:focus:ring-amber-500/50"
              />
            </div>

            {/* Pestañas de Filtro */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button
                type="button"
                onClick={() => setFilterTab('all')}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  filterTab === 'all'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-[#1d1915] text-slate-700 dark:text-neutral-300 hover:bg-slate-100'
                }`}
              >
                Todas · {notifications.length}
              </button>

              <button
                type="button"
                onClick={() => setFilterTab('unread')}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  filterTab === 'unread'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-[#1d1915] text-slate-700 dark:text-neutral-300 hover:bg-slate-100'
                }`}
              >
                No leídas · {unreadCount}
              </button>

              <button
                type="button"
                onClick={() => setFilterTab('answers')}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  filterTab === 'answers'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-[#1d1915] text-slate-700 dark:text-neutral-300 hover:bg-slate-100'
                }`}
              >
                Respuestas
              </button>

              <button
                type="button"
                onClick={() => setFilterTab('corrections')}
                className={`px-3 py-1.5 rounded-xl font-bold whitespace-nowrap transition-all ${
                  filterTab === 'corrections'
                    ? 'bg-blue-600 text-white dark:bg-amber-500 dark:text-slate-950 shadow-sm'
                    : 'bg-white dark:bg-[#1d1915] text-slate-700 dark:text-neutral-300 hover:bg-slate-100'
                }`}
              >
                Correcciones
              </button>
            </div>
          </div>

          {/* Listado de Notificaciones */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-3">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-12 text-slate-400 dark:text-neutral-500 space-y-2">
                <Bell className="w-8 h-8 mx-auto opacity-40" />
                <p className="text-xs">No hay notificaciones para este filtro.</p>
              </div>
            ) : (
              filteredNotifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer relative group ${
                    notif.isUnread
                      ? 'bg-blue-50/40 dark:bg-amber-950/20 border-blue-200/80 dark:border-amber-600/40 shadow-sm'
                      : 'bg-white dark:bg-[#181512] border-slate-200/80 dark:border-[#2a241e] hover:border-slate-300 dark:hover:border-[#3a3025]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`px-2 py-0.5 rounded-md text-[9px] font-bold ${
                          notif.type === 'answer'
                            ? 'bg-blue-100 dark:bg-blue-950/60 text-blue-700 dark:text-blue-400'
                            : notif.type === 'correction'
                            ? 'bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-400'
                            : notif.type === 'publication'
                            ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-400'
                            : notif.type === 'guide'
                            ? 'bg-purple-100 dark:bg-purple-950/60 text-purple-700 dark:text-purple-400'
                            : 'bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-400'
                        }`}
                      >
                        {notif.badgeLabel}
                      </span>
                      {notif.isUnread && (
                        <span className="w-2 h-2 rounded-full bg-blue-600 dark:bg-amber-500 animate-pulse" />
                      )}
                    </div>

                    <span className="text-[10px] text-slate-400 dark:text-neutral-500 font-mono">
                      {notif.timeAgo}
                    </span>
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-neutral-100 group-hover:text-blue-600 dark:group-hover:text-amber-400 transition-colors">
                    {notif.title}
                  </h3>

                  <p className="text-[11px] text-slate-600 dark:text-neutral-400 mt-1 line-clamp-2 leading-relaxed">
                    {notif.snippet}
                  </p>

                  <div className="flex items-center justify-between pt-2.5 mt-2 border-t border-slate-100 dark:border-[#221c17] text-[10px]">
                    <span className="text-slate-400 dark:text-neutral-500">
                      {notif.isUnread ? 'Click para abrir y marcar leída' : 'Leída'}
                    </span>
                    <span className="text-blue-600 dark:text-amber-400 font-bold flex items-center gap-0.5 group-hover:translate-x-0.5 transition-transform">
                      Ver detalle <ChevronRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Actions */}
          <div className="p-4 border-t border-slate-200 dark:border-[#241e18] bg-slate-50/50 dark:bg-[#181512] flex items-center justify-between shrink-0">
            <button
              type="button"
              onClick={markAllAsRead}
              className="text-xs font-bold text-slate-700 dark:text-neutral-300 hover:text-blue-600 dark:hover:text-amber-400 flex items-center gap-1.5"
            >
              <Check className="w-3.5 h-3.5" />
              <span>Marcar todo leído</span>
            </button>

            {onOpenPublicationReview && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenPublicationReview();
                }}
                className="text-xs font-bold text-blue-600 dark:text-amber-400 hover:underline flex items-center gap-1"
              >
                <span>Ver estado publicaciones</span>
                <ExternalLink className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

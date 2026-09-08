import { useNavigate } from 'react-router-dom'
import { BellOff, CalendarCheck, CheckCheck, Eye, FileCheck2, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { useToast } from '../context/ToastContext'
import { ScreenBody, ScreenCode, ScreenHeader } from '../components/layout/Screen'
import { EmptyState } from '../components/ui/Primitives'
import Button from '../components/ui/Button'

const TYPE_STYLE = {
  entrevista: { icon: CalendarCheck, tint: '#0B5C4B', bg: '#EAF3EF' },
  perfil: { icon: Eye, tint: '#2A5CA8', bg: '#E8EFF9' },
  recomendacion: { icon: Sparkles, tint: '#B26A00', bg: '#FDF3E4' },
  postulacion: { icon: FileCheck2, tint: '#0F7A63', bg: '#EAF3EF' },
}

/** UI-016 — Notificaciones. */
export default function NotificationsPage() {
  const navigate = useNavigate()
  const { notifications, unreadCount, markNotificationRead, markAllNotificationsRead, applicationForJob } = useApp()
  const { toast } = useToast()

  const open = (item) => {
    markNotificationRead(item.id)
    if (item.type === 'recomendacion' && !item.jobId) return navigate('/app/buscar?area=Tecnolog%C3%ADa')
    if (item.jobId) {
      const application = applicationForJob(item.jobId)
      if (item.type === 'entrevista' && application) return navigate(`/app/postulaciones/${application.id}`)
      return navigate(`/app/oferta/${item.jobId}`)
    }
    return navigate('/app/buscar')
  }

  return (
    <>
      <ScreenCode code="UI-016" name="Notificaciones" />
      <ScreenHeader
        title="Notificaciones"
        subtitle={unreadCount > 0 ? `${unreadCount} sin leer` : 'Todo al día'}
        onBack={() => navigate(-1)}
        right={
          unreadCount > 0 ? (
            <button
              type="button"
              onClick={() => {
                markAllNotificationsRead()
                toast('Notificaciones marcadas como leídas', { tone: 'info' })
              }}
              className="flex min-h-[40px] items-center gap-1.5 rounded-xl px-3 text-[13px] font-semibold text-pine-600 transition-colors hover:bg-pine-50"
            >
              <CheckCheck size={16} aria-hidden="true" />
              Marcar todas
            </button>
          ) : null
        }
      />

      <ScreenBody>
        {notifications.length === 0 ? (
          <EmptyState
            icon={BellOff}
            title="Sin notificaciones"
            body="Te avisaremos cuando una empresa revise tu perfil o aparezcan empleos que coincidan contigo."
            action={<Button full onClick={() => navigate('/app/buscar')}>Buscar empleos</Button>}
          />
        ) : (
          <ul className="space-y-2 pt-3">
            {notifications.map((item) => {
              const style = TYPE_STYLE[item.type] || TYPE_STYLE.recomendacion
              const Icon = style.icon
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => open(item)}
                    className={[
                      'flex w-full items-start gap-3 rounded-card border p-3.5 text-left transition-colors',
                      item.read
                        ? 'border-ink-line bg-white hover:border-pine-300'
                        : 'border-pine-200 bg-pine-50/60 hover:bg-pine-50',
                    ].join(' ')}
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
                      style={{ background: style.bg, color: style.tint }}
                    >
                      <Icon size={19} aria-hidden="true" />
                    </span>

                    <span className="min-w-0 flex-1">
                      <span className="flex items-start gap-2">
                        <span
                          className={[
                            'block flex-1 text-[14px] leading-snug text-ink',
                            item.read ? 'font-medium' : 'font-bold',
                          ].join(' ')}
                        >
                          {item.title}
                        </span>
                        {!item.read ? (
                          <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-pine-600" aria-label="Sin leer" />
                        ) : null}
                      </span>
                      <span className="mt-1 block text-[13px] leading-relaxed text-ink-soft">{item.body}</span>
                      <span className="mt-1.5 block text-[12px] text-ink-mute">
                        {item.time}
                        {!item.read ? ' · Sin leer' : ''}
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </ScreenBody>
    </>
  )
}

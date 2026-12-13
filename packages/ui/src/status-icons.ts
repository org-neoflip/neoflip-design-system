import { CircleCheck, CircleX, Info, TriangleAlert } from 'lucide-react'

/** Ícones por status: o estado nunca depende só da cor. Compartilhado por Alert e Toast. */
export const STATUS_ICONS = { ok: CircleCheck, warn: TriangleAlert, err: CircleX, info: Info } as const
export type FeedbackStatus = keyof typeof STATUS_ICONS

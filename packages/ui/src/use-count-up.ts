import { useEffect, useRef, useState } from 'react'

/** Movimento reduzido ligado no sistema (atualiza se o usuario mudar). */
export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)')
    if (!mq) return
    const on = () => setReduced(mq.matches)
    mq.addEventListener?.('change', on)
    return () => mq.removeEventListener?.('change', on)
  }, [])
  return reduced
}

export interface CountUpOptions {
  /** Duracao da animacao em ms. */
  duration?: number
  /** Casas decimais exibidas. */
  decimals?: number
  /** Desliga a animacao (alem de prefers-reduced-motion). */
  disabled?: boolean
}

/**
 * Contagem animada ate `target` (regra 9 da norma): sobe do valor anterior ao novo
 * com easing. Retorna o numero atual; formate com toFixed(decimals) ou Intl.
 * Em prefers-reduced-motion, pula direto para o alvo.
 */
export function useCountUp(target: number, { duration = 700, decimals = 0, disabled = false }: CountUpOptions = {}) {
  const reduced = usePrefersReducedMotion()
  const [value, setValue] = useState(target)
  const fromRef = useRef(target)
  const rafRef = useRef(0)
  useEffect(() => {
    if (disabled || reduced || target === fromRef.current) {
      fromRef.current = target
      setValue(target)
      return
    }
    const from = fromRef.current
    const t0 = performance.now()
    const tick = (now: number) => {
      const p = Math.min(1, (now - t0) / duration)
      const eased = 1 - Math.pow(1 - p, 3)
      const v = from + (target - from) * eased
      setValue(Number(v.toFixed(decimals + 2)))
      if (p < 1) rafRef.current = requestAnimationFrame(tick)
      else fromRef.current = target
    }
    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [target, duration, decimals, disabled, reduced])
  return value
}

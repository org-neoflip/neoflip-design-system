import '@testing-library/jest-dom/vitest'
import * as matchers from 'vitest-axe/matchers'
import { expect } from 'vitest'
expect.extend(matchers)
// O ResponsiveContainer do Recharts precisa de ResizeObserver (o jsdom não tem).
globalThis.ResizeObserver ??= class { observe() {} unobserve() {} disconnect() {} }

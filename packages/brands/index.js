// Mapa de logos e marcas. Os caminhos são URLs de arquivo; o produto copia ou serve os arquivos
// (por exemplo, import do caminho `@org-neoflip/brands/assets/...` pelo bundler).
const u = (p) => new URL(p, import.meta.url).href

export const products = ['flipguard', 'flipmine', 'flipops', 'neoflip-framework', 'neoflip-hub']

/** Logo horizontal (lockup) e marca isolada (mark) de cada produto. */
export const productAssets = Object.fromEntries(
  products.map((p) => [
    p,
    {
      lockupSvg: u(`./assets/products/${p}-lockup.svg`),
      lockupPng: u(`./assets/products/${p}-lockup.png`),
      markPng: u(`./assets/products/${p}-mark.png`),
    },
  ]),
)

export const neoflip = {
  mark: u('./assets/neoflip/mark.png'),
  wordmark: u('./assets/neoflip/wordmark.png'),
  icon: u('./assets/neoflip/icon-v4.svg'),
}

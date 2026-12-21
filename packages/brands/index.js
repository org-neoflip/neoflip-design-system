// Mapa de logos e marcas. Os caminhos são URLs de arquivo; o produto copia ou serve os arquivos
// (por exemplo, import do caminho `@org-neoflip/brands/assets/...` pelo bundler).
const u = (p) => new URL(p, import.meta.url).href

export const products = ['flipguard', 'flipmine', 'flipops', 'neoflip-framework', 'neoflip-hub', 'neoflip-intelligence', 'neoflip-one']

const intelligenceAsset = (file) => u(`./assets/products/neoflip-intelligence/${file}`)

/** Logo horizontal (lockup) e marca isolada (mark) de cada produto. */
export const productAssets = Object.fromEntries(
  products.map((p) => [
    p,
    p === 'neoflip-intelligence'
      ? {
          lockupSvg: intelligenceAsset('lockup.svg'),
          lockupPng: intelligenceAsset('lockup.png'),
          markPng: intelligenceAsset('mark.png'),
          lockupOnDarkSvg: intelligenceAsset('lockup-on-dark.svg'),
          lockupOnDarkPng: intelligenceAsset('lockup-on-dark.png'),
          markSvg: intelligenceAsset('mark.svg'),
          markOnDarkSvg: intelligenceAsset('mark-on-dark.svg'),
          markOnDarkPng: intelligenceAsset('mark-on-dark.png'),
          faviconSvg: intelligenceAsset('favicon.svg'),
          faviconIco: intelligenceAsset('favicon.ico'),
          icon180Png: intelligenceAsset('icon-180.png'),
          icon192Png: intelligenceAsset('icon-192.png'),
          icon512Png: intelligenceAsset('icon-512.png'),
          paletteJson: intelligenceAsset('palette.json'),
          paletteCss: intelligenceAsset('palette.css'),
        }
      : {
          lockupSvg: u(`./assets/products/${p}-lockup.svg`),
          lockupPng: u(`./assets/products/${p}-lockup.png`),
          markPng: u(`./assets/products/${p}-mark.png`),
        },
  ]),
)

/** Gradiente de assinatura de cada produto (selo do marketplace, faixa do cartão de licença).
 *  São cores de marca — propositalmente fora dos tokens. flipops/flipguard/flipmine vêm do wireframe aprovado;
 *  hub e framework derivam da marca NeoFlip e podem ser ajustados pelos sócios. */
export const productGradients = {
  flipops: 'linear-gradient(135deg,#4F46E5,#7C3AED)',
  flipguard: 'linear-gradient(135deg,#0F766E,#0AF5C8)',
  flipmine: 'linear-gradient(135deg,#0891B2,#22D3EE)',
  'neoflip-hub': 'linear-gradient(135deg,#1E6BFF,#7C3AED)',
  'neoflip-framework': 'linear-gradient(135deg,#0B1230,#1E6BFF)',
  'neoflip-one': 'linear-gradient(135deg,#0EA5E9,#1D4ED8)',
  'neoflip-intelligence': 'linear-gradient(135deg,#00BFE6 0%,#1253DD 48%,#00A5F0 100%)',
}

export const neoflip = {
  mark: u('./assets/neoflip/mark.png'),
  wordmark: u('./assets/neoflip/wordmark.png'),
  icon: u('./assets/neoflip/icon-v4.svg'),
}

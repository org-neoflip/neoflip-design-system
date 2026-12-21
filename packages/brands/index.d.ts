export declare const products: readonly string[]
export declare interface ProductAssets {
  lockupSvg: string
  lockupPng: string
  markPng: string
  lockupOnDarkSvg?: string
  lockupOnDarkPng?: string
  markSvg?: string
  markOnDarkSvg?: string
  markOnDarkPng?: string
  faviconSvg?: string
  faviconIco?: string
  icon180Png?: string
  icon192Png?: string
  icon512Png?: string
  paletteJson?: string
  paletteCss?: string
}
export declare const productAssets: Record<string, ProductAssets>
export declare const productGradients: Record<string, string>
export declare const neoflip: { mark: string; wordmark: string; icon: string }

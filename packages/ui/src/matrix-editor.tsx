import { Switch } from './switch.js'

export interface MatrixAxis {
  key: string
  label: string
}

export interface MatrixEditorProps {
  /** Entidades das linhas (ex.: perfis de origem). */
  rows: MatrixAxis[]
  /** Entidades das colunas (ex.: perfis de destino). */
  columns: MatrixAxis[]
  /** Células ligadas, chaveadas por `matrixKey(rowKey, columnKey)` ("linha:coluna"). Ausente = desligada. */
  value: Record<string, boolean>
  /** Chamado ao ligar/desligar uma célula. Sem ele a matriz fica só de leitura visual. */
  onChange?: (rowKey: string, columnKey: string, checked: boolean) => void
  /** Rótulo do canto superior esquerdo: o que as linhas representam (ex.: "Perfil de origem"). */
  rowCaption: string
  /** Nome acessível da tabela, lido por leitores de tela (ex.: "Regras de criação de conversas"). */
  caption: string
  /**
   * Nome acessível de cada chave — o interruptor não tem texto visível, então este texto É o nome do controle.
   * Recebe os rótulos de linha e coluna; padrão: "linha → coluna". Escreva a regra de negócio:
   * "(linha, coluna) => `${linha} pode enviar mensagens para ${coluna}`".
   */
  cellLabel?: (rowLabel: string, columnLabel: string) => string
  /** Desabilita todas as chaves (visualização ou permissão insuficiente). */
  readOnly?: boolean
}

/** Chave de uma célula da matriz: "linha:coluna". */
export function matrixKey(rowKey: string, columnKey: string): string {
  return `${rowKey}:${columnKey}`
}

/**
 * Editor de matriz binária N×N (perfil × permissão, origem × destino, recurso × papel):
 * relação ligada/desligada por cruzamento, com interruptor em cada célula.
 * Tabela de verdade (th com scope) para leitores de tela anunciarem linha e coluna;
 * cabeçalho e primeira coluna fixos em matrizes grandes.
 *
 * Use quando a relação é binária entre duas listas de entidades. Para permissões com
 * granularidade por ação (ver/editar/excluir), uma coluna por ação com a linha sendo
 * o par perfil+recurso; para poucos perfis ou regras com texto livre, prefira formulário em linha.
 * A decisão de aplicar na hora ou num botão Salvar é do produto — recomendado: edição em lote
 * com Salvar/Cancelar e resumo das mudanças pendentes.
 */
export function MatrixEditor({ rows, columns, value, onChange, rowCaption, caption, cellLabel, readOnly }: MatrixEditorProps) {
  const name = cellLabel ?? ((r, c) => `${r} → ${c}`)
  return (
    <div className="nf-matrix">
      <table className="nf-matrix__table">
        <caption className="nf-sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col" className="nf-matrix__corner">{rowCaption}</th>
            {columns.map((c) => (
              <th key={c.key} scope="col" className="nf-matrix__colhead">{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.key}>
              <th scope="row" className="nf-matrix__rowhead">{r.label}</th>
              {columns.map((c) => {
                const on = Boolean(value[matrixKey(r.key, c.key)])
                return (
                  <td key={c.key} className="nf-matrix__cell">
                    <Switch
                      label={<span className="nf-sr-only">{name(r.label, c.label)}</span>}
                      checked={on}
                      disabled={readOnly || !onChange}
                      onCheckedChange={(checked) => onChange?.(r.key, c.key, checked)}
                    />
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

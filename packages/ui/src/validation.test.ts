import { describe, expect, it } from 'vitest'
import {
  celular, cep, cnpj, composeValidators, email, maskCelular, maskCep, maskCnpj,
  maskTelefone, onlyDigits, required, telefone,
} from './validation'

describe('máscaras progressivas', () => {
  it('cep formata conforme a digitação', () => {
    expect(maskCep('0')).toBe('0')
    expect(maskCep('01310')).toBe('01310')
    expect(maskCep('01310100')).toBe('01310-100')
    expect(maskCep('01310100123')).toBe('01310-100') // trunca em 8 dígitos
    expect(maskCep('01310-100')).toBe('01310-100') // reformatar valor já mascarado
  })

  it('cnpj formata 00.000.000/0000-00', () => {
    expect(maskCnpj('1')).toBe('1')
    expect(maskCnpj('12345')).toBe('12.345')
    expect(maskCnpj('12345678')).toBe('12.345.678')
    expect(maskCnpj('123456780001')).toBe('12.345.678/0001')
    expect(maskCnpj('12345678000190')).toBe('12.345.678/0001-90')
    expect(maskCnpj('12.345.678/0001-90')).toBe('12.345.678/0001-90')
  })

  it('telefone formata fixo com 10 dígitos e celular com 11', () => {
    expect(maskTelefone('1')).toBe('(1')
    expect(maskTelefone('11')).toBe('(11')
    expect(maskTelefone('119')).toBe('(11) 9')
    expect(maskTelefone('1133224455')).toBe('(11) 3322-4455')
    expect(maskTelefone('11987654321')).toBe('(11) 98765-4321')
    expect(maskTelefone('')).toBe('')
  })

  it('celular usa sempre o formato com nono dígito', () => {
    expect(maskCelular('1198765432')).toBe('(11) 98765-432')
    expect(maskCelular('11987654321')).toBe('(11) 98765-4321')
  })

  it('onlyDigits remove tudo que não é dígito', () => {
    expect(onlyDigits('(11) 98765-4321')).toBe('11987654321')
  })
})

describe('validadores', () => {
  it('required rejeita vazio e brancos, aceita conteúdo', () => {
    expect(required('')).toBe('Campo obrigatório')
    expect(required('   ')).toBe('Campo obrigatório')
    expect(required('a')).toBeNull()
  })

  it('email valida formato e aceita vazio (opcional)', () => {
    expect(email('')).toBeNull()
    expect(email('jp@neoflip.com.br')).toBeNull()
    expect(email('jp@neoflip')).toMatch(/e-mail/)
    expect(email('jpnoflip.com')).toMatch(/e-mail/)
    expect(email('jp @neoflip.com')).toMatch(/e-mail/)
  })

  it('cep exige 8 dígitos e aceita vazio', () => {
    expect(cep('')).toBeNull()
    expect(cep('01310-100')).toBeNull()
    expect(cep('01310100')).toBeNull()
    expect(cep('01310')).toMatch(/CEP inválido/)
  })

  it('cnpj valida dígitos verificadores de verdade', () => {
    expect(cnpj('')).toBeNull()
    // CNPJ real válido (formato e DV)
    expect(cnpj('04.252.011/0001-10')).toBeNull()
    expect(cnpj('04252011000110')).toBeNull()
    // DV adulterado
    expect(cnpj('04.252.011/0001-11')).toMatch(/CNPJ inválido/)
    // dígitos repetidos nunca são válidos
    expect(cnpj('11.111.111/1111-11')).toMatch(/CNPJ inválido/)
    expect(cnpj('00.000.000/0000-00')).toMatch(/CNPJ inválido/)
    // tamanho errado
    expect(cnpj('123')).toMatch(/CNPJ inválido/)
  })

  it('celular exige 11 dígitos com nono dígito e DDD válido', () => {
    expect(celular('')).toBeNull()
    expect(celular('(11) 98765-4321')).toBeNull()
    expect(celular('11987654321')).toBeNull()
    expect(celular('(11) 3322-4455')).toMatch(/Celular inválido/) // fixo não é celular
    expect(celular('(01) 98765-4321')).toMatch(/Celular inválido/) // DDD inexistente
    expect(celular('(11) 88765-4321')).toMatch(/Celular inválido/) // sem nono dígito
  })

  it('telefone aceita fixo e celular', () => {
    expect(telefone('')).toBeNull()
    expect(telefone('(11) 3322-4455')).toBeNull()
    expect(telefone('(11) 98765-4321')).toBeNull()
    expect(telefone('33224455')).toMatch(/Telefone inválido/)
  })
})

describe('composeValidators', () => {
  it('devolve o primeiro erro e valida campo obrigatório com formato', () => {
    const campo = composeValidators(required, cnpj)
    expect(campo('')).toBe('Campo obrigatório')
    expect(campo('123')).toMatch(/CNPJ inválido/)
    expect(campo('04.252.011/0001-10')).toBeNull()
  })

  it('sem required o campo opcional vazio passa', () => {
    const campo = composeValidators(email)
    expect(campo('')).toBeNull()
    expect(campo('lixo')).toMatch(/e-mail/)
  })
})

// GERADO por scripts/sync-error-messages.mjs a partir de catalog/error-messages.json
// do repositório org-neoflip/neoflip-engineering-standards — não edite à mão.
// Fonte única do texto ao usuário: catalog/error-messages.yaml (normas/api-erros.md).
export const ERROR_MESSAGES = {
  "_gerado": "GERADO de catalog/error-messages.yaml por scripts/build_logging_catalogs.py. Não edite. CONFIDENCIAL | Propriedade intelectual da NeoFlip.",
  "versao": 1,
  "prefixo_type": "tag:neoflip.com.br,2026:problem:",
  "padrao_por_status": {
    "400": "request.invalid",
    "401": "auth.unauthenticated",
    "403": "auth.forbidden",
    "404": "resource.not_found",
    "409": "resource.conflict",
    "413": "request.too_large",
    "422": "validation.invalid_input",
    "423": "auth.locked",
    "429": "rate.limited",
    "500": "server.internal",
    "502": "upstream.unavailable",
    "503": "server.unavailable",
    "504": "upstream.timeout"
  },
  "padrao_4xx": "request.invalid",
  "padrao_5xx": "server.internal",
  "padrao_cliente": "client.unexpected",
  "mensagens": [
    {
      "code": "request.invalid",
      "origem": "api",
      "status": 400,
      "variante": "validation",
      "titulo": "Não foi possível processar o pedido",
      "mensagem": "Os dados enviados não puderam ser processados.",
      "acao": "Recarregue a página e tente de novo.",
      "retryable": false
    },
    {
      "code": "auth.unauthenticated",
      "origem": "api",
      "status": 401,
      "variante": "unauthorized",
      "titulo": "Sessão expirada",
      "mensagem": "Sua sessão expirou ou ainda não foi iniciada.",
      "acao": "Entre novamente para continuar.",
      "retryable": false
    },
    {
      "code": "auth.invalid_credentials",
      "origem": "api",
      "status": 401,
      "variante": "unauthorized",
      "titulo": "Não foi possível entrar",
      "mensagem": "E-mail ou senha incorretos.",
      "acao": "Confira os dados e tente de novo. Se esqueceu a senha, use “Esqueci minha senha”.",
      "retryable": false
    },
    {
      "code": "auth.forbidden",
      "origem": "api",
      "status": 403,
      "variante": "forbidden",
      "titulo": "Acesso negado",
      "mensagem": "Você não tem permissão para esta ação.",
      "acao": "Se precisa dela para o seu trabalho, peça acesso ao administrador da sua organização.",
      "retryable": false
    },
    {
      "code": "auth.csrf_invalid",
      "origem": "api",
      "status": 403,
      "variante": "forbidden",
      "titulo": "Página desatualizada",
      "mensagem": "Por segurança, esta ação precisa de uma página atualizada.",
      "acao": "Recarregue a página e repita a ação.",
      "retryable": false
    },
    {
      "code": "auth.locked",
      "origem": "api",
      "status": 423,
      "variante": "forbidden",
      "titulo": "Conta bloqueada temporariamente",
      "mensagem": "Depois de várias tentativas de senha errada, sua conta ficou bloqueada por alguns minutos.",
      "acao": "Aguarde o tempo indicado e tente de novo, ou use \"Esqueci minha senha\".",
      "retryable": true
    },
    {
      "code": "resource.not_found",
      "origem": "api",
      "status": 404,
      "variante": "not_found",
      "titulo": "Não encontrado",
      "mensagem": "Não encontramos o que você procurou. O endereço pode estar errado ou o registro foi removido.",
      "acao": "Confira o endereço ou volte para a lista.",
      "retryable": false
    },
    {
      "code": "resource.conflict",
      "origem": "api",
      "status": 409,
      "variante": "conflict",
      "titulo": "Alteração em conflito",
      "mensagem": "Este registro foi alterado por outra pessoa enquanto você editava.",
      "acao": "Recarregue para ver a versão atual e refaça a alteração.",
      "retryable": false
    },
    {
      "code": "resource.duplicate",
      "origem": "api",
      "status": 409,
      "variante": "conflict",
      "titulo": "Registro já existe",
      "mensagem": "Já existe um registro com estes dados.",
      "acao": "Confira se ele já está cadastrado ou altere os dados informados.",
      "retryable": false
    },
    {
      "code": "request.too_large",
      "origem": "api",
      "status": 413,
      "variante": "validation",
      "titulo": "Arquivo muito grande",
      "mensagem": "O arquivo ou os dados enviados passam do tamanho permitido.",
      "acao": "Envie um arquivo menor ou divida o conteúdo em partes.",
      "retryable": false
    },
    {
      "code": "validation.invalid_input",
      "origem": "api",
      "status": 422,
      "variante": "validation",
      "titulo": "Dados para corrigir",
      "mensagem": "Alguns campos precisam de correção.",
      "acao": "Revise os campos destacados e tente de novo.",
      "retryable": false
    },
    {
      "code": "rate.limited",
      "origem": "api",
      "status": 429,
      "variante": "rate_limited",
      "titulo": "Muitas tentativas",
      "mensagem": "Você fez muitas tentativas em pouco tempo.",
      "acao": "Aguarde um momento e tente novamente.",
      "retryable": true
    },
    {
      "code": "server.internal",
      "origem": "api",
      "status": 500,
      "variante": "server",
      "titulo": "Algo deu errado",
      "mensagem": "Tivemos um problema do nosso lado ao concluir esta ação.",
      "acao": "Tente novamente. Se continuar, fale com o suporte.",
      "retryable": true
    },
    {
      "code": "upstream.unavailable",
      "origem": "api",
      "status": 502,
      "variante": "server",
      "titulo": "Serviço parceiro indisponível",
      "mensagem": "Não conseguimos falar com um serviço necessário para esta ação.",
      "acao": "Tente novamente em alguns minutos.",
      "retryable": true
    },
    {
      "code": "server.unavailable",
      "origem": "api",
      "status": 503,
      "variante": "server",
      "titulo": "Serviço indisponível",
      "mensagem": "O serviço está temporariamente indisponível.",
      "acao": "Tente novamente em alguns minutos.",
      "retryable": true
    },
    {
      "code": "upstream.timeout",
      "origem": "api",
      "status": 504,
      "variante": "timeout",
      "titulo": "Tempo esgotado",
      "mensagem": "Um serviço necessário demorou demais para responder.",
      "acao": "Tente novamente. Se repetir, fale com o suporte.",
      "retryable": true
    },
    {
      "code": "network.offline",
      "origem": "cliente",
      "status": null,
      "variante": "offline",
      "titulo": "Sem conexão",
      "mensagem": "Não conseguimos falar com o servidor.",
      "acao": "Verifique sua conexão com a internet e tente novamente.",
      "retryable": true
    },
    {
      "code": "request.timeout",
      "origem": "cliente",
      "status": null,
      "variante": "timeout",
      "titulo": "Tempo esgotado",
      "mensagem": "O servidor não respondeu a tempo.",
      "acao": "Tente novamente em instantes.",
      "retryable": true
    },
    {
      "code": "client.unexpected",
      "origem": "cliente",
      "status": null,
      "variante": "server",
      "titulo": "Algo deu errado",
      "mensagem": "Não foi possível concluir esta ação.",
      "acao": "Tente novamente. Se continuar, fale com o suporte.",
      "retryable": true
    },
    {
      "code": "field.required",
      "origem": "campo",
      "status": null,
      "variante": "validation",
      "titulo": "Campo obrigatório",
      "mensagem": "Preencha este campo.",
      "acao": "Informe um valor para continuar.",
      "retryable": false
    },
    {
      "code": "field.invalid_format",
      "origem": "campo",
      "status": null,
      "variante": "validation",
      "titulo": "Formato inválido",
      "mensagem": "O valor não está no formato esperado.",
      "acao": "Confira o exemplo do campo e corrija.",
      "retryable": false
    },
    {
      "code": "field.too_long",
      "origem": "campo",
      "status": null,
      "variante": "validation",
      "titulo": "Texto longo demais",
      "mensagem": "O valor passa do tamanho permitido.",
      "acao": "Encurte o texto e tente de novo.",
      "retryable": false
    },
    {
      "code": "field.out_of_range",
      "origem": "campo",
      "status": null,
      "variante": "validation",
      "titulo": "Valor fora do permitido",
      "mensagem": "O valor está fora do intervalo aceito.",
      "acao": "Informe um valor dentro do limite indicado no campo.",
      "retryable": false
    },
    {
      "code": "field.duplicate",
      "origem": "campo",
      "status": null,
      "variante": "validation",
      "titulo": "Valor já cadastrado",
      "mensagem": "Já existe um cadastro com este valor.",
      "acao": "Use outro valor ou localize o cadastro existente.",
      "retryable": false
    }
  ]
} as const

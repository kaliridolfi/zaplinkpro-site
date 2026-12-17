# ZapLink Pro — Site

Site institucional do ZapLink Pro, publicado em **zaplinkpro.com.br** pela Vercel.

## Páginas

- `/` — página inicial
- `/privacidade` — política de privacidade (URL usada no app da Meta)
- `/termos` — termos de uso (URL usada no app da Meta)
- `/exclusao-de-dados` — instruções de exclusão de dados

O sistema (CRM + API) vive no repositório `zaplinkpro-crm` e será publicado em `app.zaplinkpro.com.br`.

## Landing teaser e lista de espera

Enquanto o produto não é lançado, a página inicial é um teaser com lista de espera
(sem promessa de acesso imediato nem data de lançamento).

O formulário envia para `POST /api/lista-espera`, que repassa cada cadastro como
JSON para o destino configurado na variável de ambiente **`WAITLIST_WEBHOOK_URL`**
(destino escolhido: web app do Google Apps Script gravando na planilha
“ZapLink Pro — Lista de espera”). Opcionalmente, **`WAITLIST_WEBHOOK_TOKEN`** é
enviado no campo `token` do corpo JSON — o Apps Script não lê o header
`Authorization` — e também como `Authorization: Bearer`, para webhooks genéricos.
Como o Apps Script responde HTTP 200 mesmo recusando (`{ "ok": false }`), a rota
confere o corpo da resposta e só confirma o cadastro ao visitante se o destino
responder `{ "ok": true }`.

> ⚠️ Sem `WAITLIST_WEBHOOK_URL` configurada, a API responde 503 e **nenhum cadastro
> é gravado** (falha fechada, sem simular sucesso). Configure e teste o destino
> antes de publicar esta versão em produção.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Deploy

Importar este repositório na Vercel com as configurações padrão do Next.js (sem Root Directory) e ligar o domínio `zaplinkpro.com.br`, com `www` redirecionando para o domínio principal.

# ZapLink Pro — Site

Site institucional do ZapLink Pro, publicado em **zaplinkpro.com.br** pela Vercel.

## Páginas

- `/` — página inicial
- `/privacidade` — política de privacidade (URL usada no app da Meta)
- `/termos` — termos de uso (URL usada no app da Meta)
- `/exclusao-de-dados` — instruções de exclusão de dados

O sistema (CRM + API) vive no repositório `zaplinkpro-crm` e será publicado em `app.zaplinkpro.com.br`. Os botões de entrada deste site já apontam para esse subdomínio.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Deploy

Importar este repositório na Vercel com as configurações padrão do Next.js (sem Root Directory) e ligar o domínio `zaplinkpro.com.br`, com `www` redirecionando para o domínio principal.

# Quiropraxia Ribeirão Preto

Site institucional da clínica de quiropraxia da Dra. Jessica Ferreguetti, em Ribeirão Preto — SP.

## Stack

- [Next.js 16](https://nextjs.org/) (App Router, Turbopack)
- TypeScript
- Tailwind CSS v4
- [shadcn/ui](https://ui.shadcn.com/)
- Framer Motion
- Lucide Icons

## Rodando localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) para o site público.

## Painel administrativo (leads)

O formulário de contato do site (quiz de qualificação) salva cada lead automaticamente. O painel para a equipe da clínica acompanhar e responder esses leads **não fica no mesmo endereço do site público** — ele vive em um subdomínio próprio, definido pela variável de ambiente `ADMIN_HOSTS`.

- **Local:** acesse [http://admin.localhost:3000](http://admin.localhost:3000) (funciona direto no Chrome/Edge, sem configurar nada)
- **Senha:** definida em `ADMIN_PASSWORD`, no arquivo `.env.local` (não versionado — cada pessoa que rodar o projeto define a sua)

### Variáveis de ambiente

Crie um arquivo `.env.local` (não versionado) com:

```bash
ADMIN_PASSWORD=escolha-uma-senha-forte
ADMIN_HOSTS=admin.localhost:3000
```

Em produção, `ADMIN_HOSTS` deve ser o subdomínio real do painel (ex: `painel.quiropraxiaribeiraopreto.com.br`), sem porta.

Os leads ficam salvos em `data/leads.json`, no servidor — esse arquivo **não é versionado** (contém dados pessoais de pacientes) e é criado automaticamente no primeiro envio do formulário.

### Testando no celular (rede local)

1. Descubra o IP local do computador (o próprio `next dev` mostra em "Network:", ex: `192.168.x.x`).
2. Adicione no `.env.local`:
   ```bash
   DEV_LAN_IP=192.168.x.x
   ```
   Isso libera o hot-reload do modo dev pra esse IP (sem isso, o Next.js bloqueia por segurança e a página fica em branco no celular).
3. No celular, na mesma rede Wi-Fi, acesse `http://192.168.x.x:3000` — é o site público.
4. Pra testar o **painel admin** também pelo celular, como ele depende de outro host (subdomínio), rode uma segunda instância numa porta separada:
   ```bash
   ADMIN_HOSTS=admin.localhost:3000,192.168.x.x:3001 npm run dev -- -p 3001
   ```
   (no PowerShell: `$env:NEXT_DIST_DIR=".next-admin"; $env:ADMIN_HOSTS="admin.localhost:3000,192.168.x.x:3001"; npm run dev -- -p 3001`)
   e acesse `http://192.168.x.x:3001` no celular.

## Deploy (Vercel)

1. Importe o repositório na Vercel.
2. Em **Settings → Domains**, adicione o domínio principal do site e, quando for usar o painel com domínio próprio, adicione também o subdomínio (ex: `painel.seudominio.com.br`) apontando para o **mesmo projeto**.
3. Em **Settings → Environment Variables**, defina `ADMIN_PASSWORD` e `ADMIN_HOSTS` (com o subdomínio escolhido).
4. Redeploy.

> Sem um banco de dados configurado, os leads salvos em `data/leads.json` **não persistem entre deploys** na Vercel (o sistema de arquivos é efêmero em produção serverless). Para uso contínuo em produção, migrar esse armazenamento para um banco (Postgres, Supabase, etc.) é o próximo passo recomendado.

## Estrutura

```
src/
  app/
    (site)/        páginas do site público (usa Header/Footer)
    admin/          painel administrativo (protegido por login + subdomínio)
    api/            rotas de API (leads, autenticação)
  components/
    sections/       seções da landing page
    layout/         header, footer, botão flutuante do WhatsApp
    ui/             componentes shadcn/ui
    motion/         helpers de animação (Framer Motion)
  lib/              dados do site, configuração, utilitários
public/
  images/, videos/  mídia do site
```

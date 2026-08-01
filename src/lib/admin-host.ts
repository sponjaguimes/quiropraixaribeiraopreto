// Hosts (domínio:porta) autorizados a servir o painel administrativo.
// Em produção, defina ADMIN_HOSTS="painel.seudominio.com.br" nas variáveis
// de ambiente do servidor. Em desenvolvimento local, use
// http://admin.localhost:3000 — não precisa configurar nada, o Chrome/Edge
// já resolve qualquer *.localhost para 127.0.0.1 automaticamente.
export const ADMIN_HOSTS = (
  process.env.ADMIN_HOSTS ?? "admin.localhost:3000"
)
  .split(",")
  .map((h) => h.trim())
  .filter(Boolean);

const isProd = process.env.NODE_ENV === "production";

if (isProd && !process.env.ADMIN_PASSWORD) {
  throw new Error(
    "ADMIN_PASSWORD não configurada. Defina essa variável de ambiente antes de rodar em produção."
  );
}

// Fallback só existe fora de produção, para facilitar rodar o projeto
// localmente sem precisar criar um .env.local na primeira vez.
export const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "dev-only-quiropraxia";
export const ADMIN_COOKIE = "admin_session";

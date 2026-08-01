import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite rodar uma segunda instância de dev (porta 3001, só pra testar o
  // painel admin pela rede local) sem conflitar com a instância principal —
  // cada uma usa sua própria pasta de build.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  // Libera o hot-reload do modo dev quando acessado por outro IP da rede
  // local (necessário pra testar no celular). Defina DEV_LAN_IP no
  // .env.local com o IP mostrado pelo `next dev` (ex: 192.168.x.x). Não
  // afeta o build de produção.
  allowedDevOrigins: process.env.DEV_LAN_IP ? [process.env.DEV_LAN_IP] : [],
};

export default nextConfig;

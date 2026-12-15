// O sniic-design-system é distribuído já compilado para o cliente
// (`svelte/internal/client`), então os gráficos não renderizam no servidor.
// Desligamos o SSR e a aplicação roda como SPA.
export const ssr = false;

// Gera uma casca HTML por rota para o GitHub Pages servir os links diretos.
export const prerender = true;

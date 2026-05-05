# 🎬 CineCat

CineCat é uma aplicação web moderna de catálogo de filmes e séries, desenvolvida com Angular e inspirada na interface de plataformas de streaming premium como a Netflix. A aplicação consome a [API pública do TVMaze](https://www.tvmaze.com/api) para fornecer dados detalhados sobre séries, incluindo imagens, notas, sinopses e muito mais.

## 🚀 Funcionalidades

- **Navegação com Infinite Scroll:** A página inicial carrega novos filmes e séries de forma transparente e contínua à medida que o usuário rola a tela para baixo.
- **Busca em Tempo Real:** Pesquise por títulos específicos e veja os resultados correspondentes instantaneamente.
- **Filtros Avançados (Client-Side):** Filtre a lista de conteúdos carregados por **Gênero** (Ação, Comédia, etc.), **Ano de Lançamento**, e ordene por **Popularidade**, **Nota** ou **Nome**.
- **Lista "Assistir Depois" (Watch Later):** Salve suas obras favoritas em uma lista personalizada. Os dados são persistidos no navegador do usuário via LocalStorage, garantindo que não sejam perdidos ao recarregar a página.
- **Visualização Detalhada:** Acesse informações ricas sobre uma série, incluindo capa, arte de fundo (backdrop), canais de exibição, programação, gêneros e nota.
- **Loading Skeletons:** Esqueletos de carregamento animados são exibidos enquanto os dados estão sendo buscados da API, oferecendo uma experiência de usuário (UX) muito mais fluida.

## 🛠️ Tecnologias Utilizadas

O projeto foi construído focando em performance, arquitetura moderna e experiência de usuário:

- **[Angular 21](https://angular.dev/):** Framework principal do frontend.
- **Standalone Components:** Arquitetura mais limpa e enxuta, sem a necessidade de `NgModules`.
- **Angular Signals:** Gerenciamento de estado reativo altamente otimizado para a Lista "Assistir Depois" e filtros, proporcionando atualizações de UI precisas.
- **Vanilla CSS:** Estilização desenvolvida com CSS puro e variáveis CSS (Design System próprio), evitando dependência de bibliotecas de terceiros pesadas para o visual "Premium Dark Mode".
- **RxJS / HttpClient:** Gerenciamento eficiente das requisições assíncronas feitas à API do TVMaze.
- **[TVMaze API](https://www.tvmaze.com/api):** Backend de dados externo responsável por fornecer as informações do catálogo de entretenimento.

## 🏗️ Arquitetura da Aplicação

O projeto segue boas práticas de organização do Angular, dividindo responsabilidades entre Modelos, Serviços e Componentes de Apresentação (Dumb) / Inteligentes (Smart):

```text
src/app/
├── components/          # Componentes reutilizáveis (Dumb Components)
│   ├── header/          # Barra de navegação e input de busca
│   ├── loading-skeleton/# Placeholder animado para carregamento
│   └── movie-card/      # Card unitário contendo poster, nota e botão de ação
│
├── models/              # Interfaces TypeScript de domínio
│   └── show.model.ts    # Modelagem rigorosa das respostas da API do TVMaze
│
├── pages/               # Views/Rotas da aplicação (Smart Components)
│   ├── home/            # Lista principal com scroll infinito e filtros
│   ├── search/          # Resultados de busca
│   ├── show-detail/     # Página de informações expandidas
│   └── watch-later/     # Gerenciamento da lista de favoritos do usuário
│
├── services/            # Lógica de negócio e injeção de dependência
│   ├── api.service.ts         # Integração HTTP centralizada com a TVMaze API
│   └── watch-later.service.ts # Gerenciamento reativo da lista e persistência local (Signals + LocalStorage)
```

## ⚙️ Como Executar Localmente

### Pré-requisitos
- **Node.js** e **npm** instalados na sua máquina.

### Passo a Passo

1. **Clone ou navegue até o diretório do projeto:**
   ```bash
   cd /archlinux/home/lucas/Projects/cinecat
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm start
   ```

4. **Acesse no Navegador:**
   Abra seu navegador favorito e acesse [http://localhost:4200](http://localhost:4200). A aplicação recarregará automaticamente caso você altere qualquer arquivo fonte.

## 🌐 Deploy (Hospedagem)

A aplicação foi estruturada para ser facilmente hospedada na **Vercel**. Um arquivo `vercel.json` foi incluído na raiz do projeto contendo as regras de fallback (`rewrites`) necessárias para que o roteamento Client-Side (SPA) do Angular funcione perfeitamente em ambientes de produção.

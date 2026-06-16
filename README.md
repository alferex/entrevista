# Etapa 3 - Crawling e Unificacao de PDFs

Projeto em Node.js com TypeScript que acessa uma pagina alvo, extrai links de arquivos, baixa os arquivos encontrados, unifica os PDFs em um unico arquivo e disponibiliza esse resultado por HTTP.

## Requisitos

- Node.js 18 ou superior
- npm

## Instalacao

Na raiz do projeto, instale as dependencias:

```bash
npm install
```

## Rodando em desenvolvimento

No Git Bash, CMD ou terminal equivalente:

```bash
npm run dev
```

O servidor sera iniciado em:

```text
http://localhost:3000
```

No PowerShell do Windows, se aparecer erro de politica de execucao para `npm.ps1`, rode:

```powershell
npm.cmd run dev
```

## Endpoints

### Verificar API

```http
GET /
```

Resposta esperada:

```json
{
  "message": "API de crawling funcionando",
  "endpoints": ["/download"]
}
```

### Gerar e baixar PDF unificado

```http
GET /download
```

Esse endpoint executa o fluxo completo:

1. Acessa a pagina alvo configurada.
2. Extrai os links dos arquivos encontrados.
3. Baixa os arquivos para a pasta `downloads`.
4. Junta os PDFs em um unico arquivo.
5. Retorna o arquivo `arquivos-unificados.pdf` para download.

Exemplo no navegador:

```text
http://localhost:3000/download
```

Exemplo com curl:

```bash
curl -o arquivos-unificados.pdf http://localhost:3000/download
```

## Build e execucao em producao

Para compilar o TypeScript:

```bash
npm run build
```

Para executar a versao compilada:

```bash
npm start
```

No PowerShell, se necessario:

```powershell
npm.cmd run build
npm.cmd start
```

## Configuracao

As configuracoes principais ficam em `src/config.ts`:

```ts
export const config = {
  targetUrl: "http://omnissolucoes.com/teste3/",
  downloadsDir: "downloads",
  outputDir: "output",
  mergedFileName: "arquivos-unificados.pdf",
  port: 3000,
};
```

- `targetUrl`: pagina usada para extrair os links.
- `downloadsDir`: pasta onde os arquivos baixados sao salvos.
- `outputDir`: pasta onde o PDF final e gerado.
- `mergedFileName`: nome do PDF unificado.
- `port`: porta HTTP do servidor.

## Estrutura do projeto

```text
src/
  config.ts              Configuracoes da aplicacao
  server.ts              Entrada da aplicacao Express
  routes.ts              Rotas HTTP
  services/
    crawler.ts           Orquestra extracao, download e unificacao
    extractor.ts         Faz o scraping da pagina alvo
    downloader.ts        Baixa os arquivos encontrados
    merger.ts            Unifica os PDFs baixados
```

## Scripts

- `npm run dev`: inicia o servidor em modo desenvolvimento com reload.
- `npm run build`: compila o projeto TypeScript para a pasta `dist`.
- `npm start`: executa o projeto compilado.

## Observacoes

- A pasta `downloads` e limpa a cada nova execucao do fluxo.
- A pasta `output` tambem e limpa antes de gerar um novo PDF.
- Se nenhum arquivo for baixado, o endpoint `/download` retorna erro HTTP 500.
- Links quebrados durante o download sao registrados no console sem interromper automaticamente todos os outros downloads.

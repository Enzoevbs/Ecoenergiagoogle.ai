# Ecoenergia App - Protótipo Interativo

Aplicativo web interativo para conscientização e economia de energia elétrica com ferramentas de gamificação, calculadora de consumo kWh, quizzes, sistema de recompensas e a assistente virtual EcoBot alimentada por IA.

---

## 🚀 Como abrir e rodar no VS Code

O projeto foi configurado com todas as dependências declaradas no `package.json`, utilizando **Node.js + Vite + Express + React + Tailwind CSS**. Nenhuma configuração complexa de banco de dados externa é necessária.

### 1. Clonar ou abrir a pasta no VS Code
Abra a pasta do projeto diretamente no VS Code (`Arquivo > Abrir Pasta...`).

### 2. Instalar as dependências
Abra o terminal integrado do VS Code (`Ctrl + '` ou `Terminal > Novo Terminal`) e execute:

```bash
npm install
```

> **⚠️ Solução para erro de permissão no Windows (PowerShell):**
> Se aparecer a mensagem `npm.ps1 não pode ser carregado porque a execução de scripts foi desabilitada`, execute este comando no terminal para permitir a execução apenas na sessão atual:
> ```powershell
> Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
> ```
> Ou simplesmente mude o tipo de terminal no VS Code do **PowerShell** para o **Command Prompt (cmd.exe)**.

### 3. Executar o aplicativo em modo de desenvolvimento
No terminal, execute:

```bash
npm run dev
```

O servidor iniciará automaticamente na porta `3000`. Acesse no seu navegador em:
👉 `http://localhost:3000`

---

## 🔑 Variáveis de Ambiente (Opcional para a IA EcoBot)
Se desejar que a assistente virtual EcoBot utilize a API do Gemini localmente:
1. Crie um arquivo `.env` na raiz do projeto.
2. Adicione sua chave:
   ```env
   GEMINI_API_KEY="SuaChaveDoGeminiAqui"
   ```
*(Caso não adicione a chave, o aplicativo continuará funcionando perfeitamente e a EcoBot fornecerá respostas educativas padrão de fallback).*

---

## 🛠️ Tecnologias Utilizadas
- **React 19** com **TypeScript**
- **Vite** (Build Tool ultra-rápido)
- **Express.js** (Servidor de API backend)
- **Tailwind CSS v4** (Estilização responsiva)
- **Lucide React** (Biblioteca de ícones)
- **@google/genai** (Integração com IA Gemini 3.6 Flash)

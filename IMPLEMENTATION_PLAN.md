# Plano de Modularização: Plataforma Lógica

## Visão Geral
O objetivo é refatorar a estrutura arquitetural da aplicação utilizando **Padrões de Módulos (ES6 Modules)**, separando o imenso arquivo `curriculum.js` em módulos menores e gerenciáveis dentro de `js/modules/`, sem alterar **nenhuma vírgula do conteúdo pedagógico** existente.

---

## 🏗️ Estrutura de Diretórios Alvo

```text
plataforma lógica/
├── index.html        (Atualizar importações para type="module")
├── css/              (Mantém-se intocado)
└── js/
    ├── app.js        (Orquestrador central de estado via ES6 imports)
    ├── curriculum.js (⚠️ Arquivo legado a ser obsoleto após migração total)
    └── modules/
        ├── module1.js  (Conceitos Básicos)
        ├── module2.js  (Variáveis e Entradas)
        ├── module3.js  (Operadores Matemáticos)
        ├── module4.js  (Operadores Relacionais)
        ├── module5.js  (Estruturas Condicionais: SE)
        ├── module6.js  (Estruturas Condicionais: ESCOLHA-CASO)
        ├── module7.js  (Laços de Repetição: ENQUANTO)
        ├── module8.js  (Laços de Repetição: FACA-ENQUANTO)
        ├── module9.js  (Laços de Repetição: PARA)
        ├── module10.js (Vetores/Arrays)
        ├── module11.js (Matrizes)
        └── module12.js (Funções e Escopo)
```

---

## 🛠️ Melhores Práticas e Skills a Aplicar

1. **Separação de Responsabilidades (SRP):** Cada arquivo `moduleX.js` deve exportar nativamente seus próprios módulos, contendo estritamente o conteúdo do curso.
2. **ES6 Modules:** Substituir dependências implícitas no escopo global (antigo `var moduleX = []`) por `export const moduleX = []`.
3. **Lazy/Dynamic Loading (Opcional, porém ideal):** `app.js` pode usar `import()` assíncrono para buscar módulos apenas quando o usuário navegar para eles.
4. **Preservação de Conteúdo (Garantia de Qualidade):** Extração estrita via Copy-Paste de `curriculum.js`. Todos os blocos `html:`, `texto:` e os códigos do web studio embutidos serão mantidos linha por linha.

---

## ✅ Checklist de Implementação e Validação (Por Módulo)

> Para garantir que nenhum conteúdo seja quebrado, siga este fluxo rigoroso para a migração de **cada** módulo (1 ao 12).

### Fases de Execução:

- [ ] **1. Preparação (index.html):** Alterar o carregamento do `app.js` para ser um módulo ES6 (`<script type="module" src="js/app.js"></script>`). Remover a importação de `curriculum.js` do HTML para testá-lo importando diretamente.
- [ ] **2. Refatoração de Rotas (app.js):** Atualizar o gerenciador central de roteamento da plataforma para suportar módulos nomeados ou importações estruturadas ao invés da matriz global anterior.

### Para CADA Módulo Específico (Módulo X):
- [ ] **Extração:** Copiar rigorosamente o array de objetos do Módulo X do arquivo `curriculum.js` e colar em `js/modules/moduleX.js`.
- [ ] **Exportação:** Adicionar a palavra-chave ES6: `export const moduleX = [ ... ];`
- [ ] **Integração:** Importar o respectivo módulo no nó de roteamento correspondente em `app.js`.

### 🔎 Regras de Validação de Qualidade (QA Checklist do Módulo):
*Antes de dar um módulo como pronto, confirmar:*
1. [ ] **Textos:** O texto de cabeçalho, instruções e teorias gramaticais foram corrompidas? (Verificar codificação UTF-8 e acentos em tela).
2. [ ] **Snippets:** Os blocos de código/exemplos rodam visualmente sem erros nas variáveis CSS nativas ou de highlight?
3. [ ] **Trilhas:** A sequência "Avançar" ou "Próximo" chama o ID correto do array do módulo novo sem lançar `undefined` no console?
4. [ ] **Sandbox (Playground):** As funções validadoras (`checkCode`) daquele módulo específico em `app.js` ainda interagem corretamente com o código fonte do aluno retornado do módulo importado?

---

Recomendamos migrar 2 módulos por vez, rodar o ambiente local, verificar as trilhas (itens do QA) para só então avançar para os próximos, prevenindo que um erro estrutural afete a plataforma toda.

<!-- Cabeçalho -->
<div style="
    display:flex;
    flex-direction:column;
    align-items:center;
    gap:0.5rem;">

  <!-- Nome e código -->
  <div style="
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:1rem;
    width: 100%">
    <b>Vaux Gomes</b>
    <code>
      <small>TS0001 - v17.03.26</small>
    </code>
  </div>
</div>

<div style="position: fixed; bottom: 20px; right: 20px;">
  <a href="#sumário">↑ Voltar</a>
</div>

# TypeScript e POO — Aula 0: O que é TypeScript e Por que Usar

## Sumário

- [O problema do JavaScript em projetos grandes](#o-problema-do-javascript-em-projetos-grandes)
- [Tipagem estática: erros em tempo de compilação](#tipagem-estática-erros-em-tempo-de-compilação)
- [TypeScript como superset do JavaScript](#typescript-como-superset-do-javascript)
- [Setup e instalação](#setup-e-instalação)
- [Tipos primitivos](#tipos-primitivos)
- [Type Inference](#type-inference)
- [any vs unknown](#any-vs-unknown)
- [Desafios](#desafios)

---

## O problema do JavaScript em projetos grandes

JavaScript foi <u>criado em 10</u> dias para adicionar interatividade a páginas web. Funcionou muito bem para isso. Mas **quando projetos crescem** — times maiores, bases de código com dezenas de arquivos, APIs complexas — **certas características do JS se tornam armadilhas**.

### O problema real: erros só aparecem em runtime

Considere este cenário clássico:

```ts
function calcularDesconto(preco, percentual) {
  return preco - (preco * percentual / 100)
}
```
O código acima não dá: 
- Nenhum erro ao ser escrito. 
- Nenhum erro ao ser carregado. 

**O erro só aparece quando um usuário real usa a função com dados reais** — possivelmente em produção, possivelmente tarde da noite, possivelmente causando prejuízo.

```ts
// Em algum lugar do código:
calcularDesconto("R$ 100,00", 10) // Saída: NaN
```

### O problema da refatoração perigosa

Imagine que você quer renomear a propriedade `nome` para `nomeCompleto` em um objeto que é usado em 40 arquivos diferentes. Em JavaScript puro, você faz o *find & replace* e torce para não ter esquecido nenhum lugar. Se esqueceu, o erro vai aparecer em *runtime* — na tela do usuário, não na sua IDE.

```ts
// JS puro: sem rastreamento de uso
const usuario = { nome: "Ana" }

// Em arquivo distante...
console.log(usuario.nomeCompleto) // Saída: undefined (sem erro!)
```

### O problema da documentação implícita

Em JS, quando você vê uma função `processar(dados)`, o que é `dados`? Um objeto? Um array? Qual formato? Você precisa ler o corpo da função inteira, ou os comentários (se existirem), ou testar na prática.

```ts
// O que essa função espera? Só descobrindo dentro...
function processar(dados) {
  return dados.itens.map(item => item.preco * dados.taxa)
}
```

### Reforço

**Questões para reflexão:**
- Em que momento do ciclo de desenvolvimento é mais barato encontrar um bug: na escrita do código, nos testes, ou em produção?

> **Nota:** Pense no último projeto JavaScript que você fez. Quantas vezes você passou um argumento errado para uma função e só descobriu rodando? Esse é exatamente o problema que o TypeScript resolve.
---

## Tipagem estática: erros em tempo de compilação

**Tipagem estática** significa que os tipos das variáveis são verificados antes do código rodar — durante a compilação. O TypeScript analisa seu código e grita se algo está errado.

```ts
function calcularDesconto(preco: number, percentual: number): number {
  return preco - (preco * percentual / 100)
}

calcularDesconto("R$ 100,00", 10) // ERRO! Argument of type 'string' is not assignable to parameter of type 'number'
```

O erro aparece na sua IDE, com um sublinhado vermelho, antes mesmo de você rodar o código. Isso é **feedback imediato**.

### A diferença fundamental

| | JavaScript | TypeScript |
|---|---|---|
| Quando os tipos são verificados | Em runtime | Em tempo de compilação |
| Quando bugs de tipo aparecem | Na execução | Na escrita |
| Refatoração | Arriscada | Segura (o compilador rastreia) |
| Documentação de API | Implícita | Explícita nos tipos |

> **Nota:** TypeScript não elimina todos os bugs — mas elimina toda uma *categoria* de bugs: os bugs de tipo. Isso sozinho já representa uma fatia enorme dos erros em projetos JS.

---

## TypeScript como superset do JavaScript

Uma das decisões mais inteligentes do TypeScript: **todo JavaScript válido é TypeScript válido**.

```ts
// Isso é JavaScript puro — e também é TypeScript válido
const nome = "Ana"
const lista = [1, 2, 3]
const somar = (a, b) => a + b

// Você pode adicionar tipos gradualmente
const nomeTipado: string = "Ana"
const somaTipada = (a: number, b: number): number => a + b
```

Isso significa que você pode:
- Migrar um projeto JS existente para TS **gradualmente**
- Começar sem tipos e ir adicionando conforme necessário
- Usar qualquer biblioteca JS existente (com ou sem tipos)

O TypeScript **compila para JavaScript**. No final, o que roda no navegador ou no Node é JS puro — o TS é uma camada de verificação em cima.

```
Você escreve .ts → tsc compila → .js gerado → Node/Browser executa
```

---

## Setup e instalação

### Instalando o compilador

```sh
# No terminal
npm install -g typescript
tsc --version  →  Version 5.x.x
```

### Inicializando um projeto

```sh
tsc --init
# Gera um tsconfig.json com configurações padrão
```

O `tsconfig.json` é o arquivo de configuração do compilador. Uma versão mínima funcional:

```ts
// tsconfig.json (JSON, não TS)
{
  "compilerOptions": {
    "target": "ES2020",        // versão do JS gerado
    "module": "commonjs",      // sistema de módulos
    "strict": true,            // habilita todas as verificações rigorosas
    "outDir": "./dist",        // onde os .js compilados vão
    "rootDir": "./src"         // onde ficam os .ts
  }
}
```

> **Nota:** A opção `"strict": true` é a mais importante. Ela habilita um conjunto de verificações que pegam a maioria dos bugs comuns. Sempre use em projetos novos.

### Compilando e rodando

```sh
# Compilar um arquivo específico:
tsc arquivo.ts

# Compilar o projeto inteiro (usando tsconfig.json):
tsc

# Modo watch (recompila ao salvar):
tsc --watch
```

### ts-node: rodando direto

Para desenvolvimento, existe o `ts-node` que executa TypeScript diretamente sem precisar compilar manualmente:

```sh
npm install -g ts-node
ts-node arquivo.ts
```

> **Nota:** Em produção, sempre compile para JS. O `ts-node` é uma ferramenta de desenvolvimento — ele compila na memória a cada execução, o que é lento demais para produção.

---

## Tipos primitivos

TypeScript tem os mesmos tipos primitivos do JavaScript, mas agora você pode (e deve) declará-los explicitamente quando necessário.

### string

```ts
const nome: string = "Ana"
const saudacao: string = `Olá, ${nome}!`

let mensagem: string
mensagem = "Texto válido"
mensagem = 42 // ERRO! Type 'number' is not assignable to type 'string'
```

### number

TypeScript (assim como JS) tem um único tipo para todos os números — inteiros e decimais:

```ts
const idade: number = 28
const altura: number = 1.75
const negativo: number = -10
const hexadecimal: number = 0xff

const preco: number = "caro" // ERRO! Type 'string' is not assignable to type 'number'
```

### boolean

```ts
const ativo: boolean = true
const logado: boolean = false

// Cuidado: isso é JS válido mas péssimo hábito
// const ativo = 1  →  funciona em JS, seria erro em TS com strict
```

### null e undefined

Em TypeScript com `strict: true`, `null` e `undefined` são tipos distintos e não são automaticamente atribuídos a outros tipos:

```ts
let valorNulo: null = null
let valorIndefinido: undefined = undefined

// Com strict: true, isso é ERRO:
let nome: string = null // ERRO! Type 'null' is not assignable to type 'string'

// Para aceitar null, você precisa ser explícito:
let nomeOpcional: string | null = null // Correto
```

### symbol

Menos comum no dia a dia, mas existe:

```ts
const id: symbol = Symbol("id")
const outroId: symbol = Symbol("id")

console.log(id === outroId) // Saída: false (cada Symbol é único)
```

### Reforço

**Mini-exercício:** Sem rodar o código, identifique quais linhas causariam erro de compilação no TypeScript com `strict: true`:

```ts
let a: number = "texto"
let b: string = 42
let c: boolean = false
let d: string = null
let e: number = undefined
let f: null = null
```

<details>
<summary>Resposta</summary>

Linhas com erro: `a`, `b`, `d`, `e`. As linhas `c` e `f` são válidas.

</details>

---

## Type Inference

Uma das funcionalidades mais convenientes do TypeScript: você não precisa sempre escrever o tipo — o compilador consegue **deduzir** pelo valor atribuído.

```ts
// TypeScript deduz que 'nome' é string
const nome = "Ana"
nome.toUpperCase() // Funciona — TS sabe que é string
nome * 2 // ERRO! O operador '*' não pode ser aplicado a 'string'

// TypeScript deduz que 'contador' é number
let contador = 0
contador = contador + 1 // OK
contador = "zero" // ERRO! Type 'string' is not assignable to type 'number'

// TypeScript deduz o retorno da função
function dobrar(n: number) {
  return n * 2 // TS infere que o retorno é number
}

const resultado = dobrar(5)
resultado.toFixed(2) // OK — TS sabe que resultado é number
```

### Quando usar anotação explícita vs inferência

A inferência funciona bem para variáveis inicializadas imediatamente. Use anotação explícita quando:

```ts
// 1. Parâmetros de funções — TS nunca infere esses
function saudar(nome: string): string {
  return `Olá, ${nome}`
}

// 2. Variáveis declaradas sem valor inicial
let statusAtual: string
// ... lógica ...
statusAtual = "ativo"

// 3. Quando a inferência seria muito genérica
const lista: number[] = [] // Sem isso, TS inferiria never[]
```

> **Nota:** A presença da anotação de tipo serve também como documentação. Em funções públicas de uma API ou módulo, sempre anote os parâmetros e o retorno — mesmo que o TS consiga inferir.

---

## any vs unknown

Esses dois tipos são os mais mal compreendidos do TypeScript — e o mais perigoso deles parece o mais conveniente.

### any: desligando o TypeScript

O tipo `any` diz ao compilador: *"confie em mim, não verifique nada aqui"*. É uma válvula de escape:

```ts
let dado: any = "texto"
dado = 42
dado = { nome: "Ana" }
dado.metodoQueNaoExiste() // Sem ERRO! TS desistiu de verificar
dado * 100 // Sem ERRO! TS não sabe, não verifica
```

O problema é que `any` é **contagioso** — quando um `any` entra em uma função, o resultado pode virar `any` e o TypeScript para de ajudar:

```ts
function processar(valor: any) {
  return valor.resultado // TS não reclama, mas pode ser undefined
}

const x = processar({ resultado: 42 })
x.toFixed(2) // TS não reclama — x é any — mas pode explodir em runtime
```

> **Nota:** Usar `any` é válido durante uma migração de JS para TS. Mas em código novo, `any` é um cheiro ruim — indica que você está desistindo da segurança que o TS oferece.

### unknown: o any seguro

O tipo `unknown` aceita qualquer valor, mas **exige que você verifique o tipo antes de usar**:

```ts
function processarEntrada(valor: unknown) {
  // Não posso usar diretamente — TS não sabe o que é
  console.log(valor.length) // ERRO! Object is of type 'unknown'

  // Preciso verificar primeiro
  if (typeof valor === "string") {
    console.log(valor.length) // OK — dentro do if, TS sabe que é string
    console.log(valor.toUpperCase()) // Saída: o valor em maiúsculas
  }

  if (typeof valor === "number") {
    console.log(valor.toFixed(2)) // OK — dentro do if, TS sabe que é number
  }
}
```

### A regra prática

| Tipo | Aceita qualquer valor | Permite uso direto | Use quando |
|---|---|---|---|
| `any` | Sim | Sim | Migração de JS legado |
| `unknown` | Sim | Não (exige verificação) | Dados externos (API, input do usuário) |
| Tipo específico | Não | Sim | Sempre que possível |

```ts
// Exemplo realista: dados vindo de uma API externa
async function buscarDados(url: string): Promise<unknown> {
  const resposta = await fetch(url)
  return resposta.json() // Retornamos unknown, não any
}

const dados = await buscarDados("https://api.exemplo.com/usuario")

// Força o consumidor a verificar antes de usar
if (typeof dados === "object" && dados !== null && "nome" in dados) {
  console.log((dados as { nome: string }).nome)
}
```

### Reforço

**Questões:**
1. Por que `unknown` é considerado mais seguro que `any` se ambos aceitam qualquer valor?
2. Em qual situação `any` seria legitimamente a melhor escolha?
3. O que acontece se você passar um `unknown` para uma função que espera `string`?

---

## Prática

### Exercício guiado: convertendo JS para TS

Dado o código JavaScript abaixo, adicione tipagem explícita correta:

```ts
// Versão JS original — converta para TS com tipos corretos

function criarUsuario(nome, email, idade) {
  return {
    nome: nome,
    email: email,
    idade: idade,
    ativo: true
  }
}

function calcularIdadeEmMeses(anos) {
  return anos * 12
}

function formatarNome(primeiro, ultimo) {
  return `${ultimo}, ${primeiro}`
}

const usuarios = []
usuarios.push(criarUsuario("Ana", "ana@email.com", 28))
```

A versão tipada deveria capturar os seguintes erros automaticamente:

```ts
criarUsuario("João", 123, "vinte e cinco") // ERRO nos 2º e 3º argumentos
calcularIdadeEmMeses("trinta") // ERRO: esperava number
formatarNome("Ana", true) // ERRO: esperava string
```

---

## Desafios

### Desafio 1 — Diagnóstico de tipos

Analise o código abaixo e, **sem rodar**, identifique todos os erros de tipo que o TypeScript com `strict: true` detectaria. Explique o motivo de cada erro.

```ts
function dividir(a: number, b: number): number {
  if (b === 0) {
    return "Divisão por zero!" // ?
  }
  return a / b
}

let resultado = dividir(10, 2)
resultado = null // ?
resultado.toString() // ?

const lista: string[] = [1, 2, 3] // ?
```

### Desafio 2 — Tipagem de funções reais

Pegue as seguintes funções JavaScript e reescreva-as em TypeScript com tipagem completa (parâmetros e retorno). Não mude a lógica — só adicione tipos:

```ts
// Função 1: Filtra itens de um array de strings pela inicial
function filtrarPorInicial(lista, letra) {
  return lista.filter(item => item.startsWith(letra))
}

// Função 2: Retorna o maior número de um array
function maiorNumero(numeros) {
  return numeros.reduce((maior, atual) => atual > maior ? atual : maior)
}

// Função 3: Inverte as chaves e valores de um objeto simples
function inverterObjeto(obj) {
  const resultado = {}
  for (const chave in obj) {
    resultado[obj[chave]] = chave
  }
  return resultado
}
```

### Desafio 3 — unknown na prática

Escreva uma função `parsearJson` que:
- Aceita uma `string`
- Retorna `unknown` (pois não sabemos o formato do JSON)
- Captura erros de parsing e retorna `null` nesse caso
- Seu retorno deve ser tipado como `unknown | null`

Em seguida, escreva uma função `extrairNome` que usa `parsearJson` e só extrai a propriedade `nome` se ela existir e for uma string. Sem usar `any`.

### Desafio 4 — Configuração e compilação

Configure um projeto TypeScript do zero:
1. Crie um `tsconfig.json` com `strict: true`, `outDir: "./dist"` e `rootDir: "./src"`
2. Crie um arquivo `src/index.ts` com pelo menos 3 funções tipadas que cobrem os conceitos desta aula
3. Compile com `tsc` e inspecione o JavaScript gerado em `dist/`
4. Responda: quais diferenças você vê entre o `.ts` original e o `.js` gerado? O que o compilador removeu?

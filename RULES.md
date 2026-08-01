# Software Engineering Rules

## 1. Composição vs Herança

**Herança** = criar um botão que estende outro botão  
**Composição** = combinar peças pequenas para fazer algo maior

No React/Next.js, **composição é preferível**:

```tsx
// ❌ Herança (ruim)
class PrimaryButton extends Button { }

// ✅ Composição (bom)
<Button variant="primary" />
```

Com tailwind-variants, você usa composição ao definir variantes dentro do mesmo componente.

---

## 2. Single Responsibility (SRP)

**Cada coisa faz só uma coisa:**

```tsx
// ❌ Um componente que faz de tudo
function Page() {
  - busca dados
  - formata dados
  - renderiza UI
  - maneja cliques
}

// ✅ Componentes menores e focados
function Page() {
  return <DataFetcher /> // busca
}
function DataFetcher() {
  return <DataFormatter /> // formata
}
function DataFormatter() {
  return <UI /> // renderiza
}
```

---

## 3. DRY (Don't Repeat Yourself)

Se você copia código 2+ vezes, cria uma função/componente:

```tsx
// ❌ Repete
<button class="px-4 py-2 bg-green-500 text-black" />
<button class="px-4 py-2 bg-green-500 text-black" />

// ✅ Reutiliza
<Button>Submit</Button>
```

O seu Button já faz isso - as variantes evitam repetição.

---

## 4. Nomenclatura Significativa

**Boa nomenclatura é documentação:**

```tsx
// ❌ Ambíguo
const d = new Date();
const data = fetchData();

// ✅ Explicativo
const currentDate = new Date();
const userProfile = fetchUserProfile();
```

Em componentes: `Button` > `Btn`, `UserCard` > `Card`

---

## 5. Props Explosão (Props Drilling)

**Problema:** passar props por muitos níveis

```tsx
<A prop1="x" prop2="y" prop3="z" />
  <B prop1="x" prop2="y" prop3="z" />
    <C prop1="x" prop2="y" prop3="z" />
```

**Soluções:**
- Composição (passar children)
- Context API (dados globais)
- Zustand/TanStack Query (estado/global)

---

## 6. Early Return / Guard Clauses

Sai logo da função se algo não precisa continuar:

```tsx
// ❌ Nested ifs (pirâmide do terror)
function getUser(id) {
  if (id) {
    if (id !== "guest") {
      if (userExists(id)) {
        return user;
      }
    }
  }
  return null;
}

// ✅ Guard clauses
function getUser(id) {
  if (!id) return null;
  if (id === "guest") return null;
  if (!userExists(id)) return null;
  return user;
}
```

---

## 7. Princípio da Menor Surpresa

O código deve fazer o que a pessoa espera:

```tsx
// ❌ Confuso
const items = [1, 2, 3];
items.push(4); // modifica o array original?

// ✅ Claro
const newItems = [...items, 4]; // cria novo, não modifica
```

Em React: não modificar estado diretamente, sempre usar `setState`.

---

## 8. Separação de Concerns

Separe o que muda do que fica igual:

```tsx
// ❌ Tudo misturado
function Button({ label, color, onClick }) {
  return <button onClick={onClick} className={color}>{label}</button>
}

// ✅ Estilo separado do comportamento
function Button({ variant, children, onClick }) {
  // variant = styling (Tailwind)
  // onClick = comportamento
  // children = conteúdo
  return <button onClick={onClick} className={variants[variant]}>{children}</button>
}
```

---

## 9. Inversão de Dependência

Dependa de abstrações, não de implementações concretas:

```tsx
// ❌ Depende de implementação específica
function sendEmail() {
  const mailgun = new Mailgun();
  mailgun.send();
}

// ✅ Depende de abstração (interface)
function sendEmail(provider: EmailProvider) {
  provider.send();
}
```

No React: passe funções como props, não chame diretamente.

---

## 10. Imutabilidade

Não mude dados, crie novos:

```tsx
// ❌ Muta
user.name = "New Name"

// ✅ Cria novo
const updatedUser = { ...user, name: "New Name" }
```

Isso faz o React detectar mudanças e renderizar corretamente.

---

## 11. Estrutura de Arquivos Sugerida

```
src/
├── app/                 # Next.js App Router
│   ├── page.tsx         # Home
│   ├── examples/        # Routes
│   │   └── page.tsx
│   ├── layout.tsx
│   └── globals.css
├── components/
│   └── ui/              # Componentes genéricos (Button, Input, etc.)
│       └── button.tsx
├── lib/                 # Utilitários e configurações
│   └── utils.ts         # cn() function
└── types/               # TypeScript types (se necessário)
```

---

## 12. Convenções de Código

- **Componentes**: PascalCase (`Button.tsx`)
- **Funções/Variáveis**: camelCase (`getUserData`)
- **Arquivos de utilitários**: kebab-case (`utils.ts`)
- **Props interfaces**: `{ComponentName}Props` (ex: `ButtonProps`)
- **Types/Interfaces**: PascalCase
- **Constantes**: SCREAMING_SNAKE_CASE

---

## 13. Regras de Import

- Use alias `@/` para imports do código-fonte
- Organize imports na seguinte ordem:
  1. Next.js/React
  2. Bibliotecas externas
  3. Components internos (`@/components/...`)
  4. Utils (`@/lib/...`)
  5. Types (`@/types/...`)

---

## 14. Padrão de Componentes UI

Para componentes genéricos (Button, Input, Card):
- Usar `tailwind-variants` para variantes
- Usar `tailwind-merge` + `clsx` via função `cn()`
- Tipar props estendendo `React.HTMLAttributes<T>`
- sempre usar `{children}` ao invés de `{label}`

---

## 15. Princípios Gerais

1. **Escreva código para humanos, não para máquinas**
2. **Se precisar comentar o que o código faz, refatore**
3. **Prefira código óbvio a código inteligente**
4. **Nomeie como se fosse explicar para um iniciante**
5. **Cada arquivo/componente deve ter uma única responsabilidade**
6. **Eviteabbrviações (use `userProfile` ao invés de `usrPrfl`)**
7. **Mantenha o código simples antes de torná-lo "esperto"**
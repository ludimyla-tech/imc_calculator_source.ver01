# Documentação Técnica - Calculadora de IMC

## Visão Geral

Este documento descreve a arquitetura técnica, componentes e fluxo de dados da aplicação Calculadora de IMC.

## Arquitetura

### Camadas da Aplicação

```
┌─────────────────────────────────────┐
│      UI Layer (React Components)    │
│  - Home.tsx (página principal)      │
│  - Componentes shadcn/ui            │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    Business Logic Layer             │
│  - imcCalculator.ts (cálculos)      │
│  - constants.ts (constantes)        │
└─────────────────────────────────────┘
```

## Módulos

### 1. `imcCalculator.ts`

**Responsabilidade:** Lógica de cálculo e classificação de IMC

**Funções principais:**

- `calculateIMC(weight: number, height: number): IMCResult`
  - Calcula o IMC usando a fórmula: peso / (altura²)
  - Valida entrada de dados
  - Retorna objeto com IMC, classificação e risco à saúde

- `classifyIMC(imc: number): { label: string, category: IMCCategory }`
  - Classifica o IMC conforme tabela OMS
  - Retorna label legível e categoria para estilos

- `getHealthRisk(category: IMCCategory): string`
  - Fornece informação de risco à saúde
  - Baseado na categoria de IMC

- `getCategoryColor(category: IMCCategory): string`
  - Retorna classe Tailwind para cor do texto
  - Cores indicam resultado (verde = normal, vermelho = obesidade)

- `getCategoryBgColor(category: IMCCategory): string`
  - Retorna classe Tailwind para cor de fundo
  - Usa tons suaves para melhor legibilidade

**Tipos:**

```typescript
interface IMCResult {
  imc: number;                    // IMC calculado (ex: 22.9)
  classification: string;         // Classificação legível
  category: IMCCategory;          // Categoria para estilos
  healthRisk: string;            // Informação de risco à saúde
}

type IMCCategory = 
  | "underweight"
  | "normal"
  | "overweight"
  | "obesity_i"
  | "obesity_ii"
  | "obesity_iii";
```

### 2. `constants.ts`

**Responsabilidade:** Armazenar constantes da aplicação

**Constantes principais:**

- `IMC_RANGES`: Intervalos de classificação com labels e categorias
- `VALIDATION_MESSAGES`: Mensagens de erro de validação
- `SUCCESS_MESSAGES`: Mensagens de sucesso
- `HEALTH_RISKS`: Informações de risco por categoria
- `INPUT_CONSTRAINTS`: Limites e passos para inputs
- `ANIMATION_DELAYS`: Delays de animação

## Componentes React

### Home.tsx

**Responsabilidade:** Página principal com interface de cálculo

**Estado:**

```typescript
const [weight, setWeight] = useState("");           // Peso em kg
const [height, setHeight] = useState("");           // Altura em m
const [result, setResult] = useState<IMCResult | null>(null);  // Resultado
const [loading, setLoading] = useState(false);      // Estado de carregamento
```

**Funções principais:**

- `handleCalculateIMC()`: Valida entrada e calcula IMC
- `handleReset()`: Limpa formulário
- `handleKeyPress()`: Permite calcular com Enter

**Fluxo de dados:**

```
Usuário insere dados
        ↓
Clica "Calcular" ou pressiona Enter
        ↓
handleCalculateIMC() valida entrada
        ↓
calculateIMC() calcula resultado
        ↓
setResult() atualiza estado
        ↓
UI renderiza resultado
```

## Fluxo de Validação

```
Entrada do usuário
        ↓
Verificar campos vazios
        ↓
Converter para número
        ↓
Validar peso (0-500 kg)
        ↓
Validar altura (0-3 m)
        ↓
Se válido: calcular IMC
Se inválido: exibir erro com Toast
```

## Tratamento de Erros

Todos os erros são capturados e exibidos ao usuário via Toast notifications:

```typescript
try {
  const imcResult = calculateIMC(weightNum, heightNum);
  setResult(imcResult);
  toast.success(`IMC calculado: ${imcResult.imc}`);
} catch (error) {
  const errorMessage = error instanceof Error 
    ? error.message 
    : "Erro ao calcular IMC";
  toast.error(errorMessage);
}
```

## Estilização

### Tailwind CSS

- **Cores:** Gradiente azul para cabeçalho, cores semânticas para resultados
- **Responsividade:** `max-w-md` com padding responsivo
- **Acessibilidade:** Bom contraste de cores, labels associados

### Componentes shadcn/ui

- `Button`: Botões de ação com variantes
- `Input`: Campos de entrada com validação
- `Card`: Container principal
- `CardHeader`, `CardContent`: Estrutura do card

## Performance

### Otimizações

1. **Lazy loading:** Componentes carregados sob demanda
2. **Memoização:** Funções de cálculo não recriam referências
3. **Debouncing:** Não necessário (cálculo é rápido)
4. **CSS-in-JS:** Tailwind CSS gera CSS otimizado

### Métricas

- **Bundle size:** Otimizado com tree-shaking
- **Runtime:** Cálculo instantâneo
- **Render:** Componente renderiza em ~16ms (60fps)

## Acessibilidade

### Implementações

1. **Labels:** Todos os inputs têm labels associados
2. **Contraste:** Cores com bom contraste (WCAG AA)
3. **Keyboard:** Suporte a navegação por teclado (Enter para calcular)
4. **Semântica:** HTML semântico com roles apropriados
5. **Ícones:** Ícones com significado visual claro

## Testes Recomendados

### Testes Unitários

```typescript
// imcCalculator.test.ts
describe("calculateIMC", () => {
  it("calcula IMC corretamente", () => {
    const result = calculateIMC(70, 1.75);
    expect(result.imc).toBe(22.9);
  });

  it("classifica como peso normal", () => {
    const result = calculateIMC(70, 1.75);
    expect(result.category).toBe("normal");
  });

  it("lança erro para peso inválido", () => {
    expect(() => calculateIMC(-10, 1.75)).toThrow();
  });
});
```

### Testes de Integração

- Validar fluxo completo de cálculo
- Testar mensagens de erro
- Verificar reset do formulário

### Testes E2E

- Testar em diferentes navegadores
- Validar responsividade em mobile
- Testar acessibilidade com screen readers

## Segurança

### Considerações

1. **Validação de entrada:** Todos os valores são validados
2. **Type safety:** TypeScript previne erros de tipo
3. **Sem dados sensíveis:** Aplicação não armazena dados
4. **HTTPS:** Comunicação segura em produção

## Extensibilidade

### Possíveis melhorias

1. **Histórico:** Armazenar histórico de cálculos
2. **Gráficos:** Visualizar evolução do IMC
3. **Múltiplos idiomas:** Suporte a i18n
4. **Modo escuro:** Tema dark mode
5. **Exportar:** Gerar PDF com resultado
6. **API:** Backend para sincronizar dados

## Deployment

### Ambiente de Produção

- **Build:** `pnpm build` gera arquivos otimizados
- **Servidor:** Pode ser servido por qualquer servidor web estático
- **CDN:** Recomenda-se usar CDN para assets estáticos
- **Caching:** Configurar cache headers apropriados

### Variáveis de Ambiente

Nenhuma variável de ambiente necessária para esta aplicação.

## Manutenção

### Checklist de Manutenção

- [ ] Atualizar dependências mensalmente
- [ ] Executar testes de segurança
- [ ] Monitorar performance
- [ ] Revisar logs de erro
- [ ] Atualizar documentação

---

**Versão:** 3.0  
**Última atualização:** 9 Novembro 2025

# Calculadora de IMC - Atividade Somativa 1 - Desenvolvimento para Dispositivos Móveis 

Aplicativo web para calcular o Índice de Massa Corporal (IMC) a partir da entrada de peso e altura do usuário, desenvolvido com React, TypeScript e Tailwind CSS.

## Sobre o Projeto

Este projeto foi desenvolvido como atividade avaliativa de disciplina, com o objetivo de criar um aplicativo funcional que calcule o IMC utilizando boas práticas de design e programação.

**Fórmula utilizada:** IMC = peso (kg) / altura (m)²

## Funcionalidades

- **Cálculo de IMC:** Calcula o índice de massa corporal a partir de peso e altura
- **Classificação automática:** Classifica o resultado conforme tabela da OMS
- **Validação de dados:** Valida entrada de peso e altura com mensagens de erro claras
- **Feedback visual:** Utiliza Toast notifications para feedback do usuário
- **Tabela de referência:** Exibe tabela com intervalos de classificação
- **Informações de saúde:** Fornece informações sobre risco à saúde baseado no IMC
- **Design responsivo:** Interface adaptável para diferentes tamanhos de tela

## Classificações de IMC

| Classificação | Intervalo IMC |
|---|---|
| Abaixo do peso | < 18,5 |
| Peso normal | 18,5 - 24,9 |
| Sobrepeso | 25,0 - 29,9 |
| Obesidade grau I | 30,0 - 34,9 |
| Obesidade grau II | 35,0 - 39,9 |
| Obesidade grau III | ≥ 40,0 |

## Estrutura do Projeto

```
imc_calculator/
├── client/
│   ├── public/              # Arquivos estáticos
│   ├── src/
│   │   ├── pages/
│   │   │   └── Home.tsx     # Página principal com interface
│   │   ├── lib/
│   │   │   ├── imcCalculator.ts   # Lógica de cálculo
│   │   │   └── constants.ts       # Constantes da aplicação
│   │   ├── components/      # Componentes reutilizáveis (shadcn/ui)
│   │   ├── App.tsx          # Componente raiz
│   │   └── main.tsx         # Entrada da aplicação
│   └── index.html
├── server/                  # Placeholder para compatibilidade
├── shared/                  # Placeholder para compatibilidade
└── README.md               # Este arquivo
```

## Tecnologias Utilizadas

- **React 19:** Framework JavaScript para construção de UI
- **TypeScript:** Linguagem tipada para maior segurança
- **Tailwind CSS 4:** Framework CSS para estilização
- **shadcn/ui:** Componentes UI reutilizáveis
- **Vite:** Build tool moderno e rápido
- **Sonner:** Biblioteca para Toast notifications

## Boas Práticas Implementadas

### Código

- **Modularização:** Lógica de cálculo separada em módulo `imcCalculator.ts`
- **Type Safety:** Uso extensivo de TypeScript com interfaces e tipos
- **Constantes:** Valores mágicos extraídos para arquivo de constantes
- **Validação:** Validação robusta de entrada com mensagens de erro claras
- **Tratamento de erros:** Try-catch para capturar e reportar erros

### UI/UX

- **Design intuitivo:** Interface clara e fácil de usar
- **Feedback visual:** Toast notifications para todas as ações
- **Acessibilidade:** Labels associados aos inputs, cores com bom contraste
- **Responsividade:** Layout adaptável para mobile e desktop
- **Cores significativas:** Cores indicam o resultado (verde para normal, vermelho para obesidade)

### Performance

- **Lazy loading:** Componentes carregados sob demanda
- **Otimização de re-renders:** Uso eficiente de hooks React
- **Tailwind CSS:** CSS otimizado e minificado

## Como Usar

1. **Preencher campos:**
   - Insira seu peso em quilogramas (kg)
   - Insira sua altura em metros (m)

2. **Calcular:**
   - Clique no botão "Calcular IMC"
   - Ou pressione Enter após preencher os campos

3. **Visualizar resultado:**
   - O IMC será exibido em destaque
   - Classificação aparecerá com cor indicativa
   - Informações de saúde e tabela de referência serão mostradas

4. **Limpar:**
   - Clique em "Limpar" para resetar o formulário

## Exemplos de Uso

**Exemplo 1: Peso normal**
- Peso: 70 kg
- Altura: 1.75 m
- IMC: 22.9 (Peso normal)

**Exemplo 2: Sobrepeso**
- Peso: 85 kg
- Altura: 1.75 m
- IMC: 27.8 (Sobrepeso)

**Exemplo 3: Abaixo do peso**
- Peso: 55 kg
- Altura: 1.75 m
- IMC: 18.0 (Abaixo do peso)

## Desenvolvimento

### Instalação

```bash
# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev
```

### Build

```bash
# Compilar para produção
pnpm build

# Visualizar build
pnpm preview
```

## Notas Importantes

- **Consulta médica:** O IMC é um indicador geral de saúde. Para uma avaliação completa, consulte um profissional de saúde.
- **Precisão:** Os valores devem ser inseridos com precisão para cálculo correto.
- **Formato:** A altura deve ser inserida em metros (ex: 1.75, não 175).


## Referências

- [Tua Saúde - Calculadora de IMC](https://www.tuasaude.com/calculadora/imc/)
- [Organização Mundial da Saúde (OMS)](https://www.who.int/)

---

**Versão:** 3.0  
**Data:** 09 Novembro 2025

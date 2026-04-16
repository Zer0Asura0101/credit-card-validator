# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para o **Validador de Cartão de Crédito**! 

Este documento fornece diretrizes e instruções para fazer contribuições significativas.

## 📋 Código de Conduta

Todos os contribuidores devem aderir aos princípios de:
- ✅ Respeito mútuo
- ✅ Comunicação clara
- ✅ Colaboração genuína
- ✅ Foco na qualidade

## 🚀 Começando

### 1. Fork do Projeto

```bash
# Fork via GitHub ou clone direto
git clone https://github.com/seu-usuario/credit-card-validator.git
cd credit-card-validator
```

### 2. Crie uma Branch

```bash
# Sempre crie uma nova branch para suas mudanças
git checkout -b feature/descricao-clara-da-feature

# Exemplos de nomes bons:
# feature/adiciona-validacao-cpf
# fix/corrige-bug-formatacao
# docs/melhora-readme
# refactor/simplifica-logica
```

### 3. Faça suas Mudanças

```bash
# Edite os arquivos necessários
# Mantenha commits pequenos e focados
# Uma mudança = Um commit

git add .
git commit -m "Descrição clara do que foi feito"
```

### 4. Siga o Estilo de Código

#### C# / .NET

```csharp
// ✅ BOM: Nomenclatura clara
public class CreditCardValidatorService
{
    public static bool ValidateLuhn(string cardNumber)
    {
        // Implementação...
    }
}

// ❌ RUIM: Nomes obscuros
public class CCVS
{
    public static bool VL(string cn)
    {
        // Implementação...
    }
}
```

#### JavaScript

```javascript
// ✅ BOM: Código limpo e legível
async function validarCartao() {
    const cardNumber = limparNumero(cardNumberInput.value);
    
    if (!cardNumber) {
        exibirErro('Campo obrigatório');
        return;
    }
    
    const resultado = await fetch(`${API_BASE_URL}/validate`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cardNumber })
    });
}

// ❌ RUIM: Código aninhado/complexo
async function vc() {
    const cn = ci.value.replace(/\s/g, '');
    if (cn) {
        const r = await fetch(`${AU}/v`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ cardNumber: cn })
        });
    }
}
```

### 5. Commit Message

Use a convenção de commits:

```
type(scope): subject

body (opcional)

footer (opcional)
```

**Tipos:**
- `feat`: Nova funcionalidade
- `fix`: Correção de bug
- `docs`: Documentação
- `refactor`: Refatoração
- `test`: Testes
- `chore`: Build, dependencies

**Exemplos:**
```bash
git commit -m "feat(validation): adiciona suporte a Diners Club"
git commit -m "fix(frontend): corrige validação de entrada"
git commit -m "docs(readme): melhora instruções de instalação"
```

### 6. Testes

Antes de submeter:

```bash
# Build
cd backend-api/BackendApi
dotnet build

# Executar (e testar manualmente)
dotnet run
```

## 📝 Pull Request

### Checklist antes de submeter

- [ ] Branch criada a partir de `main`
- [ ] Código segue estilo do projeto
- [ ] Commits têm mensagens claras
- [ ] README.md atualizado (se necessário)
- [ ] Sem código comentado/não usado
- [ ] Sem arquivos gerados (`bin/`, `obj/`)
- [ ] Sem credenciais/senhas no código
- [ ] Testou localmente

### Criar o PR

1. **Push da branch**
   ```bash
   git push origin feature/minha-feature
   ```

2. **No GitHub, clique "New Pull Request"**

3. **Preencha o template:**
   ```markdown
   ## Descrição
   Descreva o que esta PR faz...
   
   ## Tipo de Mudança
   - [ ] Bug fix
   - [ ] Nova feature
   - [ ] Breaking change
   - [ ] Documentação
   
   ## Como testar
   Passos para validar...
   
   ## Checklist
   - [ ] Testei localmente
   - [ ] Atualizei documentação
   - [ ] Sem breaking changes
   ```

## 🐛 Reportando Bugs

Use a aba "Issues" com:

```markdown
## Descrição
Descrição clara do bug

## Como reproduzir
1. ...
2. ...
3. ...

## Comportamento esperado
O que deveria acontecer

## Comportamento real
O que realmente aconteceu

## Environment
- SO: Windows 10
- .NET: 10.0
- Browser: Chrome 100
```

## 💡 Sugestões de Feature

Abra uma issue com o label `enhancement`:

```markdown
## Descrição
Descreva a nova feature

## Caso de uso
Por que isso é importante?

## Solução proposta
Como você a implementaria?

## Alternativas
Outras abordagens consideradas?
```

## 📚 Estrutura de Pastas

Ao adicionar código, siga:

```
backend-api/BackendApi/
├── Controllers/     # Endpoints HTTP
├── Services/        # Lógica de negócio
├── Models/          # DTOs
└── Middleware/      # Middlewares (se necessário)

frontend-web/
├── index.html       # HTML
├── script.js        # JavaScript
└── style.css        # CSS (se separado)
```

## 🎯 Ideias de Contribuição

### Fácil (Good First Issue)
- [ ] Adicionar novas bandeiras de cartão
- [ ] Melhorar validações de entrada
- [ ] Expandir documentação
- [ ] Corrigir typos

### Médio
- [ ] Adicionar testes unitários
- [ ] Melhorar interface frontend
- [ ] Adicionar histórico local
- [ ] Suporte a múltiplos idiomas

### Avançado
- [ ] Integração com banco de dados
- [ ] Autenticação e autorização
- [ ] Sistema de cache
- [ ] App mobile (React Native)

## 🔗 Recursos Úteis

- [GitHub Docs](https://docs.github.com)
- [How to Write Good Commit Messages](https://cbea.ms/git-commit)
- [Conventional Commits](https://www.conventionalcommits.org)
- [.NET Coding Conventions](https://docs.microsoft.com/en-us/dotnet/csharp/fundamentals/coding-style/coding-conventions)

## ❓ Dúvidas?

- Abra uma issue com o label `question`
- Comente em uma PR existente
- Envie um email para seu-email@email.com

---

**Obrigado por contribuir! 🎉**

Suas contribuições fazem a diferença.

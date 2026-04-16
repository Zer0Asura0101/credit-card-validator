# 🚀 Quick Start - Validador de Cartão

Comece em menos de 2 minutos!

## ⚡ Instalação Rápida

### 1. Clonar Repositório
```bash
git clone https://github.com/seu-usuario/credit-card-validator.git
cd credit-card-validator
```

### 2. Restaurar Dependências
```bash
cd backend-api/BackendApi
dotnet restore
```

### 3. Compilar
```bash
dotnet build
```

### 4. Executar Backend
```bash
dotnet run
# Output: Now listening on: http://localhost:5175
```

### 5. Abrir Frontend
Em outro terminal ou navegador:
```bash
# Opção 1: Abrir arquivo diretamente
# File > Open File > frontend-web/index.html

# Opção 2: Usar HTTP Server
cd frontend-web
python -m http.server 8000
# Acessar: http://localhost:8000
```

---

## 🧪 Testar Imediatamente

### Validar um Cartão
```bash
curl -X POST http://localhost:5175/api/creditcard/validate \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"4111111111111111"}'
```

**Resposta esperada:**
```json
{
  "isValid": true,
  "brand": "Visa",
  "message": "Cartão válido"
}
```

### Detectar Bandeira
```bash
curl -X POST http://localhost:5175/api/creditcard/detect-brand \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"5105105105105100"}'
```

**Resposta esperada:**
```json
{
  "brand": "MasterCard",
  "isValid": true,
  "cardNumber": "************5100"
}
```

---

## 💳 Cartões de Teste

| Bandeira | Número | Status |
|----------|--------|--------|
| Visa | 4111 1111 1111 1111 | ✅ Válido |
| MasterCard | 5105 1051 0510 5100 | ✅ Válido |
| AmEx | 3782 822463 10005 | ✅ Válido |
| Elo | 4011 1111 1111 1111 | ✅ Válido |
| Discover | 6011 1111 1111 1117 | ✅ Válido |

---

## 🔍 Verificar Todos os Requisitos

```bash
# .NET 10
dotnet --version

# Git
git --version

# Visual Studio Code (opcional)
code --version
```

---

## ❓ Problemas?

### API não inicia
```bash
# Verificar porta
netstat -ano | findstr :5175

# Usar porta diferente
set ASPNETCORE_URLS=http://localhost:5000
dotnet run
```

### CORS Error
- API está configurada com CORS habilitado
- Verifique se frontendacessa a URL correta em `script.js`

### Cartão não valida
- Verifique se tem 13-19 dígitos
- Use apenas números (espaços são removidos automaticamente)

---

## 📚 Próximas Etapas

1. Leia o [README.md](README.md) completo
2. Explore os [exemplos de API](TESTING_API.http)
3. Revise a [arquitetura](README.md#-arquitetura)
4. Contribua! [Guia de Contribuição](CONTRIBUTING.md)

---

**Pronto para começar? Siga os 5 passos acima! 🎉**

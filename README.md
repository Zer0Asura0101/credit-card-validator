# 🏦 Validador de Cartão de Crédito

<div align="center">

![Badge](https://img.shields.io/badge/.NET-10.0-512BD4?style=flat-square&logo=dotnet)
![Badge](https://img.shields.io/badge/ASP.NET%20Core-10.0-512BD4?style=flat-square&logo=dotnet)
![Badge](https://img.shields.io/badge/License-MIT-green?style=flat-square)
![Badge](https://img.shields.io/badge/Status-Completo-brightgreen?style=flat-square)

Uma aplicação web completa para validação de cartões de crédito, identificando bandeira e aplicando o algoritmo de Luhn.

[Características](#características) • [Instalação](#instalação) • [Uso](#uso) • [API](#api) • [Arquitetura](#arquitetura) • [Contribuição](#contribuição)

</div>

---

## 📋 Sumário

- [Visão Geral](#visão-geral)
- [Características](#características)
- [Tecnologias](#tecnologias)
- [Requisitos](#requisitos)
- [Instalação](#instalação)
- [Como Usar](#como-usar)
- [API REST](#api-rest)
- [Arquitetura](#arquitetura)
- [Estrutura de Pastas](#estrutura-de-pastas)
- [Exemplos](#exemplos)
- [Desenvolvimento](#desenvolvimento)
- [Contribuição](#contribuição)
- [Licença](#licença)

---

## 🎯 Visão Geral

O **Validador de Cartão de Crédito** é uma aplicação educacional desenvolvida como desafio da DIO (Digital Innovation One). A aplicação demonstra:

- ✅ Validação de cartões através do **Algoritmo de Luhn**
- 🏷️ Identificação automática de **bandeiras** (Visa, MasterCard, American Express, Elo, Discover)
- 🔒 Mascaramento seguro do número do cartão
- 🎨 Interface moderna e responsiva
- 🚀 API REST completa com Swagger
- 📡 Comunicação frontend-backend

---

## ⭐ Características

### Backend (ASP.NET Core)
- ✅ Validação com **Algoritmo de Luhn** (padrão internacional)
- 🎯 Detecção inteligente de bandeiras
- 🔍 Endpoints REST bem documentados
- 📚 Swagger UI integrado para testes
- 🛡️ CORS habilitado para frontend local
- 🧪 Modelos de request/response estruturados

### Frontend (HTML/JavaScript)
- 🎨 Interface moderna com gradiente
- 📱 100% responsivo (mobile-first)
- ✨ Validações em tempo real
- 🎭 Feedback visual (loading, erros, sucesso)
- 🔐 Mascaramento automático de números
- 🌊 Formatação de entrada com espaços

### Funcionalidades
- 💳 Valida números de 13 a 19 dígitos
- 🏷️ Detecta 5+ bandeiras diferentes
- 🔒 Mascaramento de números sensíveis
- ⚡ Resposta instantânea
- 📊 Histórico local (pode ser expandido)

---

## 🛠️ Tecnologias

### Backend
```
.NET 10.0
ASP.NET Core 10.0
C# 13
Swashbuckle.AspNetCore (Swagger)
```

### Frontend
```
HTML5
CSS3 (Moderno com Flexbox/Grid)
JavaScript (Vanilla ES6+)
Fetch API
```

### Ferramentas
```
Visual Studio Code
Git & GitHub
dotnet CLI
```

---

## 📋 Requisitos

### Antes de começar, você precisa ter:

- **[.NET 10.0 SDK](https://dotnet.microsoft.com/download)** instalado
- **Git** para controle de versão
- Um **editor de código** (VS Code, Visual Studio, etc.)
- **Node.js/npm** (opcional, se usar HTTP Server)

Verificar instalação:
```bash
dotnet --version
git --version
```

---

## 🚀 Instalação

### 1. Clonar o Repositório

```bash
git clone https://github.com/seu-usuario/credit-card-validator.git
cd credit-card-validator
```

### 2. Estrutura Inicial

```
credit-card-validator/
├── backend-api/
│   └── BackendApi/                    # Projeto principal ASP.NET Core
│       ├── Controllers/               # Endpoints da API
│       ├── Services/                  # Lógica de negócio
│       ├── Models/                    # DTOs de request/response
│       ├── Program.cs                 # Configuração da aplicação
│       └── BackendApi.csproj          # Dependências
├── frontend-web/                      # Frontend HTML/JS
│   ├── index.html                     # Interface principal
│   └── script.js                      # Lógica do frontend
├── core/                              # Arquivos de núcleo (não usados)
├── console-app/                       # App console (não usado)
└── README.md                          # Este arquivo
```

### 3. Restaurar Dependências

```bash
cd backend-api/BackendApi
dotnet restore
```

### 4. Compilar o Projeto

```bash
dotnet build
```

### 5. Iniciar a Aplicação

```bash
# Terminal 1: Iniciar Backend
dotnet run

# Saída esperada:
# Building...
# info: Microsoft.Hosting.Lifetime[14]
# Now listening on: http://localhost:5000
# Application started. Press Ctrl+C to exit.
```

### 6. Abrir o Frontend

```bash
# Opção 1: Abrir diretamente no navegador
# File > Open > frontend-web/index.html

# Opção 2: Usar Python HTTP Server
cd ../../frontend-web
python -m http.server 8000
# Acessar: http://localhost:8000
```

---

## 💻 Como Usar

### Passo a Passo

1. **Abra o aplicativo** no navegador (http://localhost:5000 ou http://localhost:8000)

2. **Digite o número do cartão** no campo de entrada:
   - Aceita 13-19 dígitos
   - Formata automaticamente com espaços
   - Exemplo: `4111 1111 1111 1111`

3. **Clique em "Validar Cartão"** ou pressione Enter

4. **Visualize o resultado**:
   - ✅ Status (Válido/Inválido)
   - 🏷️ Bandeira detectada
   - 🔒 Número mascarado

### Cartões de Teste

```
Visa:
4111 1111 1111 1111
4556 7375 8689 9855

MasterCard:
5105 1051 0510 5100
2720 9999 9999 9999

American Express:
3782 822463 10005
3714 4963 5388 005

Elo:
4011 1111 1111 1111
```

---

## 🔌 API REST

### Base URL
```
http://localhost:5000/api
```

### Documentação Interativa
```
http://localhost:5000/swagger
```

### Endpoints

#### 1. **Validar Cartão**
```http
POST /api/creditcard/validate
Content-Type: application/json

{
  "cardNumber": "4111111111111111"
}
```

**Resposta (200 OK):**
```json
{
  "isValid": true,
  "brand": "Visa",
  "message": "Cartão válido"
}
```

**Resposta (400 Bad Request):**
```json
{
  "isValid": false,
  "message": "Número do cartão não fornecido"
}
```

---

#### 2. **Detectar Bandeira**
```http
POST /api/creditcard/detect-brand
Content-Type: application/json

{
  "cardNumber": "5105105105105100"
}
```

**Resposta (200 OK):**
```json
{
  "brand": "MasterCard",
  "isValid": true,
  "cardNumber": "****5100"
}
```

---

### Códigos de Resposta HTTP

| Código | Significado |
|--------|-------------|
| 200 | ✅ Sucesso |
| 400 | ⚠️ Solicitação inválida |
| 404 | ❌ Endpoint não encontrado |
| 500 | 🔥 Erro do servidor |

---

## 🏗️ Arquitetura

### Padrão de Design: Camadas

```
┌─────────────────────────────────────┐
│         FRONTEND (Web)              │
│  HTML5 + CSS3 + JavaScript (ES6+)   │
└──────────────┬──────────────────────┘
               │ HTTP/JSON
┌──────────────▼──────────────────────┐
│        API REST (Controllers)       │
│    CreditCardController.cs          │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│      SERVIÇOS (Business Logic)      │
│  CreditCardValidatorService.cs      │
│  - ValidateLuhn()                   │
│  - DetectBrand()                    │
└──────────────┬──────────────────────┘
               │
┌──────────────▼──────────────────────┐
│    MODELOS (Data Structures)        │
│  - ValidationRequest                │
│  - ValidationResponse               │
└─────────────────────────────────────┘
```

### Fluxo de Dados

```
1. Usuário digita número → Frontend valida entrada
2. Frontend envia POST → API Backend
3. API recebe JSON → Desserializa para ValidationRequest
4. Controller injeta Service → Service executa lógica
5. Service retorna resultado → Controller retorna JSON
6. Frontend recebe → Exibe resultado formatado
```

---

## 📁 Estrutura de Pastas

```
credit-card-validator/
│
├── 📂 backend-api/
│   ├── 📂 BackendApi/                    # Projeto ASP.NET Core
│   │   ├── 📂 Controllers/
│   │   │   └── CreditCardController.cs   # Endpoints HTTP
│   │   ├── 📂 Services/
│   │   │   └── CreditCardValidatorService.cs  # Lógica validação
│   │   ├── 📂 Models/
│   │   │   ├── ValidationRequest.cs      # DTO entrada
│   │   │   └── ValidationResponse.cs     # DTO saída
│   │   ├── 📂 Properties/
│   │   │   └── launchSettings.json       # Configuração de porta
│   │   ├── 📂 obj/                       # Build artifacts
│   │   ├── 📂 bin/                       # Compilados
│   │   ├── Program.cs                    # Entry point
│   │   ├── appsettings.json              # Configurações
│   │   ├── appsettings.Development.json  # Config desenvolvimento
│   │   ├── BackendApi.csproj             # Dependências NuGet
│   │   └── BackendApi.http               # Exemplos HTTP
│   │
│   └── 📂 Services/ (deprecated)         # Não usado
│
├── 📂 frontend-web/
│   ├── index.html                        # Página principal
│   ├── script.js                         # Lógica JavaScript
│   └── README_FRONTEND.md                # Documentação frontend
│
├── 📂 core/                              # Núcleo (não usado)
│   ├── LuhnValidator
│   └── CardBrandDetector
│
├── 📂 console-app/                       # Console (não usado)
│   └── program
│
├── 📂 .github/
│   └── 📂 workflows/
│       └── ci.yml                        # CI/CD (opcional)
│
├── 📂 docs/
│   ├── API.md                            # Documentação API
│   ├── ARCHITECTURE.md                   # Detalhes arquitetura
│   └── EXAMPLES.md                       # Exemplos uso
│
├── .gitignore
├── README.md                             # Este arquivo
└── Credit Card Validator.slnx            # Solution file
```

---

## 💡 Exemplos

### JavaScript (Frontend)

```javascript
// Validar cartão
const cardNumber = "4111111111111111";
const response = await fetch('http://localhost:5000/api/creditcard/validate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ cardNumber })
});

const result = await response.json();
console.log(result);
// Output: { isValid: true, brand: "Visa", message: "Cartão válido" }
```

### cURL (Teste de API)

```bash
# Validar cartão
curl -X POST http://localhost:5000/api/creditcard/validate \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"4111111111111111"}'

# Detectar bandeira
curl -X POST http://localhost:5000/api/creditcard/detect-brand \
  -H "Content-Type: application/json" \
  -d '{"cardNumber":"5105105105105100"}'
```

### C# (Backend)

```csharp
// Usar o serviço diretamente
bool isValid = CreditCardValidatorService.ValidateLuhn("4111111111111111");
string brand = CreditCardValidatorService.DetectBrand("5105105105105100");

Console.WriteLine($"Válido: {isValid}");  // true
Console.WriteLine($"Marca: {brand}");      // MasterCard
```

---

## 🔧 Desenvolvimento

### Executar em Modo Debug

```bash
cd backend-api/BackendApi
dotnet run --configuration Debug
```

### Hot Reload (ASP.NET Core)

```bash
dotnet watch run
```

### Testes (Manual com Swagger)

1. Acesse: http://localhost:5000/swagger
2. Clique em "Try it out"
3. Digite payload JSON
4. Clique "Execute"

### Adicionar Nova Bandeira

**Editar:** `backend-api/BackendApi/Services/CreditCardValidatorService.cs`

```csharp
public static string DetectBrand(string cardNumber)
{
    // ... código existente ...
    
    // Adicionar nova bandeira
    if (cardNumber.StartsWith("1234"))
        return "NovaCardeira";
    
    return "Desconhecida";
}
```

---

## 🚀 Deploy

### Publicar Release

```bash
cd backend-api/BackendApi
dotnet publish -c Release -o ./publish
```

### Docker (Opcional)

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /app
COPY . .
RUN dotnet restore
RUN dotnet publish -c Release -o ./publish

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app/publish .
ENTRYPOINT ["dotnet", "BackendApi.dll"]
```

```bash
docker build -t credit-card-validator .
docker run -p 5000:5000 credit-card-validator
```

---

## 🐛 Troubleshooting

### Erro: "Port 5000 already in use"

```bash
# Liberar porta (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Liberar porta (Linux/Mac)
lsof -ti:5000 | xargs kill -9
```

### Erro: "Cannot GET /"

- Certifique-se de acessar `http://localhost:5000/api/creditcard/validate` (não a raiz)
- Para frontend, abra `frontend-web/index.html`

### CORS Error

- Já configurado em `Program.cs`
- Se tiver problemas, verifique `AddCors()` e `UseCors()`

### Swagger não aparece

- Acesse: `http://localhost:5000/swagger`
- Se não funcionar, reinicie o servidor

---

## 🤝 Contribuição

### Como Contribuir

1. **Fork** o projeto
   ```bash
   git clone https://github.com/seu-usuario/credit-card-validator.git
   ```

2. **Crie uma branch** para sua feature
   ```bash
   git checkout -b feature/minha-feature
   ```

3. **Faça seus commits**
   ```bash
   git commit -m "Adiciona validação de CPF"
   ```

4. **Push para a branch**
   ```bash
   git push origin feature/minha-feature
   ```

5. **Abra um Pull Request**

### Ideias de Melhorias

- ✨ Suporte a mais bandeiras
- 📊 Dashboard com estatísticas
- 🗄️ Histórico de validações (Database)
- 🔐 Rate limiting
- 📱 App mobile (React Native)
- 🧪 Testes unitários
- 🔗 Integração com sistemas de pagamento
- 🌍 Suporte a múltiplos idiomas

---

## 📊 Estatísticas

```
Linhas de Código: ~500+
Endpoints: 2
Bandeiras Suportadas: 5+
Responsivo: Sim (Mobile, Tablet, Desktop)
Performance: < 100ms
Cobertura de Testes: Expandível
```

---

## 📝 Licença

Este projeto é licenciado sob a **MIT License** - veja o arquivo [LICENSE](LICENSE) para detalhes.

```
MIT License

Copyright (c) 2026

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 👨‍💻 Autor

**Daniel Oliveira**
- GitHub: [@seu-usuario](https://github.com/seu-usuario)
- LinkedIn: [seu-perfil](https://linkedin.com/in/seu-perfil)
- Email: seu@email.com

---

## 🙏 Agradecimentos

- **DIO (Digital Innovation One)** - Plataforma de aprendizado
- **Microsoft** - .NET e ASP.NET Core
- **Comunidade Open Source** - Inspiração e ferramentas

---

## 📚 Recursos Adicionais

### Documentação Oficial
- [Documentação .NET](https://docs.microsoft.com/dotnet)
- [ASP.NET Core](https://docs.microsoft.com/aspnet/core)
- [Algoritmo de Luhn](https://en.wikipedia.org/wiki/Luhn_algorithm)

### Referências
- [MDN Web Docs](https://developer.mozilla.org)
- [Swagger/OpenAPI](https://swagger.io)
- [REST API Best Practices](https://restfulapi.net)

### Comunidades
- [Stack Overflow](https://stackoverflow.com)
- [Dev.to](https://dev.to)
- [GitHub Discussions](https://github.com)

---

<div align="center">

⭐ Se gostou do projeto, deixe uma star!

[![GitHub stars](https://img.shields.io/github/stars/seu-usuario/credit-card-validator?style=social)](https://github.com/seu-usuario/credit-card-validator)

**Desenvolvido com ❤️ e GitHub Copilot**

</div>

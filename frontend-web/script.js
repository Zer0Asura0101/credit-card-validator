/**
 * Validador de Cartão de Crédito - Frontend
 * Conecta com a API backend para validação
 */

const API_BASE_URL = 'http://localhost:5000/api';

// Formatar número do cartão com espaços
function formatarCartao(numero) {
    return numero
        .replace(/\s/g, '')
        .replace(/(\d{4})/g, '$1 ')
        .trim();
}

// Remover caracteres especiais
function limparNumero(numero) {
    return numero.replace(/\s/g, '').replace(/-/g, '');
}

// Obter classe da bandeira para styling
function obterClasseBandeira(bandeira) {
    const banda = bandeira.toLowerCase().replace(/\s+/g, '');
    if (banda.includes('visa')) return 'visa';
    if (banda.includes('mastercard')) return 'mastercard';
    if (banda.includes('amex') || banda.includes('americanexpress')) return 'amex';
    if (banda.includes('elo')) return 'elo';
    if (banda.includes('discover')) return 'discover';
    return 'unknown';
}

// Atualizar input enquanto digitação (formatação)
document.getElementById('cardNumber').addEventListener('input', function (e) {
    let valor = e.target.value;
    valor = limparNumero(valor);
    if (valor.length > 19) {
        valor = valor.substring(0, 19);
    }
    e.target.value = formatarCartao(valor);
});

// Função principal de validação
async function validarCartao() {
    const cardNumberInput = document.getElementById('cardNumber');
    const cardNumber = limparNumero(cardNumberInput.value);
    
    // Validação básica
    if (!cardNumber) {
        exibirErro('Por favor, digite o número do cartão');
        return;
    }

    if (cardNumber.length < 13 || cardNumber.length > 19) {
        exibirErro('O número do cartão deve ter entre 13 e 19 dígitos');
        return;
    }

    if (!/^\d+$/.test(cardNumber)) {
        exibirErro('O número do cartão deve conter apenas dígitos');
        return;
    }

    // Mostrar loading
    mostrarLoading(true);
    limparResultado();
    limparErro();

    try {
        // Chamar API
        const response = await fetch(`${API_BASE_URL}/creditcard/validate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ cardNumber: cardNumber })
        });

        if (!response.ok) {
            throw new Error(`Erro HTTP: ${response.status}`);
        }

        const data = await response.json();

        // Exibir resultado
        exibirResultado(data, cardNumber);

    } catch (error) {
        console.error('Erro ao validar cartão:', error);
        exibirErro(`Erro ao conectar com o servidor: ${error.message}`);
    } finally {
        mostrarLoading(false);
    }
}

// Exibir resultado da validação
function exibirResultado(data, cardNumber) {
    const resultDiv = document.getElementById('result');
    const resultTitle = document.getElementById('resultTitle');
    const statusValue = document.getElementById('statusValue');
    const brandValue = document.getElementById('brandValue');
    const maskedValue = document.getElementById('maskedValue');

    // Determinar título e classes
    const isValid = data.isValid;
    const titulo = isValid ? '✅ Cartão Válido!' : '❌ Cartão Inválido';
    
    resultDiv.classList.remove('valid', 'invalid');
    resultDiv.classList.add(isValid ? 'valid' : 'invalid');

    // Atualizar conteúdo
    resultTitle.textContent = titulo;
    
    statusValue.textContent = isValid ? 'VÁLIDO' : 'INVÁLIDO';
    statusValue.className = `result-value ${isValid ? 'status-valid' : 'status-invalid'}`;

    // Formatar brandeira com logo
    const classeBandeira = obterClasseBandeira(data.brand);
    brandValue.innerHTML = `<span class="brand-logo ${classeBandeira}">${data.brand}</span>`;

    // Número mascarado
    maskedValue.textContent = maskCardNumber(cardNumber);

    // Mostrar resultado
    resultDiv.style.display = 'block';

    // Scroll para resultado
    resultDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Mascarar número do cartão (mostrar apenas últimos 4 dígitos)
function maskCardNumber(cardNumber) {
    if (cardNumber.length <= 4) {
        return cardNumber;
    }
    return '*'.repeat(cardNumber.length - 4) + cardNumber.substring(cardNumber.length - 4);
}

// Exibir erro
function exibirErro(mensagem) {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.textContent = mensagem;
    errorDiv.classList.add('show');
    errorDiv.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Limpar erro
function limparErro() {
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.classList.remove('show');
    errorDiv.textContent = '';
}

// Limpar resultado
function limparResultado() {
    const resultDiv = document.getElementById('result');
    resultDiv.style.display = 'none';
}

// Controlar loading
function mostrarLoading(show) {
    const loading = document.getElementById('loading');
    loading.style.display = show ? 'block' : 'none';
}

// Validação ao pressionar Enter
document.getElementById('cardNumber').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        validarCartao();
    }
});

// Inicializar
window.addEventListener('DOMContentLoaded', function () {
    console.log('Validador de Cartão iniciado');
    console.log(`API Base URL: ${API_BASE_URL}`);
});

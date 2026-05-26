document.addEventListener("DOMContentLoaded", () => {
    
    // =============================================
    // 1. RECUPERAÇÃO DO VALOR DO CARRINHO
    // =============================================
    const totalCompra = localStorage.getItem('totalCompra') 
                   || localStorage.getItem('carrinhoTotal') 
                   || localStorage.getItem('cartTotal');

    const valorSubtotalTxt = document.getElementById('valor-subtotal');
    const valorTotalTxt = document.getElementById('valor-total');

    if (totalCompra) {
        // Remove R$, espaços vazios e ajusta a vírgula para ponto decimal
        let valorLimpo = totalCompra.replace('R$', '').replace(/\s/g, '').replace(',', '.');
        const valorNumerico = parseFloat(valorLimpo);
        
        if (!isNaN(valorNumerico)) {
            const valorFormatado = `R$ ${valorNumerico.toFixed(2).replace('.', ',')}`;
            if (valorSubtotalTxt) valorSubtotalTxt.innerText = valorFormatado;
            if (valorTotalTxt) valorTotalTxt.innerText = valorFormatado;
            console.log("Checkout carregado com o valor:", valorFormatado);
        }
    } else {
        // Fallback amigável: Não expulsa o usuário da tela, facilitando seus testes locais
        console.warn("Nenhum valor encontrado no LocalStorage. Exibindo padrão.");
        if (valorSubtotalTxt) valorSubtotalTxt.innerText = "R$ 0,00";
        if (valorTotalTxt) valorTotalTxt.innerText = "R$ 0,00";
    }

    // =============================================
    // 2. MÁSCARAS DOS INPUTS (MELHORIA DE UX)
    // =============================================
    const cardInput = document.getElementById('card-number');
    const expiryInput = document.getElementById('expiry-date');
    const cepInput = document.getElementById('cep-input');

    // Máscara do Cartão (0000 0000 0000 0000)
    if (cardInput) {
        cardInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            v = v.match(/.{1,4}/g)?.join(' ') || '';
            e.target.value = v;
        });
    }

    // Máscara de Validade (MM/AA)
    if (expiryInput) {
        expiryInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 2) {
                v = v.substring(0, 2) + '/' + v.substring(2, 4);
            }
            e.target.value = v;
        });
    }

    // Máscara de CEP (00000-000)
    if (cepInput) {
        cepInput.addEventListener('input', (e) => {
            let v = e.target.value.replace(/\D/g, '');
            if (v.length > 5) {
                v = v.substring(0, 5) + '-' + v.substring(5, 8);
            }
            e.target.value = v;
        });
    }

    // =============================================
    // 3. SUBMIT E FEEDBACK DE SUCESSO
    // =============================================
    const paymentForm = document.getElementById('payment-form');
    
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Busca o botão dinamicamente (seja ele .btn-main ou .btn-pay)
            const btn = document.querySelector('.btn-main') || document.querySelector('.btn-pay');
            
            // Ativa o estado visual de carregamento
            if (btn) {
                btn.innerText = "Processando...";
                btn.style.opacity = "0.7";
                btn.style.pointerEvents = "none";
            }
            
            setTimeout(() => {
                alert("Obrigado! Seu pedido na Vetro Vivo foi iniciado com sucesso.");
                
                // Limpa os registros do carrinho para evitar duplicidade posterior
                localStorage.removeItem('totalCompra');
                localStorage.removeItem('carrinhoTotal');
                localStorage.removeItem('cartTotal');
                
                // Redireciona para a home
                window.location.href = "../tela_inicial/index.html";
            }, 2000);
        });
    }
});
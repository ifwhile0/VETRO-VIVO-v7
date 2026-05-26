const IMAGES = "../assets/"; 
const listaProdutos = [
    // --- PEIXES ---
    { id: 1,  cat: "peixes",    classe: "acara",        nome: "Acará Disco Blue",          preco: "180,00",    icon: "🐠", Image: "pexels-soc-nang-d-ng-2150345854-35337885.jpg" },
    { id: 2,  cat: "peixes",    classe: "neon",         nome: "Neon Cardinal",              preco: "4,50",      icon: "🐟", Image: "pexels-andromeda99-36851956.jpg" },
    { id: 3,  cat: "peixes",    classe: "bandeira",     nome: "Bandeira Marmorato",          preco: "28,00",     icon: "🐠", Image: "pexels-andromeda99-36180419.jpg" },
    { id: 4,  cat: "peixes",    classe: "guppy",        nome: "Guppy Show",                 preco: "15,00",     icon: "🐟", Image: "pexels-kushgaurav-36426327.jpg" },
    { id: 5,  cat: "peixes",    classe: "molinesia",    nome: "Molinésia Negra",            preco: "12,00",     icon: "🐠", Image: "pexels-dio-arapogiannis-40036220-7254934.jpg" },
    { id: 6,  cat: "peixes",    classe: "betta",        nome: "Betta Halfmoon Special",     preco: "45,00",     icon: "🐟", Image: "pexels-d-minh-ha-tu-n-2147504760-29704986.jpg" },
    { id: 7,  cat: "peixes",    classe: "corydora",     nome: "Corydora Albina",            preco: "12,00",     icon: "🐡", Image: "pexels-michal-petras-2152077115-32224426.jpg" },
    { id: 8,  cat: "peixes",    classe: "kinguio",      nome: "Kinguio Oranda Red",         preco: "85,00",     icon: "🐠", Image: "pexels-richard-l-2150581203-34443284.jpg" },
    { id: 9,  cat: "peixes",    classe: "mato-grosso",  nome: "Mato Grosso Véu",            preco: "8,00",      icon: "🐟", Image: "tetra_matogrosso_super_veu_3_a_4_cm_hyphessobrycon_eques_maravilhoso_105_1_57f441d0d9bab7a7fb1a06cc3f77f5f1.webp" },
    { id: 10, cat: "peixes",    classe: "ramirezi",     nome: "Ramirezi Electric Blue",     preco: "35,00",     icon: "🐠", Image: "ramirezi_eletric_blue_koi_mikrogeophagus_ramirezi_4335_1_1ab06b03d91ca8ff17dc8cd641678b92.webp" },

    // --- AQUÁRIOS ---
    { id: 41, cat: "aquarios",  classe: "extra-clear-10", nome: "Extra Clear 10L",         preco: "110,00",    icon: "💎", Image: "aquario_clear_10l.jpeg" },
    { id: 42, cat: "aquarios",  classe: "extra-clear-20", nome: "Extra Clear 20L",         preco: "190,00",    icon: "💎", Image: "aquario_clear_20l.jpeg" },
    { id: 43, cat: "aquarios",  classe: "extra-clear-40", nome: "Extra Clear 40L",         preco: "350,00",    icon: "💎", Image: "aquario_clear_40l.jpeg" },
    { id: 61, cat: "aquarios",  classe: "curvo-10",       nome: "Curvo Frontal 10L",        preco: "145,00",    icon: "🌊", Image: "aquario_curvo_10l.webp" },
    { id: 62, cat: "aquarios",  classe: "curvo-30",       nome: "Curvo Frontal 30L",        preco: "280,00",    icon: "🌊", Image: "aquario_curvo_20l.webp" },
    { id: 71, cat: "aquarios",  classe: "nano-reef",      nome: "Nano Reef Pro 15L",        preco: "420,00",    icon: "🏖️", Image: "aquario_nano_reef_15l.webp" },
    { id: 72, cat: "aquarios",  classe: "beteira",        nome: "Beteira de Luxo 2L",       preco: "45,00",     icon: "💠", Image: "aquario_beteira.webp" },
    { id: 73, cat: "aquarios",  classe: "sextavado",      nome: "Sextavado Decor",          preco: "160,00",    icon: "💎", Image: "aquario_sextravado.webp" },
    { id: 74, cat: "aquarios",  classe: "hospital",       nome: "Aquário Hospital 5L",      preco: "60,00",     icon: "🏥", Image: "aquario_hospital.jpeg" },
    { id: 75, cat: "aquarios",  classe: "plug-play",      nome: "Smart Tank 50L (Full)",    preco: "1.250,00",  icon: "📱", Image: "aquario_smart.webp" },

    // --- FILTROS ---
    { id: 81, cat: "filtros",   classe: "hangon-100",   nome: "Hang-on 100 L/H",            preco: "65,00",     icon: "⚙️", Image: "filtro_hang_on_100.webp" },
    { id: 82, cat: "filtros",   classe: "hangon-300",   nome: "Hang-on XP 300 L/H",        preco: "120,00",    icon: "⚙️", Image: "filtro_hang_300.webp" },
    { id: 83, cat: "filtros",   classe: "hangon-600",   nome: "Hang-on Max 600 L/H",        preco: "210,00",    icon: "⚙️", Image: "filtro_hang_600.webp" },
    { id: 84, cat: "filtros",   classe: "canister-mini",nome: "Mini Canister 400 L/H",      preco: "380,00",    icon: "📦", Image: "filtro_mini_canister.webp" },
    { id: 85, cat: "filtros",   classe: "canister-pro", nome: "Canister Pro 1200 L/H",     preco: "850,00",    icon: "📦", Image: "filtro_canister_pro_1200.webp" },
    { id: 86, cat: "filtros",   classe: "interno-sub",  nome: "Filtro Interno Submerso",    preco: "45,00",     icon: "🌀", Image: "filtro_interno.webp" },
    { id: 87, cat: "filtros",   classe: "esponja",      nome: "Filtro de Esponja Bio",     preco: "25,00",     icon: "🧽", Image: "filtro_esponja2.jpg" },
    { id: 88, cat: "filtros",   classe: "uv-cleaner",   nome: "Filtro UV Esterilizador",    preco: "290,00",    icon: "🟣", Image: "filtro_esterilizador.jpg" },
    { id: 89, cat: "filtros",   classe: "sump-box",     nome: "Sump Lateral Custom",        preco: "180,00",    icon: "📐", Image: "filtro_sump_acrlico_lateral.webp" },
    { id: 90, cat: "filtros",   classe: "skimmer",      nome: "Protein Skimmer Nano",      preco: "320,00",    icon: "🧼", Image: "filtro_protein_skimmer.webp" },

    // --- LUMINÁRIAS ---
    { id: 111, cat: "luminarias", classe: "led-slim-20",    nome: "LED Slim White 20cm",    preco: "45,00",     icon: "💡", Image: "iluminaria_led_20_cm.webp" },
    { id: 112, cat: "luminarias", classe: "led-slim-40",    nome: "LED Slim White 40cm",    preco: "85,00",     icon: "💡", Image: "iluminaria_led_40_cm.webp" },
    { id: 113, cat: "luminarias", classe: "rgb-power",      nome: "RGB Power WRGB 30cm",    preco: "165,00",    icon: "🌈", Image: "iluminaria_rgb_30_cm.webp" },
    { id: 114, cat: "luminarias", classe: "rgb-pro",        nome: "RGB Pro Bluetooth 60cm", preco: "480,00",    icon: "📱", Image: "iluminaria_rgb_60_cm.webp" },
    { id: 115, cat: "luminarias", classe: "led-actinica",   nome: "LED Actínica (Azul)",    preco: "110,00",    icon: "🔵", Image: "led_actinica_azul.webp" },
    { id: 116, cat: "luminarias", classe: "spot-plantado",  nome: "Spot Plantado 10W",      preco: "95,00",     icon: "🌱", Image: "iluminaria_spot_10W_led.jpeg" },
    { id: 117, cat: "luminarias", classe: "clipe-led",      nome: "Clipe LED Nano",         preco: "35,00",     icon: "📎", Image: "iluminaria_spot_10W_led.jpeg" },
    { id: 118, cat: "luminarias", classe: "calha-dupla",    nome: "Calha Dupla T5 LED",     preco: "220,00",    icon: "📏", Image: "calha_dupla.webp" },       
    { id: 119, cat: "luminarias", classe: "led-noturno",    nome: "Moonlight Noturna",      preco: "55,00",     icon: "🌙", Image: "iluminaria_lua.jpg" },      
    { id: 120, cat: "luminarias", classe: "aquario-full",   nome: "Painel Full Spectrum",   preco: "650,00",    icon: "☀️", Image: "painel_full_spectrum.jpeg" } 
];

// --- LÓGICA DO CARRINHO ---
let carrinho = [];
let total = 0;

function toggleCarrinho() {
    document.getElementById('carrinho-lateral').classList.toggle('active');
}

// Corrigido: Converte a string de preço em número válido para cálculos matemáticos
function adicionar(nome, precoString) {
    // Transforma "1.250,00" em 1250.00 ou "4,50" em 4.50
    const precoLimpo = precoString.replace('.', '').replace(',', '.');
    const preco = parseFloat(precoLimpo);

    carrinho.push({ nome, preco });
    atualizarCarrinho();
    
    // Abre o carrinho automaticamente ao adicionar
    if(!document.getElementById('carrinho-lateral').classList.contains('active')){
        toggleCarrinho();
    }
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista-itens');
    const totalElemento = document.getElementById('total-cart');
    
    lista.innerHTML = '';
    total = 0;

    carrinho.forEach((item, index) => {
        total += item.preco;
        lista.innerHTML += `
            <div class="item-row">
                <span>${item.nome}</span>
                <span>R$ ${item.preco.toFixed(2).replace('.', ',')} 
                    <button class="btn-remover" onclick="remover(${index})">x</button>
                </span>
            </div>
        `;
    });

    totalElemento.innerText = `R$ ${total.toFixed(2).replace('.', ',')}`;
}

function irParaPagamento() {
    if (carrinho.length === 0) {
        alert("Seu carrinho está vazio!");
        return;
    }
    localStorage.setItem('totalCompra', total.toFixed(2));
    window.location.href = "../tela_pagamento/pagamento.html";
}

// --- RENDERIZAÇÃO DOS CARDS ---
function renderizarProdutos(produtosFiltrados) {
    const grid = document.getElementById('mainGrid');
    if(!grid) return; // Segurança caso o script rode em outra página
    
    grid.innerHTML = "";

    produtosFiltrados.forEach(p => {
        const card = document.createElement('div');
        card.className = `product-card ${p.cat} ${p.classe}`;
        const imgSrc = IMAGES + p.Image;

        // Modificado: O botão "Comprar" agora chama a função adicionar() passando os dados do item atual
        card.innerHTML = `
            <div class="product-img">
                <img 
                    src="${imgSrc}" 
                    alt="${p.nome}"
                    onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                >
                <span class="product-icon" style="display:none;">${p.icon}</span>
            </div>
            <div class="product-info">
                <h3>${p.nome}</h3>
                <span class="price">R$ ${p.preco}</span>
                <button onclick="adicionar('${p.nome}', '${p.preco}')" class="btn-buy">Comprar</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// --- CONTROLE DOS FILTROS ---
const btns = document.querySelectorAll('.filter-btn');
btns.forEach(btn => {
    btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const categoria = btn.getAttribute('data-filter');
        const filtrados = categoria === 'all'
            ? listaProdutos
            : listaProdutos.filter(prod => prod.cat === categoria);

        renderizarProdutos(filtrados);
    });
});

// INICIALIZAÇÃO
renderizarProdutos(listaProdutos);
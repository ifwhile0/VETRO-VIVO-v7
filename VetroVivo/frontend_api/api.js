// Configuração da API
const API_CONFIG = {
  BASE_URL: 'http://localhost:5000/api',
  TIMEOUT: 10000,
  STORAGE_KEYS: {
    ACCESS_TOKEN: 'accessToken',
    REFRESH_TOKEN: 'refreshToken',
    CUSTOMER: 'customer',
    TOKEN_EXPIRY: 'tokenExpiry'
  }
};

/**
 * Função auxiliar para fazer requisições HTTP
 * @param {string} endpoint - Endpoint da API (ex: '/auth/login')
 * @param {Object} options - Opções (method, body, headers, etc)
 * @returns {Promise<any>}
 */
async function apiCall(endpoint, options = {}) {
  const {
    method = 'GET',
    body = null,
    requireAuth = true,
    timeout = API_CONFIG.TIMEOUT
  } = options;

  try {
    // Garantir token válido se autenticação é necessária
    if (requireAuth) {
      await ensureValidToken();
    }

    const headers = {
      'Content-Type': 'application/json',
      ...options.headers
    };

    // Adicionar Authorization header se há token
    const token = getAccessToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }

    const fetchOptions = {
      method,
      headers,
      timeout
    };

    if (body) {
      fetchOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
    }

    const url = `${API_CONFIG.BASE_URL}${endpoint}`;
    console.log(`[API] ${method} ${url}`);

    const response = await fetch(url, fetchOptions);
    const data = await response.json();

    if (!response.ok) {
      throw new ApiError(data.message || `HTTP ${response.status}`, response.status, data);
    }

    return data;
  } catch (error) {
    if (error instanceof ApiError) {
      throw error;
    }
    throw new ApiError(error.message, 0, error);
  }
}

/**
 * Classe de erro customizado para API
 */
class ApiError extends Error {
  constructor(message, status = 0, data = null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.data = data;
  }
}

// ============================================
// AUTENTICAÇÃO
// ============================================

/**
 * Fazer login
 */
async function login(email, password, rememberMe = true) {
  const response = await apiCall('/auth/login', {
    method: 'POST',
    body: { email, password, rememberMe },
    requireAuth: false
  });

  if (response.success) {
    setAuthTokens(response.accessToken, response.refreshToken);
    if (response.customer) {
      localStorage.setItem(API_CONFIG.STORAGE_KEYS.CUSTOMER, JSON.stringify(response.customer));
    }
  }

  return response;
}

/**
 * Registrar novo cliente
 */
async function register(email, password, confirmPassword, firstName, lastName, phone = '', cpf = '') {
  return apiCall('/auth/register', {
    method: 'POST',
    body: { email, password, confirmPassword, firstName, lastName, phone, cpf },
    requireAuth: false
  });
}

/**
 * Fazer logout
 */
async function logout() {
  try {
    await apiCall('/auth/logout', { method: 'POST' });
  } finally {
    clearAuthTokens();
  }
}

/**
 * Renovar token usando refresh token
 */
async function refreshToken() {
  const refreshTokenValue = getRefreshToken();
  if (!refreshTokenValue) {
    throw new ApiError('No refresh token available');
  }

  const response = await apiCall('/auth/refresh-token', {
    method: 'POST',
    body: { refreshToken: refreshTokenValue },
    requireAuth: false
  });

  if (response.success) {
    setAuthTokens(response.accessToken, response.refreshToken);
  }

  return response;
}

/**
 * Verificar usuário autenticado
 */
async function getCurrentUser() {
  return apiCall('/auth/me', { requireAuth: true });
}

// ============================================
// GERENCIAMENTO DE TOKENS
// ============================================

/**
 * Armazenar tokens
 */
function setAuthTokens(accessToken, refreshToken) {
  localStorage.setItem(API_CONFIG.STORAGE_KEYS.ACCESS_TOKEN, accessToken);
  localStorage.setItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
  
  // Token expira em 60 minutos
  const expiryTime = new Date().getTime() + (60 * 60 * 1000);
  localStorage.setItem(API_CONFIG.STORAGE_KEYS.TOKEN_EXPIRY, expiryTime.toString());
}

/**
 * Obter access token
 */
function getAccessToken() {
  return localStorage.getItem(API_CONFIG.STORAGE_KEYS.ACCESS_TOKEN);
}

/**
 * Obter refresh token
 */
function getRefreshToken() {
  return localStorage.getItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
}

/**
 * Verificar se está autenticado
 */
function isAuthenticated() {
  return !!getAccessToken();
}

/**
 * Verificar se token expirou
 */
function isTokenExpired() {
  const expiry = localStorage.getItem(API_CONFIG.STORAGE_KEYS.TOKEN_EXPIRY);
  if (!expiry) return true;
  return new Date().getTime() > parseInt(expiry);
}

/**
 * Garantir que tem um token válido (renovar se necessário)
 */
async function ensureValidToken() {
  if (isTokenExpired()) {
    try {
      await refreshToken();
    } catch (error) {
      clearAuthTokens();
      redirectToLogin();
      throw error;
    }
  }
}

/**
 * Limpar tokens (logout)
 */
function clearAuthTokens() {
  localStorage.removeItem(API_CONFIG.STORAGE_KEYS.ACCESS_TOKEN);
  localStorage.removeItem(API_CONFIG.STORAGE_KEYS.REFRESH_TOKEN);
  localStorage.removeItem(API_CONFIG.STORAGE_KEYS.TOKEN_EXPIRY);
  localStorage.removeItem(API_CONFIG.STORAGE_KEYS.CUSTOMER);
}

/**
 * Redirecionar para login se não autenticado
 */
function redirectToLogin() {
  if (!window.location.pathname.includes('/login')) {
    window.location.href = '/tela_login/login.html';
  }
}

/**
 * Verificar autenticação ao carregar página
 */
function checkAuthentication() {
  const publicPages = ['/tela_login/login.html', '/tela_inicial/index.html'];
  const currentPath = window.location.pathname;
  const isPublicPage = publicPages.some(page => currentPath.includes(page));

  if (!isPublicPage && !isAuthenticated()) {
    redirectToLogin();
  }
}

// ============================================
// CLIENTES / PERFIL
// ============================================

/**
 * Obter perfil do cliente
 */
async function getProfile() {
  return apiCall('/customer/profile');
}

/**
 * Atualizar perfil
 */
async function updateProfile(profileData) {
  return apiCall('/customer/profile', {
    method: 'PUT',
    body: profileData
  });
}

/**
 * Alterar senha
 */
async function changePassword(currentPassword, newPassword, confirmPassword) {
  return apiCall('/customer/change-password', {
    method: 'POST',
    body: { currentPassword, newPassword, confirmPassword }
  });
}

/**
 * Criar novo endereço
 */
async function createAddress(addressData) {
  return apiCall('/customer/addresses', {
    method: 'POST',
    body: addressData
  });
}

/**
 * Obter endereços
 */
async function getAddresses() {
  return apiCall('/customer/addresses');
}

/**
 * Deletar endereço
 */
async function deleteAddress(addressId) {
  return apiCall(`/customer/addresses/${addressId}`, { method: 'DELETE' });
}

// ============================================
// PRODUTOS
// ============================================

/**
 * Listar produtos com paginação
 */
async function getProducts(pageNumber = 1, pageSize = 20) {
  return apiCall(`/product?pageNumber=${pageNumber}&pageSize=${pageSize}`, { requireAuth: false });
}

/**
 * Obter produto por ID
 */
async function getProductById(productId) {
  return apiCall(`/product/${productId}`, { requireAuth: false });
}

/**
 * Obter produto por slug
 */
async function getProductBySlug(slug) {
  return apiCall(`/product/slug/${slug}`, { requireAuth: false });
}

/**
 * Listar produtos por categoria
 */
async function getProductsByCategory(categoryId, pageNumber = 1, pageSize = 20) {
  return apiCall(`/product/category/${categoryId}?pageNumber=${pageNumber}&pageSize=${pageSize}`, { requireAuth: false });
}

/**
 * Buscar produtos
 */
async function searchProducts(searchTerm, pageNumber = 1, pageSize = 20) {
  return apiCall(`/product/search/${searchTerm}?pageNumber=${pageNumber}&pageSize=${pageSize}`, { requireAuth: false });
}

// ============================================
// PEDIDOS
// ============================================

/**
 * Obter pedido por ID
 */
async function getOrder(orderId) {
  return apiCall(`/order/${orderId}`);
}

/**
 * Obter meus pedidos
 */
async function getMyOrders(pageNumber = 1, pageSize = 10) {
  return apiCall(`/order?pageNumber=${pageNumber}&pageSize=${pageSize}`);
}

/**
 * Criar novo pedido
 */
async function createOrder(orderData) {
  return apiCall('/order', {
    method: 'POST',
    body: orderData
  });
}

/**
 * Atualizar status do pedido
 */
async function updateOrderStatus(orderId, status) {
  return apiCall(`/order/${orderId}/status`, {
    method: 'PUT',
    body: { status }
  });
}

/**
 * Cancelar pedido
 */
async function cancelOrder(orderId) {
  return apiCall(`/order/${orderId}/cancel`, { method: 'POST' });
}

// ============================================
// MANUTENÇÃO
// ============================================

/**
 * Obter manutenção por ID
 */
async function getMaintenance(maintenanceId) {
  return apiCall(`/maintenance/${maintenanceId}`);
}

/**
 * Obter minhas manutenções
 */
async function getMyMaintenances() {
  return apiCall('/maintenance');
}

/**
 * Agendar manutenção
 */
async function scheduleMaintenance(maintenanceData) {
  return apiCall('/maintenance', {
    method: 'POST',
    body: maintenanceData
  });
}

/**
 * Concluir manutenção
 */
async function completeMaintenance(maintenanceId, notes = '') {
  return apiCall(`/maintenance/${maintenanceId}/complete`, {
    method: 'POST',
    body: { notes }
  });
}

// ============================================
// ORÇAMENTOS
// ============================================

/**
 * Obter orçamento por ID
 */
async function getBudget(budgetId) {
  return apiCall(`/budget/${budgetId}`);
}

/**
 * Obter meus orçamentos
 */
async function getMyBudgets() {
  return apiCall('/budget');
}

/**
 * Criar orçamento
 */
async function createBudget(budgetData) {
  return apiCall('/budget', {
    method: 'POST',
    body: budgetData
  });
}

/**
 * Aceitar orçamento
 */
async function acceptBudget(budgetId) {
  return apiCall(`/budget/${budgetId}/accept`, { method: 'POST' });
}

/**
 * Rejeitar orçamento
 */
async function rejectBudget(budgetId) {
  return apiCall(`/budget/${budgetId}/reject`, { method: 'POST' });
}

// ============================================
// UTILITÁRIOS
// ============================================

/**
 * Formatar moeda (BRL)
 */
function formatCurrency(value) {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
}

/**
 * Formatar data
 */
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('pt-BR');
}

/**
 * Exibir mensagem de erro
 */
function showError(message, duration = 5000) {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'api-error-message';
  errorDiv.textContent = message;
  errorDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #f44336;
    color: white;
    padding: 16px;
    border-radius: 4px;
    z-index: 10000;
    font-weight: 500;
  `;
  
  document.body.appendChild(errorDiv);
  
  setTimeout(() => {
    errorDiv.remove();
  }, duration);
}

/**
 * Exibir mensagem de sucesso
 */
function showSuccess(message, duration = 3000) {
  const successDiv = document.createElement('div');
  successDiv.className = 'api-success-message';
  successDiv.textContent = message;
  successDiv.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: #4caf50;
    color: white;
    padding: 16px;
    border-radius: 4px;
    z-index: 10000;
    font-weight: 500;
  `;
  
  document.body.appendChild(successDiv);
  
  setTimeout(() => {
    successDiv.remove();
  }, duration);
}

// Executar verificação de autenticação ao carregar página
document.addEventListener('DOMContentLoaded', checkAuthentication);

// Renovar token a cada 30 minutos
setInterval(() => {
  if (isAuthenticated() && isTokenExpired()) {
    refreshToken().catch(console.error);
  }
}, 30 * 60 * 1000);

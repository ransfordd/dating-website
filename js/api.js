// API Service Layer

const API = {
    // Get auth token from session
    getAuthToken: function() {
        const session = StateManager.session.get();
        return session ? session.token : null;
    },

    // Build full URL
    buildURL: function(endpoint, params = {}) {
        let url = API_CONFIG.BASE_URL + endpoint;
        // Replace URL parameters
        Object.keys(params).forEach(key => {
            url = url.replace(`:${key}`, params[key]);
        });
        return url;
    },

    // Make API request
    request: async function(endpoint, options = {}) {
        const {
            method = 'GET',
            body = null,
            params = {},
            headers = {},
            timeout = API_CONFIG.TIMEOUT
        } = options;

        const url = this.buildURL(endpoint, params);
        const token = this.getAuthToken();

        // Check if body is FormData
        const isFormData = body instanceof FormData;
        
        const config = {
            method,
            headers: {
                // Don't set Content-Type for FormData, let browser set it with boundary
                ...(isFormData ? {} : { 'Content-Type': 'application/json' }),
                ...(token && { 'Authorization': `Bearer ${token}` }),
                ...headers
            },
            ...(body && { body: isFormData ? body : JSON.stringify(body) })
        };

        try {
            const controller = new AbortController();
            const timeoutId = setTimeout(() => controller.abort(), timeout);

            const response = await fetch(url, {
                ...config,
                signal: controller.signal
            });

            clearTimeout(timeoutId);

            // Check if response is JSON
            let data;
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                data = await response.json();
            } else {
                const text = await response.text();
                console.error('Non-JSON response:', text);
                throw new Error(`Server returned non-JSON response: ${response.status}`);
            }

            if (!response.ok) {
                // Log the error response
                console.error('API Error Response:', {
                    status: response.status,
                    statusText: response.statusText,
                    data: data
                });
                throw new Error(data.message || `HTTP error! status: ${response.status}`);
            }

            return { success: true, data };
        } catch (error) {
            console.error('API Request Error:', {
                url: url,
                method: method,
                error: error.message,
                stack: error.stack
            });
            
            if (error.name === 'AbortError') {
                return { success: false, error: 'Request timeout' };
            }
            return { success: false, error: error.message };
        }
    },

    // Retry request
    requestWithRetry: async function(endpoint, options = {}, retries = API_CONFIG.RETRY_ATTEMPTS) {
        for (let i = 0; i < retries; i++) {
            const result = await this.request(endpoint, options);
            if (result.success) {
                return result;
            }
            if (i < retries - 1) {
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
            }
        }
        return { success: false, error: 'Request failed after retries' };
    },

    // Auth endpoints
    auth: {
        login: async function(email, password) {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.LOGIN, {
                method: 'POST',
                body: { email, password }
            });
        },
        signup: async function(userData) {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.SIGNUP, {
                method: 'POST',
                body: userData
            });
        },
        logout: async function() {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.LOGOUT, {
                method: 'POST'
            });
        },
        forgotPassword: async function(email) {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.FORGOT_PASSWORD, {
                method: 'POST',
                body: { email }
            });
        },
        resetPassword: async function(token, password) {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.RESET_PASSWORD, {
                method: 'POST',
                body: { token, password }
            });
        },
        verifyEmail: async function(token) {
            return await API.request(API_CONFIG.ENDPOINTS.AUTH.VERIFY_EMAIL, {
                method: 'POST',
                body: { token }
            });
        }
    },

    // Profile endpoints
    profile: {
        get: async function() {
            return await API.request(API_CONFIG.ENDPOINTS.PROFILE.GET);
        },
        update: async function(data) {
            return await API.request(API_CONFIG.ENDPOINTS.PROFILE.UPDATE, {
                method: 'PUT',
                body: data
            });
        },
        uploadPhoto: async function(file) {
            const formData = new FormData();
            formData.append('photo', file);
            return await API.request(API_CONFIG.ENDPOINTS.PROFILE.UPLOAD_PHOTO, {
                method: 'POST',
                body: formData,
                headers: {} // Let browser set Content-Type for FormData
            });
        },
        deletePhoto: async function(photoId) {
            // For DELETE with query params, append to URL
            const endpoint = API_CONFIG.ENDPOINTS.PROFILE.DELETE_PHOTO + '?id=' + photoId;
            return await API.request(endpoint, {
                method: 'DELETE'
            });
        }
    },

    // Matches endpoints
    matches: {
        list: async function(filters = {}) {
            const queryString = new URLSearchParams(filters).toString();
            const endpoint = API_CONFIG.ENDPOINTS.MATCHES.LIST + (queryString ? `?${queryString}` : '');
            return await API.request(endpoint);
        },
        like: async function(userId) {
            return await API.request(API_CONFIG.ENDPOINTS.MATCHES.LIKE, {
                method: 'POST',
                params: { id: userId }
            });
        },
        pass: async function(userId) {
            return await API.request(API_CONFIG.ENDPOINTS.MATCHES.PASS, {
                method: 'POST',
                params: { id: userId }
            });
        },
        superLike: async function(userId) {
            return await API.request(API_CONFIG.ENDPOINTS.MATCHES.SUPER_LIKE, {
                method: 'POST',
                params: { id: userId }
            });
        }
    },

    // Messages endpoints
    messages: {
        getConversations: async function() {
            return await API.request(API_CONFIG.ENDPOINTS.MESSAGES.CONVERSATIONS);
        },
        getMessages: async function(conversationId) {
            return await API.request(API_CONFIG.ENDPOINTS.MESSAGES.MESSAGES, {
                params: { conversationId }
            });
        },
        send: async function(conversationId, message, type = 'text') {
            return await API.request(API_CONFIG.ENDPOINTS.MESSAGES.SEND, {
                method: 'POST',
                body: { conversationId, message, type }
            });
        },
        markRead: async function(messageId) {
            return await API.request(API_CONFIG.ENDPOINTS.MESSAGES.MARK_READ, {
                method: 'PUT',
                params: { id: messageId }
            });
        },
        typing: async function(conversationId, isTyping) {
            return await API.request(API_CONFIG.ENDPOINTS.MESSAGES.TYPING, {
                method: 'POST',
                body: { conversationId, isTyping }
            });
        }
    },

    // Users endpoints
    users: {
        block: async function(userId) {
            return await API.request(API_CONFIG.ENDPOINTS.USERS.BLOCK, {
                method: 'POST',
                params: { id: userId }
            });
        },
        report: async function(userId, reason) {
            return await API.request(API_CONFIG.ENDPOINTS.USERS.REPORT, {
                method: 'POST',
                params: { id: userId },
                body: { reason }
            });
        },
        get: async function(userId) {
            return await API.request(API_CONFIG.ENDPOINTS.USERS.GET, {
                params: { id: userId }
            });
        }
    }
};


// State Management

const StateManager = {
    // Session Management
    session: {
        get: function() {
            const sessionData = localStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.USER_SESSION);
            if (!sessionData) return null;
            try {
                const session = JSON.parse(sessionData);
                // Check if session is expired
                if (session.expiresAt && new Date(session.expiresAt) < new Date()) {
                    this.clear();
                    return null;
                }
                return session;
            } catch (e) {
                return null;
            }
        },
        set: function(userData, expiresIn = APP_CONSTANTS.SESSION_TIMEOUT) {
            const session = {
                user: userData,
                createdAt: new Date().toISOString(),
                expiresAt: new Date(Date.now() + expiresIn).toISOString()
            };
            localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_SESSION, JSON.stringify(session));
        },
        clear: function() {
            localStorage.removeItem(APP_CONSTANTS.STORAGE_KEYS.USER_SESSION);
        },
        isAuthenticated: function() {
            return this.get() !== null;
        },
        getUser: function() {
            const session = this.get();
            return session ? session.user : null;
        }
    },

    // User Preferences
    preferences: {
        get: function() {
            const prefs = localStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.USER_PREFERENCES);
            return prefs ? JSON.parse(prefs) : {
                theme: 'light',
                notifications: true,
                emailNotifications: true,
                language: 'en'
            };
        },
        set: function(prefs) {
            const current = this.get();
            const updated = { ...current, ...prefs };
            localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.USER_PREFERENCES, JSON.stringify(updated));
        },
        getTheme: function() {
            return this.get().theme || 'light';
        },
        setTheme: function(theme) {
            this.set({ theme });
        }
    },

    // Filter Presets
    filterPresets: {
        get: function() {
            const presets = localStorage.getItem(APP_CONSTANTS.STORAGE_KEYS.FILTER_PRESETS);
            return presets ? JSON.parse(presets) : [];
        },
        save: function(name, filters) {
            const presets = this.get();
            presets.push({
                id: generateId(),
                name,
                filters,
                createdAt: new Date().toISOString()
            });
            localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.FILTER_PRESETS, JSON.stringify(presets));
        },
        delete: function(id) {
            const presets = this.get();
            const filtered = presets.filter(p => p.id !== id);
            localStorage.setItem(APP_CONSTANTS.STORAGE_KEYS.FILTER_PRESETS, JSON.stringify(filtered));
        },
        getById: function(id) {
            const presets = this.get();
            return presets.find(p => p.id === id);
        }
    },

    // Temporary state (cleared on page reload)
    temp: {
        _data: {},
        get: function(key) {
            return this._data[key];
        },
        set: function(key, value) {
            this._data[key] = value;
        },
        clear: function(key) {
            if (key) {
                delete this._data[key];
            } else {
                this._data = {};
            }
        }
    }
};


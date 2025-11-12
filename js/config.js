// API Configuration and Constants
const API_CONFIG = {
    BASE_URL: 'http://localhost/ocean-love/api', // Update this to match your local setup
    ENDPOINTS: {
        AUTH: {
            LOGIN: '/auth/login.php',
            SIGNUP: '/auth/signup.php',
            LOGOUT: '/auth/logout.php',
            REFRESH: '/auth/refresh',
            FORGOT_PASSWORD: '/auth/forgot-password.php',
            RESET_PASSWORD: '/auth/reset-password.php',
            VERIFY_EMAIL: '/auth/verify-email.php'
        },
        PROFILE: {
            GET: '/profile/get.php',
            UPDATE: '/profile/update.php',
            UPLOAD_PHOTO: '/profile/upload-photo.php',
            DELETE_PHOTO: '/profile/delete-photo.php',
            VERIFY: '/profile/verify'
        },
        MATCHES: {
            LIST: '/matches',
            LIKE: '/matches/:id/like',
            PASS: '/matches/:id/pass',
            SUPER_LIKE: '/matches/:id/super-like',
            GET: '/matches/:id'
        },
        MESSAGES: {
            CONVERSATIONS: '/messages/conversations',
            MESSAGES: '/messages/:conversationId',
            SEND: '/messages',
            MARK_READ: '/messages/:id/read',
            TYPING: '/messages/typing'
        },
        SEARCH: {
            BROWSE: '/search/browse',
            FILTERS: '/search/filters'
        },
        USERS: {
            BLOCK: '/users/:id/block',
            REPORT: '/users/:id/report',
            GET: '/users/:id'
        }
    },
    TIMEOUT: 30000, // 30 seconds
    RETRY_ATTEMPTS: 3
};

// Application Constants
const APP_CONSTANTS = {
    MIN_PASSWORD_LENGTH: 8,
    MAX_PHOTOS: 6,
    ITEMS_PER_PAGE: 20,
    DEBOUNCE_DELAY: 300,
    TOAST_DURATION: 3000,
    SESSION_TIMEOUT: 30 * 60 * 1000, // 30 minutes
    STORAGE_KEYS: {
        USER_SESSION: 'ocean_love_session',
        USER_PREFERENCES: 'ocean_love_preferences',
        FILTER_PRESETS: 'ocean_love_filter_presets',
        THEME: 'ocean_love_theme'
    }
};

// Filter Options
const FILTER_OPTIONS = {
    GENDER: ['male', 'female', 'other'],
    LOOKING_FOR: ['dating', 'relationship', 'friendship', 'casual', 'marriage'],
    EDUCATION: ['high-school', 'some-college', 'bachelors', 'masters', 'phd'],
    INTERESTS: ['Travel', 'Photography', 'Music', 'Sports', 'Fitness', 'Cooking', 'Art', 'Reading', 'Dancing', 'Gaming', 'Movies', 'Yoga'],
    SORT_OPTIONS: ['newest', 'closest', 'most_popular', 'recently_active', 'highest_match'],
    DISTANCE_OPTIONS: [5, 10, 25, 50, 100, 'unlimited']
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { API_CONFIG, APP_CONSTANTS, FILTER_OPTIONS };
}


// API Configuration for VerticalAccess Dashboard
// This file contains API endpoint configurations and request budget/quota settings

export const API_ENDPOINTS = {
    GPS: 'https://yxnqsooy4j.execute-api.us-east-2.amazonaws.com/prod/gps',
    VIDEOS: 'https://yxnqsooy4j.execute-api.us-east-2.amazonaws.com/prod/videos'
};

// Request budget and quota configuration
// These values can be synchronized with AWS API Gateway Usage Plans
export const REQUEST_BUDGET = {
    // Premium tier configuration
    premium: {
        // Requests per second limit
        rateLimit: 200,
        // Burst capacity (short-term spike handling)
        burstLimit: 500,
        // Monthly quota
        monthlyQuota: 2000000,
        // Daily quota
        dailyQuota: 70000,
        // Request timeout in milliseconds
        timeout: 30000
    },
    // Basic/Free tier configuration
    basic: {
        rateLimit: 50,
        burstLimit: 100,
        monthlyQuota: 100000,
        dailyQuota: 5000,
        timeout: 15000
    }
};

// Current tier setting - change this to switch between tiers
export const CURRENT_TIER = 'premium';

// Get current budget configuration
export const getCurrentBudget = () => {
    return REQUEST_BUDGET[CURRENT_TIER];
};

const apiConfig = {
    API_ENDPOINTS,
    REQUEST_BUDGET,
    CURRENT_TIER,
    getCurrentBudget
};

export default apiConfig;

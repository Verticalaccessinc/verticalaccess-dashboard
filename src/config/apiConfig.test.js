import { API_ENDPOINTS, REQUEST_BUDGET, CURRENT_TIER, getCurrentBudget } from './apiConfig';

describe('API Configuration', () => {
    test('API endpoints are defined correctly', () => {
        expect(API_ENDPOINTS.GPS).toBe('https://yxnqsooy4j.execute-api.us-east-2.amazonaws.com/prod/gps');
        expect(API_ENDPOINTS.VIDEOS).toBe('https://yxnqsooy4j.execute-api.us-east-2.amazonaws.com/prod/videos');
    });

    test('REQUEST_BUDGET has premium and basic tiers', () => {
        expect(REQUEST_BUDGET.premium).toBeDefined();
        expect(REQUEST_BUDGET.basic).toBeDefined();
    });

    test('Premium tier has increased budget limits', () => {
        const premium = REQUEST_BUDGET.premium;
        const basic = REQUEST_BUDGET.basic;

        // Premium tier should have higher limits than basic
        expect(premium.rateLimit).toBeGreaterThan(basic.rateLimit);
        expect(premium.burstLimit).toBeGreaterThan(basic.burstLimit);
        expect(premium.monthlyQuota).toBeGreaterThan(basic.monthlyQuota);
        expect(premium.dailyQuota).toBeGreaterThan(basic.dailyQuota);
    });

    test('Premium tier has correct values', () => {
        const premium = REQUEST_BUDGET.premium;
        
        expect(premium.rateLimit).toBe(200);
        expect(premium.burstLimit).toBe(500);
        expect(premium.monthlyQuota).toBe(2000000);
        expect(premium.dailyQuota).toBe(70000);
        expect(premium.timeout).toBe(30000);
    });

    test('Current tier is set to premium', () => {
        expect(CURRENT_TIER).toBe('premium');
    });

    test('getCurrentBudget returns premium tier settings', () => {
        const currentBudget = getCurrentBudget();
        expect(currentBudget).toEqual(REQUEST_BUDGET.premium);
    });
});

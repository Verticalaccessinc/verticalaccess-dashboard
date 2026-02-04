# API Configuration

This directory contains configuration files for the VerticalAccess Dashboard API integration.

## apiConfig.js

Defines API endpoints and request budget/quota settings for the dashboard.

### Configuration Structure

The configuration includes:

1. **API Endpoints**: Centralized API endpoint URLs
2. **Request Budget**: Tier-based request limits and quotas

### Tiers

#### Premium Tier (Current)
- **Rate Limit**: 200 requests/second
- **Burst Limit**: 500 requests (short-term spike capacity)
- **Monthly Quota**: 2,000,000 requests
- **Daily Quota**: 70,000 requests
- **Timeout**: 30 seconds

#### Basic/Free Tier
- **Rate Limit**: 50 requests/second
- **Burst Limit**: 100 requests
- **Monthly Quota**: 100,000 requests
- **Daily Quota**: 5,000 requests
- **Timeout**: 15 seconds

### Usage

```javascript
import { API_ENDPOINTS, getCurrentBudget } from './config/apiConfig';

// Use API endpoints
fetch(API_ENDPOINTS.GPS)
    .then(res => res.json())
    .then(data => console.log(data));

// Get current budget configuration
const budget = getCurrentBudget();
console.log(`Current monthly quota: ${budget.monthlyQuota}`);
```

### Changing Tiers

To switch between tiers, modify the `CURRENT_TIER` constant in `apiConfig.js`:

```javascript
export const CURRENT_TIER = 'premium';  // or 'basic'
```

### AWS API Gateway Integration

These budget settings can be synchronized with AWS API Gateway Usage Plans:
- Configure matching throttle limits in your AWS API Gateway stage settings
- Set up Usage Plans in API Gateway to enforce these quotas
- Use API Keys to track usage per client/tier

### Future Enhancements

Potential improvements:
- Add runtime usage tracking and warnings
- Integrate with CloudWatch metrics
- Display remaining quota in the UI
- Automatic tier detection based on API key

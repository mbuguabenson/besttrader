import { API_MODE, generateOAuthURL, getApiMode } from './config';

if (typeof TextEncoder === 'undefined') {
    global.TextEncoder = require('util').TextEncoder as typeof TextEncoder;
}

describe('API configuration', () => {
    beforeEach(() => {
        window.localStorage.clear();
    });

    it('defaults to the new API mode when no override is stored', () => {
        expect(API_MODE).toBe('new');
        expect(getApiMode()).toBe('new');
    });

    it('uses the configured Deriv client ID for the new OAuth flow', async () => {
        window.history.pushState({}, '', '/callback');

        const authUrl = await generateOAuthURL('new');

        expect(authUrl).toContain('client_id=33JMSV2koBYzontRhr3H9');
        expect(authUrl).toContain('redirect_uri=https%3A%2F%2Fbesttrader.vercel.app%2Fcallback');
    });
});

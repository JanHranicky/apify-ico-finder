import type { ApiCallOptions } from "./types.js";

/**
 * Makes an API call and returns the response
 * @param url - The URL to make the request to
 * @param options - Request options including method, headers, body, and timeout
 * @returns Promise with the API response
 */
async function apiCall<T = unknown>(url: string, options: ApiCallOptions = {}): Promise<T> {
    const {
        method = 'GET',
        headers = {},
        body,
        timeout = 10000
    } = options;

    try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), timeout);

        const requestOptions: RequestInit = {
            method,
            headers: {
                'Content-Type': 'application/json',
                ...headers
            },
            signal: controller.signal
        };

        if (body && method !== 'GET') {
            requestOptions.body = typeof body === 'string' ? body : JSON.stringify(body);
        }

        console.log(`calling url ${ url}`)
        const response = await fetch(url, requestOptions);
        clearTimeout(timeoutId);

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status} - ${response.statusText}`);
        }

        const contentType = response.headers.get('content-type');
        if (contentType && contentType.includes('application/json')) {
            return await response.json() as T;
        }
        return await response.text() as T;
    } catch (error) {
        if (error instanceof Error) {
            if (error.name === 'AbortError') {
                throw new Error(`Request timeout after ${timeout}ms`);
            }
            throw error;
        }
        throw new Error('An unknown error occurred during the API call');
    }
}

export { apiCall, type ApiCallOptions };
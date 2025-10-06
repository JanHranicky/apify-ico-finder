import type { ApiDefinition, EndPointArgument } from "./types.js"

export const ARES_API: ApiDefinition = {
    baseUrl: "https://ares.gov.cz/",
    endpoints: {
        SZR: (ico: EndPointArgument) => `/ekonomicke-subjekty-szr/${ico}`
    }
}

/**
 * Builds a complete API URL from an API definition and endpoint
 * @param api - The API definition containing baseUrl and endpoints
 * @param endpointKey - The key of the endpoint to use
 * @param args - Arguments to pass to the endpoint function (if it's a function)
 * @returns The complete URL
 */
export function buildApiUrl(
    api: ApiDefinition, 
    endpointKey: string, 
    ...args: EndPointArgument[]
): string {
    const endpoint = api.endpoints[endpointKey];

    if (typeof endpoint === 'function') {
        return api.baseUrl + endpoint(...args);
    }
    if (typeof endpoint === 'string') {
        return api.baseUrl + endpoint;
    }
    throw new Error(`Endpoint '${endpointKey}' not found in API definition`);
}

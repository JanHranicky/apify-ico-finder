export type ApiCallOptions = {
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    headers?: Record<string, string>;
    body?: unknown;
    timeout?: number;
}

export type ActorInput = {
    icoArr: string[];
}

export type EndPointArgument = string | number;

export type ApiDefinition = {
    baseUrl: string,
    endpoints: Record<string, string | ((...args: EndPointArgument[]) => string)>
}
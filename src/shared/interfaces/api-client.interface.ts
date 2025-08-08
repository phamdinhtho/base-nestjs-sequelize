export interface ApiClient {
    get<T = any>(params: { url: string; headers?: Record<string, string>; params?: Record<string, any> }): Promise<T>;
    post<T = any>(params: { url: string; data: any; headers?: Record<string, string> }): Promise<T>;
    put<T = any>(params: { url: string; data: any; headers?: Record<string, string> }): Promise<T>;
    delete<T = any>(params: { url: string; headers?: Record<string, string> }): Promise<T>;
}

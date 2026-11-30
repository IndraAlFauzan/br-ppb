export interface ApiResponse<T> {
  message: string;
  data: T;
  status: number;
}

export function createApiResponse<T>(
  message: string,
  data: T,
  status: number,
): ApiResponse<T> {
  return {
    message,
    data,
    status,
  };
}

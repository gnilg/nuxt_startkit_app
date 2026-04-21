// models/ResponseData.ts (votre classe actuelle)
class ResponseData<T = any> {
  statusCode: number; 
  success: boolean;
  data?: T;
  message: string;
  code: number | null;
  

  constructor(code: number | null, success: boolean, message: string, data: T | null, statusCode: number) {
    this.code = code;
    this.data = data ?? undefined;
    this.success = success;
    this.message = message;
    this.statusCode = statusCode;
  }

  static fromSuccessResponse<T>(json: any): ResponseData<T> {
    return new ResponseData<T>(json.code, true, json.message, json.data, 200);
  }

  static fromErrorResponse<T>(json: any, statusCode: number): ResponseData<T> {
    return new ResponseData<T>(json.code, false, json.message, json.data, statusCode);
  }

  static fromCustomSuccess<T>(message?: string, data?: T): ResponseData<T> {
    return new ResponseData<T>(0, true, message ?? 'Succès', data ?? null, 200);
  }

  static fromCustomError<T>(message: string, code?: number | null): ResponseData<T> {
    return new ResponseData<T>(code ?? 1, false, message, null, 500);
  }

  // Méthodes utilitaires (logique métier)
  isSuccess(): boolean {
    return this.success && this.statusCode >= 200 && this.statusCode < 300;
  }

  isError(): boolean {
    return !this.success;
  }

  getErrorMessage(): string {
    return this.isError() ? this.message : '';
  }
}

export default ResponseData;
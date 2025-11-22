export class BaseResponseDto<T = any> {
  success: boolean;
  message: string;
  data: T | null;
  error?: string;

  constructor(success: boolean, message: string, data: T | null = null, error?: string) {
    this.success = success;
    this.message = message;
    this.data = data;
    if (error) this.error = error;
  }
}

/**
 * @template [T=unknown]
 */
export class ApiResponse {
  /**
   * @param {string} message
   * @param {T} [data]
   * @param {boolean} [success=true]
   */
  constructor(message, data, success = true) {
    this.success = success;
    this.message = message;
    if (data !== undefined) {
      this.data = data;
    }
  }
}

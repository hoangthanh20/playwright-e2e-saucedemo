// Định nghĩa timeout chuẩn cho toàn project
export enum TIMEOUT {
  SHORT = 5_000,   // thao tác UI nhanh: visible/clickable
  MEDIUM = 15_000, // điều hướng/URL đổi, overlay biến mất
  LONG = 30_000    // API nặng/checkout/payment
}

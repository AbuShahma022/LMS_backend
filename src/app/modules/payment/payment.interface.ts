export interface TCreatePayment {
  userId: string
  courseId: string
  amount: number
  currency?: string
  provider: 'stripe' | 'sslcommerz' | 'razorpay'
}

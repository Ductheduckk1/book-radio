export class AuthRoutes {
  static auth = {
    sendOtp: '/api/v1/auth/send-otp',
    forgotPassword: '/auth/reset-password',
    resetPassword: '/auth/set-password',
    verifyOtp: '/api/v1/auth/verify-otp',
    me: '/api/v1/users/me',
    updateProfile: '/api/v1/users/me',
    refresh: '/auth/refresh-token',
    google: '/api/v1/auth/google',
  }
  // Dynamic routes using methods
}

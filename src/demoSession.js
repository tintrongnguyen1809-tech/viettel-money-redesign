// Demo only: no phone number, password, OTP or payment credentials are persisted.
const key = 'viettel-money-demo-signed-in'
const emailKey = 'viettel-money-demo-email'
export const demoPhoneNumber = '0901234567'
export function isDemoSignedIn() { return sessionStorage.getItem(key) === 'true' }
export function getDemoEmail() { return sessionStorage.getItem(emailKey) || '' }
export function saveDemoEmail(email) { sessionStorage.setItem(emailKey, email.trim()) }
export function signInDemo() { sessionStorage.setItem(key, 'true') }
export function signOutDemo() {
  sessionStorage.removeItem(key)
  sessionStorage.removeItem(emailKey)
  window.location.assign('/')
}

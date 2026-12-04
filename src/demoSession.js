// Demo only: no phone number, password, OTP or payment credentials are persisted.
const key = 'viettel-money-demo-signed-in'
export function isDemoSignedIn() { return sessionStorage.getItem(key) === 'true' }
export function signInDemo() { sessionStorage.setItem(key, 'true') }
export function signOutDemo() {
  sessionStorage.removeItem(key)
  window.location.assign('/')
}

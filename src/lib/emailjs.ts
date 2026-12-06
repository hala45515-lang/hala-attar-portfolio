// Contact form delivery via Web3Forms (public client-side access key, delivers to hala45515@gmail.com).
const ACCESS_KEY = '010816b8-b231-452f-a1e1-36f21df0c488'
const ENDPOINT = 'https://api.web3forms.com/submit'

export interface ContactPayload {
  name: string
  email: string
  message: string
}

export const isEmailJsConfigured = true

export async function sendContactEmail(payload: ContactPayload): Promise<void> {
  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: ACCESS_KEY,
      subject: `Portfolio message from ${payload.name}`,
      from_name: 'Portfolio contact form',
      name: payload.name,
      email: payload.email,
      message: payload.message,
    }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success !== true) throw new Error('Contact delivery failed')
}

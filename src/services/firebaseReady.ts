/**
 * Future-ready Firebase & Payment Gateway integration layer.
 * Swap these async adapters with Firebase Firestore / Cloud Functions
 * and Stripe / Razorpay checkout sessions without changing UI components.
 */

export interface BookingPayload {
  id: string
  serviceId: string
  serviceTitle: string
  price: string
  duration: string
  date: string
  time: string
  name: string
  email: string
  phone: string
  questions: string
  paymentStatus: 'pending_gateway' | 'paid' | 'pay_later'
  createdAt: string
}

export interface ContactPayload {
  name: string
  email: string
  subject: string
  message: string
  createdAt: string
}

export async function submitBookingRequest(
  payload: Omit<BookingPayload, 'id' | 'createdAt' | 'paymentStatus'>
): Promise<BookingPayload> {
  // Future Firebase Firestore hook:
  // await addDoc(collection(db, 'bookings'), { ... })
  await new Promise((resolve) => setTimeout(resolve, 450))

  const record: BookingPayload = {
    ...payload,
    id: `SHN-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    paymentStatus: 'pending_gateway',
    createdAt: new Date().toISOString(),
  }

  try {
    const existing = JSON.parse(localStorage.getItem('shahana_bookings') || '[]')
    localStorage.setItem('shahana_bookings', JSON.stringify([record, ...existing]))
  } catch {
    // Ignore storage quota errors in private browsing
  }

  return record
}

export async function submitContactInquiry(
  payload: Omit<ContactPayload, 'createdAt'>
): Promise<ContactPayload> {
  // Future Firebase Firestore hook:
  // await addDoc(collection(db, 'inquiries'), { ... })
  await new Promise((resolve) => setTimeout(resolve, 400))
  return {
    ...payload,
    createdAt: new Date().toISOString(),
  }
}

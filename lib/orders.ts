import type { Order } from '@/types'

const KEY = 'redline-orders'

function read(): Order[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? (JSON.parse(raw) as Order[]) : []
  } catch {
    return []
  }
}

function write(orders: Order[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(KEY, JSON.stringify(orders))
}

export function saveOrder(order: Order): void {
  const orders = read()
  orders.unshift(order)
  write(orders.slice(0, 50))
}

export function getOrderByNumber(orderNumber: string): Order | null {
  return read().find((o) => o.orderNumber === orderNumber) ?? null
}

export function getOrderByNumberAndEmail(orderNumber: string, email: string): Order | null {
  const n = orderNumber.trim().toUpperCase()
  const e = email.trim().toLowerCase()
  return read().find((o) => o.orderNumber.toUpperCase() === n && o.contact.email.toLowerCase() === e) ?? null
}

export function getAllOrders(): Order[] {
  return read()
}

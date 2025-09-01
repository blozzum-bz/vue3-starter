// ที่เดียวสำหรับ map ระหว่าง state แอป กับ VSF SDK เมื่อพร้อม
// ภายหลังค่อยแทน mock เหล่านี้ด้วย import จาก @vsf-enterprise/<adapter>
export type CartItem = { id: string; qty: number }
let cart: CartItem[] = []

export function addToCart(id: string, qty = 1) {
  const found = cart.find(i => i.id === id)
  if (found) found.qty += qty
  else cart.push({ id, qty })
  return cart
}

export function getCart() { return cart.slice() }
export function clearCart() { cart = [] }

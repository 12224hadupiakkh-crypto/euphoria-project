import { useSyncExternalStore } from "react";

const STORAGE_KEY = "euphoria-cart";
const listeners = new Set();

// Кошик зберігається в браузері, тому не зникає після оновлення сторінки.
function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

let items = load();

function update(next) {
  items = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // Якщо сховище недоступне, кошик працює лише до оновлення сторінки.
  }
  listeners.forEach((listener) => listener());
}

// Ключ товару складається з номера товару та розміру.
export const itemKey = (item) => `${item.id}-${item.size}`;

export function addToCart(product, size) {
 
const newItem = {
  id: product.id,
  variantId: product.variantId,
  name: product.name,
  img: product.img,
  price: Number(product.price),
  size,
  qty: 1,
};

  const exists = items.some((item) => itemKey(item) === itemKey(newItem));
  update(
    exists
      ? items.map((item) => (itemKey(item) === itemKey(newItem) ? { ...item, qty: item.qty + 1 } : item))
      : [...items, newItem]
  );
}

export function changeQty(key, delta) {
  update(items.map((item) => (itemKey(item) === key ? { ...item, qty: Math.max(1, item.qty + delta) } : item)));
}

// Ця функція видаляє товар і повертає його разом з місцем у списку для скасування.
export function removeFromCart(key) {
  const index = items.findIndex((item) => itemKey(item) === key);
  if (index === -1) return null;
  const removed = { item: items[index], index };
  update(items.filter((_, i) => i !== index));
  return removed;
}

export function restoreItem({ item, index }) {
  const next = [...items];
  next.splice(index, 0, item);
  update(next);
}

export function useCart() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => items
  );
  
}



export function clearCart() {
  update([]);
}

import { createContext, useCallback, useContext, useMemo, useState } from "react"

/**
 * Stato condiviso dello shell: carrello e ordini piazzati.
 *
 * Vive qui, nell'host, e viene passato ai microfrontend come props. I remote non
 * conoscono il contesto: restano montabili anche da soli.
 */
const StoreContext = createContext(null)

const todayISO = () => new Date().toISOString().slice(0, 10)

export const StoreProvider = ({ children }) => {
	const [cart, setCart] = useState([])
	const [placedOrders, setPlacedOrders] = useState([])

	const addToCart = useCallback((product, qty = 1) => {
		setCart((prev) => {
			const existing = prev.find((i) => i.id === product.id)
			if (existing) {
				return prev.map((i) => (i.id === product.id ? { ...i, qty: i.qty + qty } : i))
			}
			const { id, name, variant, price, emoji } = product
			return [...prev, { id, name, variant, price, emoji, qty }]
		})
	}, [])

	const setQty = useCallback((id, qty) => {
		setCart((prev) =>
			qty <= 0 ? prev.filter((i) => i.id !== id) : prev.map((i) => (i.id === id ? { ...i, qty } : i))
		)
	}, [])

	const clearCart = useCallback(() => setCart([]), [])

	// Riceve l'ordine dal remote "checkout" e lo normalizza nella forma che il
	// remote "orders" mostra in tabella.
	const placeOrder = useCallback((order) => {
		setPlacedOrders((prev) => [
			{
				id: order.id,
				customer: order.customer || "Cliente sandbox",
				channel: "Web",
				date: todayISO(),
				status: "paid",
				total: order.total,
				items: order.items,
			},
			...prev,
		])
		setCart([])
	}, [])

	const value = useMemo(() => {
		const count = cart.reduce((n, i) => n + i.qty, 0)
		const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0)
		return { cart, count, subtotal, placedOrders, addToCart, setQty, clearCart, placeOrder }
	}, [cart, placedOrders, addToCart, setQty, clearCart, placeOrder])

	return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export const useStore = () => {
	const ctx = useContext(StoreContext)
	if (!ctx) throw new Error("useStore va usato dentro <StoreProvider>")
	return ctx
}

export const eur = (n) =>
	new Intl.NumberFormat("it-IT", { style: "currency", currency: "EUR" }).format(n)

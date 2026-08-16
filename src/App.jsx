import { useEffect } from 'react'

import './App.css'
import { CheckoutPage } from './pages/CheckoutPage'
import { Home } from './pages/Home'
import { OrdersPage } from './pages/OrdersPage'
import { navigate, useRoute } from './router'
import { StoreProvider, useStore } from './store'

const SECTIONS = [
	{ id: 'home', label: 'Home', source: 'shell' },
	{ id: 'checkout', label: 'Checkout', source: 'federation' },
	{ id: 'orders', label: 'Ordini', source: 'federation' },
]

function App() {
	return (
		<StoreProvider>
			<Shell />
		</StoreProvider>
	)
}

const Shell = () => {
	const route = useRoute()
	const { count, placedOrders } = useStore()

	useEffect(() => {
		window.scrollTo({ top: 0 })
	}, [route])

	const badge = { home: null, checkout: count || null, orders: placedOrders.length || null }

	return (
		<div className="shell">
			<header className="shell__header">
				<button type="button" className="shell__brand" onClick={() => navigate('home')}>
					<span className="shell__mark">◈</span> Sandbox Store
				</button>

				<nav className="shell__nav">
					{SECTIONS.map((section) => (
						<button
							key={section.id}
							type="button"
							className={`shell__link ${route === section.id ? 'is-active' : ''}`}
							aria-current={route === section.id ? 'page' : undefined}
							onClick={() => navigate(section.id)}>
							{section.label}
							{badge[section.id] ? (
								<span className="shell__badge">{badge[section.id]}</span>
							) : null}
							{section.source === 'federation' && (
								<span className="shell__tag" title="Caricato via Module Federation">
									mfe
								</span>
							)}
						</button>
					))}
				</nav>
			</header>

			<main className="shell__main">
				{route === 'home' && <Home />}
				{route === 'checkout' && <CheckoutPage />}
				{route === 'orders' && <OrdersPage />}
			</main>

			<footer className="shell__footer">
				Host <code>shell</code> · remote <code>checkout</code> e <code>orders</code> risolti
				dall'orchestrator a runtime. Demo: nessun pagamento e nessun dato reale.
			</footer>
		</div>
	)
}

export default App

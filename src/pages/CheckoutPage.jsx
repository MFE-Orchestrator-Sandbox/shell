import { RemoteSection } from "../components/RemoteSection"
import { navigate } from "../router"
import { useStore } from "../store"

// Sezione servita dal microfrontend "checkout". Lo shell gli passa il carrello e
// riceve indietro l'ordine creato.
export const CheckoutPage = () => {
	const { cart, placeOrder } = useStore()

	if (cart.length === 0) {
		return (
			<div className="remote-state">
				<h2>Il carrello è vuoto</h2>
				<p className="muted">Aggiungi qualcosa dalla vetrina e torna qui.</p>
				<button type="button" className="btn btn--primary" onClick={() => navigate("home")}>
					Vai alla vetrina
				</button>
			</div>
		)
	}

	return (
		<RemoteSection name="checkout" load={() => import("checkout/Checkout")}>
			{(Checkout) => <Checkout items={cart} onOrderPlaced={placeOrder} />}
		</RemoteSection>
	)
}

export default CheckoutPage

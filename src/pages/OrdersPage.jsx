import { RemoteSection } from "../components/RemoteSection"
import { useStore } from "../store"

// Sezione servita dal microfrontend "orders". Gli ordini creati dal checkout
// finiscono in cima alla lista demo del remote.
export const OrdersPage = () => {
	const { placedOrders } = useStore()

	return (
		<RemoteSection name="orders" load={() => import("orders/Orders")}>
			{(Orders) => <Orders placedOrders={placedOrders} />}
		</RemoteSection>
	)
}

export default OrdersPage

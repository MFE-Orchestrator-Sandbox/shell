import { useMemo, useState } from "react"

import { CATEGORIES, PRODUCTS } from "../data/products"
import { navigate } from "../router"
import { eur, useStore } from "../store"

// La home è l'unica sezione servita dallo shell: vetrina e carrello.
// Checkout e ordini arrivano dai remote.
export const Home = () => {
	const { cart, count, subtotal, addToCart, setQty } = useStore()
	const [category, setCategory] = useState("Tutti")

	const products = useMemo(
		() => (category === "Tutti" ? PRODUCTS : PRODUCTS.filter((p) => p.category === category)),
		[category]
	)

	return (
		<div className="home">
			<section className="hero">
				<span className="hero__eyebrow">Sandbox Store</span>
				<h1 className="hero__title">Oggetti semplici, montati da tre app diverse.</h1>
				<p className="hero__text">
					La vetrina la serve lo shell. Il checkout e gli ordini sono microfrontend caricati a
					runtime via Module Federation, con la versione decisa dall'orchestrator.
				</p>
				<div className="hero__actions">
					<button
						type="button"
						className="btn btn--primary"
						onClick={() => navigate("checkout")}
						disabled={count === 0}>
						{count === 0 ? "Il carrello è vuoto" : `Vai al checkout · ${eur(subtotal)}`}
					</button>
					<button type="button" className="btn btn--ghost" onClick={() => navigate("orders")}>
						Guarda gli ordini
					</button>
				</div>
			</section>

			<div className="home__toolbar">
				{CATEGORIES.map((c) => (
					<button
						key={c}
						type="button"
						className={`chip ${category === c ? "chip--active" : ""}`}
						onClick={() => setCategory(c)}>
						{c}
					</button>
				))}
			</div>

			<div className="home__layout">
				<ul className="products">
					{products.map((product) => {
						const inCart = cart.find((i) => i.id === product.id)?.qty ?? 0
						return (
							<li key={product.id} className="product">
								<div className="product__thumb">{product.emoji}</div>
								<div className="product__body">
									<span className="product__category">{product.category}</span>
									<h3 className="product__name">{product.name}</h3>
									<p className="product__variant">{product.variant}</p>
									<p className="product__blurb">{product.blurb}</p>
								</div>
								<div className="product__footer">
									<span className="product__price">{eur(product.price)}</span>
									<button
										type="button"
										className="btn btn--primary btn--sm"
										onClick={() => addToCart(product)}>
										{inCart > 0 ? `Nel carrello · ${inCart}` : "Aggiungi"}
									</button>
								</div>
							</li>
						)
					})}
				</ul>

				<aside className="cart">
					<h2 className="cart__title">Carrello</h2>
					{cart.length === 0 ? (
						<p className="cart__empty">Non hai ancora aggiunto niente.</p>
					) : (
						<>
							<ul className="cart__items">
								{cart.map((item) => (
									<li key={item.id} className="cart__item">
										<span className="cart__thumb">{item.emoji}</span>
										<div className="cart__info">
											<strong>{item.name}</strong>
											<span className="muted">{item.variant}</span>
											<div className="stepper">
												<button
													type="button"
													onClick={() => setQty(item.id, item.qty - 1)}
													aria-label={`Riduci ${item.name}`}>
													−
												</button>
												<span>{item.qty}</span>
												<button
													type="button"
													onClick={() => setQty(item.id, item.qty + 1)}
													aria-label={`Aumenta ${item.name}`}>
													+
												</button>
											</div>
										</div>
										<span className="cart__price">{eur(item.price * item.qty)}</span>
									</li>
								))}
							</ul>
							<div className="cart__total">
								<span>Subtotale</span>
								<strong>{eur(subtotal)}</strong>
							</div>
							<button
								type="button"
								className="btn btn--primary btn--block"
								onClick={() => navigate("checkout")}>
								Procedi al checkout
							</button>
							<p className="cart__note">
								IVA e spedizione le calcola il microfrontend <code>checkout</code>.
							</p>
						</>
					)}
				</aside>
			</div>
		</div>
	)
}

export default Home

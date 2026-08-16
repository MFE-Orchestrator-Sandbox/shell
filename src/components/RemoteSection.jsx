import { Component, Suspense, lazy, useMemo, useRef, useState } from "react"

/**
 * Confine attorno a un microfrontend: uno Suspense per il caricamento e un error
 * boundary perché il fallimento di un remote (orchestrator irraggiungibile,
 * versione non pubblicata, rete) non deve portare giù tutto lo shell.
 *
 *   <RemoteSection name="orders" load={() => import("orders/Orders")}>
 *     {(Orders) => <Orders placedOrders={placedOrders} />}
 *   </RemoteSection>
 *
 * `children` è una funzione perché il componente lazy va ricreato a ogni
 * tentativo: React.lazy memoizza anche il fallimento, quindi un semplice reset
 * dell'error boundary non ritenterebbe l'import.
 */
export const RemoteSection = ({ name, load, children }) => {
	const [attempt, setAttempt] = useState(0)
	const loadRef = useRef(load)
	loadRef.current = load

	const Remote = useMemo(() => lazy(() => loadRef.current()), [attempt])

	return (
		<RemoteErrorBoundary key={attempt} name={name} onRetry={() => setAttempt((a) => a + 1)}>
			<Suspense fallback={<RemoteSkeleton name={name} />}>{children(Remote)}</Suspense>
		</RemoteErrorBoundary>
	)
}

const RemoteSkeleton = ({ name }) => (
	<div className="remote-state">
		<span className="remote-spinner" />
		<p>
			Carico il microfrontend <code>{name}</code>…
		</p>
	</div>
)

class RemoteErrorBoundary extends Component {
	state = { error: null }

	static getDerivedStateFromError(error) {
		return { error }
	}

	componentDidCatch(error) {
		console.error(`[shell] il remote "${this.props.name}" non si è caricato`, error)
	}

	render() {
		const { error } = this.state
		if (!error) return this.props.children

		return (
			<div className="remote-state remote-state--error">
				<h2>
					Microfrontend <code>{this.props.name}</code> non disponibile
				</h2>
				<p>
					Lo shell ha chiesto la URL all'orchestrator ma il remote non è stato caricato.
					Controlla che <code>VITE_MFE_BACKEND_URL</code> e <code>VITE_MFE_PROJECT_ID</code>{" "}
					siano valorizzati e che la versione di <code>{this.props.name}</code> sia pubblicata
					sull'ambiente corrente.
				</p>
				<pre className="remote-error-detail">{String(error?.message ?? error)}</pre>
				<button type="button" className="btn btn--primary" onClick={this.props.onRetry}>
					Riprova
				</button>
			</div>
		)
	}
}

export default RemoteSection

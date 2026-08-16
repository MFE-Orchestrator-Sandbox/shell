import { useEffect, useState } from "react"

// Router minimale su hash: niente dipendenze in più e nessun requisito lato
// server, così lo stesso build gira su nginx come su `vite preview`.
export const ROUTES = ["home", "checkout", "orders"]

const readRoute = () => {
	const raw = window.location.hash.replace(/^#\/?/, "").split(/[?#]/)[0]
	return ROUTES.includes(raw) ? raw : "home"
}

export const navigate = (route) => {
	window.location.hash = route === "home" ? "#/" : `#/${route}`
}

export const useRoute = () => {
	const [route, setRoute] = useState(readRoute)

	useEffect(() => {
		const onChange = () => setRoute(readRoute())
		window.addEventListener("hashchange", onChange)
		return () => window.removeEventListener("hashchange", onChange)
	}, [])

	return route
}

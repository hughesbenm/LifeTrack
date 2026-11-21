export const normalizeName = (s: string) =>
	s
		.normalize("NFD")
		.replace(/[\u0300-\u036f]/g, "") // strip accents
		.toLowerCase()
		.trim()
		.replace(/\s+/g, " ");
import { useEffect, useState } from 'react'

// Figma breakpoints: Mobile < 768, Tablet 768–1023, Desktop ≥ 1024
export const MOBILE_QUERY = '(max-width: 767px)'
export const COMPACT_QUERY = '(max-width: 1023px)'

export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const update = () => setMatches(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [query])
  return matches
}

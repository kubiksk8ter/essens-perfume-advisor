import { useEffect, useRef } from 'react'

// Moves focus to the element when a screen appears, so screen reader users hear the new content
export function useFocusOnMount<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    ref.current?.focus()
  }, [])

  return ref
}

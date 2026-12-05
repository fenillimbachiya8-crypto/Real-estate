import { useEffect, useState } from 'react'

function hasWebGL() {
  try {
    const c = document.createElement('canvas')
    return !!(window.WebGLRenderingContext && (c.getContext('webgl2') || c.getContext('webgl')))
  } catch { return false }
}

/** True only on larger, fine-pointer screens with WebGL and no reduced-motion preference. Everything else gets the image fallback. */
export default function useCan3D() {
  const [ok, setOk] = useState(false)
  useEffect(() => {
    const q = window.matchMedia('(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const update = () => setOk(q.matches && hasWebGL())
    update()
    q.addEventListener('change', update)
    return () => q.removeEventListener('change', update)
  }, [])
  return ok
}

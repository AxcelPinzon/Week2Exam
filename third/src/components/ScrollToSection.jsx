import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export default function ScrollToSection() {
  const location = useLocation()

  useEffect(() => {
    const sectionId =
      location.pathname === '/' ? 'home' : location.pathname.replace('/', '')

    const section = document.getElementById(sectionId)

    if (section) {
      section.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  return null
}

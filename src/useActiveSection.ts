import { useEffect, useState } from 'react'

export default function useActiveSection(sectionIds: string[]) {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? '')

  useEffect(() => {
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null)

    if (!sections.length) return

    const atualizarSecaoAtiva = (id: string) => setActiveSection(id)

    const chegouAoFimDaPagina = () =>
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2

    const observarRolagem = () => {
      const chegouAoFim = chegouAoFimDaPagina()

      if (chegouAoFim) atualizarSecaoAtiva(sectionIds[sectionIds.length - 1] ?? '')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (chegouAoFimDaPagina()) {
          atualizarSecaoAtiva(sectionIds[sectionIds.length - 1] ?? '')
          return
        }

        const secoesVisiveis = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)

        if (secoesVisiveis[0]) atualizarSecaoAtiva(secoesVisiveis[0].target.id)
      },
      { rootMargin: '-20% 0px -65% 0px', threshold: 0 },
    )

    sections.forEach((section) => observer.observe(section))
    window.addEventListener('scroll', observarRolagem, { passive: true })
    observarRolagem()

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', observarRolagem)
    }
  }, [sectionIds])

  return activeSection
}

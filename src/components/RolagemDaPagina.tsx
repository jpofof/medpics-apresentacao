import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Ao mudar de página: rola até a seção do endereço (#...) ou volta ao topo
function RolagemDaPagina() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const secao = hash === '' ? null : document.getElementById(hash.slice(1))
    if (secao) secao.scrollIntoView({ behavior: 'instant' })
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default RolagemDaPagina

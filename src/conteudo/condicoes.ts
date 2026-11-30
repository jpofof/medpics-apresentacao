import ansiedade from '../assets/pagina-inicial/ansiedade.svg'
import insonia from '../assets/pagina-inicial/insonia.svg'
import dorCronica from '../assets/pagina-inicial/dor-cronica.svg'
import fibromialgia from '../assets/pagina-inicial/fibromialgia.svg'
import tdah from '../assets/pagina-inicial/tdah.svg'
import autismo from '../assets/pagina-inicial/autismo.svg'
import depressao from '../assets/pagina-inicial/depressao.svg'
import enxaqueca from '../assets/pagina-inicial/enxaqueca.svg'

interface Condicao {
  nome: string
  icone: string
}

// Lista única de condições, usada na página inicial.
// Ordem: da mais para a menos frequente, segundo pesquisas.
export const condicoes: Condicao[] = [
  { nome: 'Dor Crônica', icone: dorCronica },
  { nome: 'Ansiedade e Estresse', icone: ansiedade },
  { nome: 'Insônia e Sono', icone: insonia },
  { nome: 'Depressão', icone: depressao },
  { nome: 'Enxaqueca', icone: enxaqueca },
  { nome: 'Fibromialgia', icone: fibromialgia },
  { nome: 'Autismo (TEA)', icone: autismo },
  { nome: 'TDAH e TOC', icone: tdah },
]

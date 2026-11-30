import CannabisMedicinal from '../componentes/CannabisMedicinal'
import ComeceHoje from '../componentes/ComeceHoje'
import ComoFunciona from '../componentes/ComoFunciona'
import Depoimentos from '../componentes/Depoimentos'
import Rodape from '../componentes/Rodape'
import Introducao from '../componentes/Introducao'
import MenuSuperior from '../componentes/MenuSuperior'
import ParaQuemE from '../componentes/ParaQuemE'
import Programa from '../componentes/Programa'

// Página inicial (institucional): barra do topo, as seções da clínica e o rodapé
function PaginaInicial() {
  return (
    <div className="flex min-h-screen flex-col">
      <MenuSuperior />
      <main className="flex flex-1 flex-col">
        <Introducao />
        <CannabisMedicinal />
        <ParaQuemE />
        <ComoFunciona />
        <Programa />
        <Depoimentos />
        <ComeceHoje />
      </main>
      <Rodape />
    </div>
  )
}

export default PaginaInicial

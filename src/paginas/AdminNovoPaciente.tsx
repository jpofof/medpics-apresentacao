import { useState } from 'react'
import Botao from '../componentes/Botao'
import BotaoLink from '../componentes/BotaoLink'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import Cartao from '../componentes/Cartao'
import FormularioNovoPaciente from '../componentes/FormularioNovoPaciente'
import Mensagem from '../componentes/Mensagem'
import PainelLayout from '../componentes/PainelLayout'

// Atalho do administrador para cadastrar um paciente (por telefone ou deixando pendente para o primeiro acesso).
// Depois de salvar mostra a mensagem de sucesso; "Cadastrar outro" volta ao formulário vazio.
function AdminNovoPaciente() {
  const [nomeCadastrado, setNomeCadastrado] = useState('')

  return (
    <PainelLayout>
      <CabecalhoPagina titulo="Novo paciente" subtitulo="A conta já fica ativa, sem aprovação" />

      <div className="max-w-3xl">
        <Cartao>
          {nomeCadastrado === '' ? (
            <FormularioNovoPaciente aoConcluir={(nome) => setNomeCadastrado(nome === '' ? 'Paciente' : nome)} />
          ) : (
            <div className="py-2">
              <div className="mb-5">
                <Mensagem>Cadastro efetuado com sucesso: {nomeCadastrado}.</Mensagem>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Botao aoClicar={() => setNomeCadastrado('')}>Cadastrar outro paciente</Botao>
                <BotaoLink para="/admin">Voltar à visão geral</BotaoLink>
              </div>
            </div>
          )}
        </Cartao>
      </div>
    </PainelLayout>
  )
}

export default AdminNovoPaciente

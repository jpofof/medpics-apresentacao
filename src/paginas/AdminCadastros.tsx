import { useState } from 'react'
import Botao from '../componentes/Botao'
import CabecalhoPagina from '../componentes/CabecalhoPagina'
import Cartao from '../componentes/Cartao'
import Confirmacao from '../componentes/Confirmacao'
import Mensagem from '../componentes/Mensagem'
import PainelLayout from '../componentes/PainelLayout'
import { aprovarCadastro, cadastrosPendentes, recusarCadastro } from '../dados/admin'
import { formatarData } from '../dados/datas'
import { buscarProfissional, buscarTerapeuta } from '../dados/usuarios'

interface Linha {
  rotulo: string
  valor: string
}

// Gerenciar cadastros (Quadro 6): lista de profissionais "Aguardando aprovação", com todos os dados, e Aprovar/Recusar
function AdminCadastros() {
  const [selecionadoId, setSelecionadoId] = useState(0)
  const [confirmandoRecusa, setConfirmandoRecusa] = useState(false)
  const [mensagem, setMensagem] = useState('')

  const pendentes = cadastrosPendentes()
  const selecionado = pendentes.find((u) => u.id === selecionadoId)

  // Monta as linhas de dados do cadastro selecionado
  const linhas: Linha[] = []
  if (selecionado) {
    const profissional = buscarProfissional(selecionado.id)
    const terapeuta = buscarTerapeuta(selecionado.id)
    linhas.push(
      { rotulo: 'Nome', valor: selecionado.nome },
      { rotulo: 'CPF', valor: selecionado.cpf },
      { rotulo: 'E-mail', valor: selecionado.email },
      { rotulo: 'Telefone', valor: selecionado.telefone },
      { rotulo: 'Data de nascimento', valor: formatarData(selecionado.nascimento) },
      { rotulo: 'Endereço', valor: selecionado.endereco },
    )
    if (profissional) {
      linhas.push(
        { rotulo: 'Cargo', valor: profissional.cargo },
        { rotulo: 'Registro profissional', valor: profissional.numeroRegistro },
        { rotulo: 'Especialidade', valor: profissional.especialidade },
        { rotulo: 'Duração da consulta', valor: profissional.duracaoConsulta + ' minutos' },
      )
    }
    if (terapeuta) {
      linhas.push(
        { rotulo: 'Conselho', valor: terapeuta.conselho },
        { rotulo: 'Graduação', valor: terapeuta.graduacao },
        { rotulo: 'Pós-graduação', valor: terapeuta.posGraduacao || 'Não informada' },
        { rotulo: 'Formações complementares', valor: terapeuta.formacoesComplementares || 'Não informadas' },
        { rotulo: 'Área de atuação', valor: terapeuta.areaAtuacao },
      )
    }
  }

  function aprovar() {
    if (!selecionado) return
    aprovarCadastro(selecionado.id)
    setMensagem('Cadastro aprovado com sucesso')
    setSelecionadoId(0)
  }

  function recusar() {
    if (!selecionado) return
    recusarCadastro(selecionado.id)
    setMensagem('Cadastro recusado')
    setSelecionadoId(0)
    setConfirmandoRecusa(false)
  }

  return (
    <PainelLayout>
      <CabecalhoPagina titulo="Cadastros pendentes" subtitulo="Médicos, dentistas e terapeutas aguardando aprovação" />

      {mensagem && <Mensagem>{mensagem}</Mensagem>}

      <div className="grid gap-6 lg:grid-cols-[1fr_2fr]">
        <Cartao titulo="Aguardando aprovação">
          {pendentes.length === 0 ? (
            <p className="rounded-xl bg-bege px-4 py-3 text-pequeno text-marrom">Nenhum cadastro aguardando aprovação.</p>
          ) : (
            <ul className="flex flex-col gap-2">
              {pendentes.map((usuario) => (
                <li key={usuario.id}>
                  <button
                    type="button"
                    aria-pressed={selecionadoId === usuario.id}
                    onClick={() => {
                      setSelecionadoId(usuario.id)
                      setConfirmandoRecusa(false)
                      setMensagem('')
                    }}
                    className={`min-h-12 w-full rounded-xl border px-4 py-3 text-left transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-verde-cta ${
                      selecionadoId === usuario.id ? 'border-verde-cta bg-verde-cta/10' : 'border-marrom-claro bg-fundo hover:border-verde-cta active:bg-bege'
                    }`}
                  >
                    <strong className="block break-words text-pequeno text-escuro">{usuario.nome}</strong>
                    <span className="text-pequeno text-marrom">{buscarProfissional(usuario.id)?.cargo}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Cartao>

        <Cartao titulo="Dados do cadastro">
          {!selecionado ? (
            <p className="rounded-xl bg-bege px-4 py-3 text-pequeno text-marrom">Selecione um cadastro da lista para ver os dados.</p>
          ) : (
            <div>
              <dl className="mb-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {linhas.map((linha) => (
                  <div key={linha.rotulo} className="min-w-0">
                    <dt className="text-pequeno font-semibold text-marrom">{linha.rotulo}</dt>
                    <dd className="break-words text-pequeno text-escuro">{linha.valor || '—'}</dd>
                  </div>
                ))}
              </dl>

              {confirmandoRecusa ? (
                <Confirmacao
                  mensagem={'Recusar o cadastro de ' + selecionado.nome + '? O e-mail e o CPF continuam ocupados.'}
                  perigo
                  textoConfirmar="Recusar cadastro"
                  aoConfirmar={recusar}
                  aoCancelar={() => setConfirmandoRecusa(false)}
                />
              ) : (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <Botao aoClicar={aprovar}>Aprovar</Botao>
                  <Botao variante="perigo" aoClicar={() => setConfirmandoRecusa(true)}>
                    Recusar
                  </Botao>
                </div>
              )}
            </div>
          )}
        </Cartao>
      </div>
    </PainelLayout>
  )
}

export default AdminCadastros

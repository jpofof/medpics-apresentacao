import { useEffect } from 'react'
import { Route, Routes } from 'react-router-dom'
import RolagemDaPagina from './componentes/RolagemDaPagina'
import RotaProtegida from './componentes/RotaProtegida'
import { voltarAtivasAposTermino } from './dados/agenda'
import AdminInicio from './paginas/AdminInicio'
import AdminAgendar from './paginas/AdminAgendar'
import AdminCadastros from './paginas/AdminCadastros'
import AdminCancelar from './paginas/AdminCancelar'
import AdminNovoPaciente from './paginas/AdminNovoPaciente'
import AdminPeriodos from './paginas/AdminPeriodos'
import AdminUsuarios from './paginas/AdminUsuarios'
import AgendarConsulta from './paginas/AgendarConsulta'
import CadastroPaciente from './paginas/CadastroPaciente'
import CadastroProfissional from './paginas/CadastroProfissional'
import PaginaInicial from './paginas/PaginaInicial'
import Login from './paginas/Login'
import NaoEncontrada from './paginas/NaoEncontrada'
import NovoCadastro from './paginas/NovoCadastro'
import PacienteConsultas from './paginas/PacienteConsultas'
import PacienteHistorico from './paginas/PacienteHistorico'
import PacienteInicio from './paginas/PacienteInicio'
import EsqueciSenha from './paginas/EsqueciSenha'
import MeuPerfil from './paginas/MeuPerfil'
import RedefinirSenha from './paginas/RedefinirSenha'
import PrimeiroAcesso from './paginas/PrimeiroAcesso'
import ProfissionalAgenda from './paginas/ProfissionalAgenda'
import ProfissionalDisponibilidade from './paginas/ProfissionalDisponibilidade'
import ProfissionalRelatorios from './paginas/ProfissionalRelatorios'
import ProfissionalHistorico from './paginas/ProfissionalHistorico'
import ProfissionalInicio from './paginas/ProfissionalInicio'

// Todas as rotas do site. Cada endereço abre uma página da pasta "pages".
// As telas de /paciente, /primeiro-acesso, /profissional e /admin ficam dentro de RotaProtegida.
function App() {
  // ÚNICO useEffect do sistema para as checagens automáticas: ao abrir o app, as disponibilidades em Férias ou
  // Licença cuja data de término já passou voltam a Ativa e os horários voltam a aparecer, sem ação manual.
  useEffect(() => {
    voltarAtivasAposTermino()
  }, [])

  return (
    <>
    <RolagemDaPagina />
      <Routes>
        <Route path="/" element={<PaginaInicial />} />
        <Route path="/login" element={<Login />} />
  
        <Route path="/esqueci-senha" element={<EsqueciSenha />} />
        <Route path="/redefinir-senha" element={<RedefinirSenha />} />
  
        <Route path="/cadastro" element={<NovoCadastro />} />
        <Route path="/cadastro/paciente" element={<CadastroPaciente />} />
        <Route path="/cadastro/medico" element={<CadastroProfissional perfil="Médico" />} />
        <Route path="/cadastro/dentista" element={<CadastroProfissional perfil="Dentista" />} />
        <Route path="/cadastro/terapeuta" element={<CadastroProfissional perfil="Terapeuta" />} />
  
        <Route path="/primeiro-acesso" element={<RotaProtegida area="primeiro-acesso"><PrimeiroAcesso /></RotaProtegida>} />
  
        <Route path="/perfil" element={<RotaProtegida area="logado"><MeuPerfil /></RotaProtegida>} />
  
        <Route path="/paciente" element={<RotaProtegida area="paciente"><PacienteInicio /></RotaProtegida>} />
        <Route path="/paciente/agendar" element={<RotaProtegida area="paciente"><AgendarConsulta /></RotaProtegida>} />
        <Route path="/paciente/consultas" element={<RotaProtegida area="paciente"><PacienteConsultas /></RotaProtegida>} />
  
        <Route path="/paciente/historico" element={<RotaProtegida area="paciente"><PacienteHistorico /></RotaProtegida>} />
  
        <Route path="/profissional" element={<RotaProtegida area="profissional"><ProfissionalInicio /></RotaProtegida>} />
  
        <Route path="/profissional/disponibilidade" element={<RotaProtegida area="profissional"><ProfissionalDisponibilidade /></RotaProtegida>} />
  
        <Route path="/profissional/agenda" element={<RotaProtegida area="profissional"><ProfissionalAgenda /></RotaProtegida>} />
        <Route path="/profissional/historico" element={<RotaProtegida area="profissional"><ProfissionalHistorico /></RotaProtegida>} />
  
        <Route path="/profissional/relatorios" element={<RotaProtegida area="profissional"><ProfissionalRelatorios /></RotaProtegida>} />
  
        <Route path="/admin" element={<RotaProtegida area="admin"><AdminInicio /></RotaProtegida>} />
        <Route path="/admin/cadastros" element={<RotaProtegida area="admin"><AdminCadastros /></RotaProtegida>} />
        <Route path="/admin/novo-paciente" element={<RotaProtegida area="admin"><AdminNovoPaciente /></RotaProtegida>} />
        <Route path="/admin/ferias" element={<RotaProtegida area="admin"><AdminPeriodos /></RotaProtegida>} />
        <Route path="/admin/agendar" element={<RotaProtegida area="admin"><AdminAgendar /></RotaProtegida>} />
        <Route path="/admin/cancelar" element={<RotaProtegida area="admin"><AdminCancelar /></RotaProtegida>} />
        <Route path="/admin/usuarios" element={<RotaProtegida area="admin"><AdminUsuarios /></RotaProtegida>} />
  
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </>
  )
}

export default App

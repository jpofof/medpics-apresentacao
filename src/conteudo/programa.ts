import integrativoSemanal from '../assets/landing/integrativo-semanal.webp'
import praticasIntegrativas from '../assets/landing/praticas-integrativas.webp'
import acompanhamentoSemana from '../assets/landing/acompanhamento-semana.webp'

interface ProgramaItem {
  imagem: string
  titulo: string
  descricao: string // frase curta (cartão da página inicial)
}

// Os 3 cartões do programa, usados na página inicial
export const programas: ProgramaItem[] = [
  {
    imagem: integrativoSemanal,
    titulo: 'Acompanhamento Integrativo Semanal',
    descricao: 'Sessões individuais de meditação, acupuntura e fitoterapia.',
  },
  {
    imagem: praticasIntegrativas,
    titulo: 'Práticas Integrativas Individuais',
    // TEXTO PROVISÓRIO: a clínica ainda vai confirmar
    descricao: 'Atendimento individual com terapeutas especializados em práticas integrativas.',
  },
  {
    imagem: acompanhamentoSemana,
    titulo: 'Acompanhamento Semanal Cannabis Medicinal',
    descricao: 'Acompanhamento semanal com ajuste de dosagem.',
  },
]

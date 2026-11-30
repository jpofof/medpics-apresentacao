import ListaDeCondicoes from './ListaDeCondicoes'

function CannabisMedicinal() {
  return (
    <section id="cannabis-medicinal" className="scroll-mt-20 bg-bege py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 lg:grid-cols-[5fr_6fr] lg:items-start lg:gap-20">
        <div>
          <p className="mb-4 text-pequeno font-bold uppercase tracking-[0.2em] text-verde-cta">Cannabis Medicinal</p>
          <h2 className="mb-7 text-titulo font-normal leading-[1.15] text-escuro md:text-titulo-grande">
            Uma nova
            <br />
            perspectiva para
            <br />
            <span className="italic text-verde-cta">sua saúde</span>
          </h2>
          <p className="mb-5 max-w-[60ch] text-corpo font-normal text-escuro">
            A cannabis medicinal é regulamentada pela ANVISA. Seus compostos atuam no sistema endocanabinoide, que ajuda a
            manter o equilíbrio do corpo.
          </p>
          <p className="mb-5 max-w-[60ch] text-corpo font-normal text-escuro">
            Na MedPics, o tratamento é individualizado, com médicos especializados em Canabinologia e acompanhamento seguro.
          </p>
          <blockquote className="mt-6 border-l-2 border-verde-medio pl-5">
            <p className="max-w-[60ch] text-corpo italic text-marrom">"O sistema canabinoide ajuda a regular sono, humor e dor."</p>
          </blockquote>
        </div>

        <div>
          <p className="mb-5 text-pequeno font-bold uppercase tracking-[0.2em] text-verde-cta">Condições acompanhadas</p>
          <ListaDeCondicoes />
        </div>
      </div>
    </section>
  )
}

export default CannabisMedicinal

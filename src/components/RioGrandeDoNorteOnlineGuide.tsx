import { RIO_GRANDE_DO_NORTE_ONLINE_MUNICIPALITIES } from '../data/rioGrandeDoNorteOnlineMunicipalities';

export function RioGrandeDoNorteOnlineGuide() {
  const regional = RIO_GRANDE_DO_NORTE_ONLINE_MUNICIPALITIES.filter(city => !city.route);
  const byLetter = [...regional].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR')).reduce<Record<string, typeof regional>>((groups, city) => {
    const initial = city.name.normalize('NFD').charAt(0).toUpperCase();
    (groups[initial] ??= []).push(city);
    return groups;
  }, {});
  return (
    <section id="consulta-online-no-rio-grande-do-norte" aria-labelledby="rio-grande-do-norte-online-title" className="scroll-mt-28 bg-slate-900 border border-slate-800 p-6 sm:p-8 rounded-3xl space-y-5">
      <p className="text-xs font-bold uppercase tracking-wider text-emerald-400">Guia regional · Rio Grande do Norte</p>
      <h2 id="rio-grande-do-norte-online-title" className="text-2xl sm:text-3xl font-black text-white">Consulta nutricional online para quem mora no Rio Grande do Norte</h2>
      <p className="text-sm sm:text-base text-slate-300 leading-relaxed">Se você mora no Rio Grande do Norte, pode conversar com Junior Coelho sobre a possibilidade de uma consulta por vídeo, sem viajar até Curitiba. A disponibilidade e a adequação da modalidade são confirmadas antes de agendar. A lista abaixo é uma referência geográfica, não uma lista de consultórios.</p>
      <ol className="grid gap-3 sm:grid-cols-3">
        <li className="rounded-xl border border-slate-800 bg-slate-950 p-4">
          <h3 className="font-bold text-white">1. Confirme o formato</h3>
          <p className="mt-2 text-sm text-slate-300">Informe sua cidade e pergunte o valor, a duração, a plataforma e se o acompanhamento está incluído na proposta.</p>
        </li>
        <li className="rounded-xl border border-slate-800 bg-slate-950 p-4">
          <h3 className="font-bold text-white">2. Prepare a videochamada</h3>
          <p className="mt-2 text-sm text-slate-300">Escolha um lugar reservado e teste o áudio e a conexão. Se a internet oscila onde você mora, combine antes o que fazer se a chamada cair.</p>
        </li>
        <li className="rounded-xl border border-slate-800 bg-slate-950 p-4">
          <h3 className="font-bold text-white">3. Combine o próximo passo</h3>
          <p className="mt-2 text-sm text-slate-300">Pergunte como funciona o retorno e qual é o canal reservado para enviar documentos, caso o profissional peça. Se preferir presencial, confirme o local em Curitiba antes de sair.</p>
        </li>
      </ol>
      <details className="rounded-xl border border-slate-800 p-4">
        <summary className="cursor-pointer font-bold text-emerald-400">Municípios do Rio Grande do Norte reunidos neste guia ({regional.length})</summary>
        <nav aria-label="Ir para a inicial do município" className="mt-4 flex flex-wrap gap-2">{Object.keys(byLetter).map(initial => <a key={initial} href={"#rio-grande-do-norte-inicial-" + initial} aria-label={"Municípios com a letra " + initial} className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-lg border border-slate-700 font-semibold text-emerald-400 hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400">{initial}</a>)}</nav>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Object.entries(byLetter).map(([initial, cities]) => (
            <section key={initial} id={"rio-grande-do-norte-inicial-" + initial} aria-label={`Municípios com a letra ${initial}`} className="scroll-mt-28 rounded-lg border border-slate-800 p-3">
              <h3 className="font-bold text-white">{initial}</h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">{cities.map(city => <li key={city.id} data-ibge={city.id}>{city.name}</li>)}</ul>
            </section>
          ))}
        </div>
      </details>
      <p className="text-sm text-slate-300"><a href="/acompanhamento-nutricional" className="font-semibold text-emerald-400 underline">Compare a consulta online e presencial</a> ou <a href="/contato" className="font-semibold text-emerald-400 underline">tire dúvidas com Junior antes de agendar</a>.</p>
      <p className="text-xs text-slate-400">Nomes e códigos municipais conferidos na <a className="underline" href="https://servicodados.ibge.gov.br/api/v1/localidades/municipios">API de Localidades do IBGE</a>. Os guias individuais de Natal, de Mossoró e de Parnamirim estão disponíveis na lista de cidades desta página.</p>
    </section>
  );
}

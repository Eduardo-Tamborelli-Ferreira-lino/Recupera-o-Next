

export default async function posicao() {

    return (
        <>
            
                    <div className="p-6">
                        <h2 className="text-xl font-bold">Bobinas de Fio de Cobre 1.5 mm</h2>
                        <p className="mt-2 text-sm leading-6 text-zinc-600">Esta página contém dados genéricos apenas para representar a estrutura visual esperada. Na aplicação em Next.js, o conteúdo deverá ser carregado dinamicamente conforme o identificador presente na rota.</p>
                        <dl className="mt-8 grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 sm:grid-cols-2">
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Corredor</dt><dd className="mt-2 font-semibold">Corredor A</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Prateleira</dt><dd className="mt-2 font-semibold">Nível 04</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Peso atual</dt><dd className="mono mt-2 text-xl font-bold">420 kg</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Capacidade máxima</dt><dd className="mono mt-2 text-xl font-bold">500 kg</dd></div>
                            <div className="bg-white p-5 sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Última movimentação</dt><dd className="mono mt-2 font-semibold">07/06/2026 às 14:22</dd></div>
                        </dl>
                    </div>
                </article>

                <aside className="space-y-6">
                    <section className="border border-zinc-200 bg-white p-6 shadow-sm">
                        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Ocupação</p>
                        <p className="mono mt-5 text-6xl font-semibold text-amber-500">84<span className="text-2xl text-zinc-500">%</span></p>
                        <div className="mt-5 h-3 bg-zinc-100"><div className="h-full w-[84%] bg-amber-400"></div></div>
                        <p className="mt-4 text-sm leading-6 text-zinc-600">A posição utiliza 420 kg de uma capacidade total de 500 kg.</p>
                    </section>
                </aside>
            </section>
        </>
    );
}
import Link from "next/link";

export default async function posicao({ params }) {

    const { id } = await params;

    const res = await fetch(`https://api-warehouse-k0ex.onrender.com/api/posicoes/${id}`,
        { cache: "no-store" }
    );

    const posicao = await res.json();

    const formatador = Intl.DateTimeFormat("pt-br", {
        dateStyle: "short",
        timeStyle: "medium"
    })

    const dataObject = new Date(posicao.ultima_movimentacao);

    let ocupacao = 'emerald-500'

    if (posicao.percentual_ocupacao > 20 && posicao.percentual_ocupacao <= 40) {
        ocupacao = 'green-500'
    }
    else if (posicao.percentual_ocupacao > 40 && posicao.percentual_ocupacao <= 55) {
        ocupacao = 'green-500'
    }
    else if (posicao.percentual_ocupacao > 55 && posicao.percentual_ocupacao <= 65) {
        ocupacao = 'amber-400'
    }
    else if (posicao.percentual_ocupacao > 65 && posicao.percentual_ocupacao <= 80) {
        ocupacao = 'orange-500'
    }
    else if (posicao.percentual_ocupacao > 80 && posicao.percentual_ocupacao <= 90) {
        ocupacao = 'rose-600'
    }
    else if (posicao.percentual_ocupacao > 90 && posicao.percentual_ocupacao <= 100) {
        ocupacao = 'rose-800'
    }

    let textoOcupacao = 'text-emerald-500'

    if (posicao.percentual_ocupacao > 20 && posicao.percentual_ocupacao <= 40) {
        textoOcupacao = 'text-green-500'
    }
    else if (posicao.percentual_ocupacao > 40 && posicao.percentual_ocupacao <= 55) {
        textoOcupacao = 'text-green-500'
    }
    else if (posicao.percentual_ocupacao > 55 && posicao.percentual_ocupacao <= 65) {
        textoOcupacao = 'text-amber-400'
    }
    else if (posicao.percentual_ocupacao > 65 && posicao.percentual_ocupacao <= 80) {
        textoOcupacao = 'text-orange-500'
    }
    else if (posicao.percentual_ocupacao > 80 && posicao.percentual_ocupacao <= 90) {
        textoOcupacao = 'text-rose-600'
    }
    else if (posicao.percentual_ocupacao > 90 && posicao.percentual_ocupacao <= 100) {
        textoOcupacao = 'text-rose-800'
    }
    
    return (
        <>
            <Link href="/" className="text-sm font-semibold text-blue-800 hover:underline"> ← Voltar ao painel</Link>
            <section className="mt-6 grid gap-6 lg:grid-cols-[1fr_360px]">
                <article className="border border-zinc-200 bg-white shadow-sm">
                    <header className="border-b border-zinc-200 p-6">
                        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Detalhes da posição</p>
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-4">
                            <div><h1 className="mono text-4xl font-bold text-blue-800">{posicao.posicao_codigo}</h1><p className="mt-2 text-sm text-zinc-500">{posicao.corredor} · {posicao.prateleira}</p></div>
                            <span className="rounded-full bg-amber-100 px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-amber-800">{posicao.status_seguranca}</span>
                        </div>
                    </header>
                    <div className="p-6">
                        <h2 className="text-xl font-bold">{posicao.material_armazenado}</h2>
                        <dl className="mt-8 grid gap-px overflow-hidden border border-zinc-200 bg-zinc-200 sm:grid-cols-2">
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Corredor</dt><dd className="mt-2 font-semibold">{posicao.corredor}</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Prateleira</dt><dd className="mt-2 font-semibold">{posicao.prateleira}</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Peso atual</dt><dd className="mono mt-2 text-xl font-bold">{posicao.peso_atual_kg} kg</dd></div>
                            <div className="bg-white p-5"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Capacidade máxima</dt><dd className="mono mt-2 text-xl font-bold">{posicao.capacidade_maxima_kg} kg</dd></div>
                            <div className="bg-white p-5 sm:col-span-2"><dt className="text-xs font-bold uppercase tracking-[0.18em] text-zinc-500">Última movimentação</dt><dd className="mono mt-2 font-semibold">{formatador.format(dataObject)}</dd></div>
                        </dl>
                    </div>
                </article>

                <aside className="space-y-6">
                    <section className="border border-zinc-200 bg-white p-6 shadow-sm">
                        <p className="text-[11px] font-bold uppercase tracking-[0.28em] text-zinc-600">Ocupação</p>
                        <p className={`mono mt-5 text-6xl font-semibold text-${ocupacao}`}>{posicao.percentual_ocupacao}<span className="text-2xl text-zinc-500">%</span></p>
                        <div className="mt-5 h-3 bg-zinc-100">
                            <div className={`h-full w-[84%] bg-${ocupacao}`}>
                            </div>
                        </div>
                        <p className="mt-4 text-sm leading-6 text-zinc-600">A posição utiliza {posicao.peso_atual_kg} kg de uma capacidade total de {posicao.capacidade_maxima_kg} kg.</p>
                    </section>
                </aside >
            </section >
        </>
    );
}
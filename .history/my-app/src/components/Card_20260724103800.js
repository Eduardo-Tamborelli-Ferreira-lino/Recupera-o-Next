import Link from "next/link";


export default function Card({ posicao }) {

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

    return (
        <>
            <div className="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">{posicao.prateleira}</div>
            <Link
                href={`/posicao/${posicao.id}`}
                className={`border-b border-r border-white bg-${ocupacao} p-5 text-center text-white`}>
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className={`border-b border-r border-white bg-${ocupacao} p-5 text-center text-white`}>
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className={`border-b border-r border-white bg-${ocupacao} p-5 text-center text-white`}>
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className={`border-b border-r border-white bg-${ocupacao} p-5 text-center text-white`}>
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
        </>
    );
}
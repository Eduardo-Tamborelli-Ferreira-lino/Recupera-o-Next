import Link from "next/link";


export default function Card({ posicao }) {

    return (
        <>
            <div className="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">{posicao.prateleira}</div>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-emerald-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-emerald-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
        </>
    );
}
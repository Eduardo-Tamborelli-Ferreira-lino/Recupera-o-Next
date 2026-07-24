import Link from "next/link";


export default function Card({ posicao }) {

    return (
        <>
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
        </>
    );
}
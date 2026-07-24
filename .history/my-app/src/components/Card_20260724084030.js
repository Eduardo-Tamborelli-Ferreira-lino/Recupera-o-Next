import Link from "next/link";


export default function Card({ posicao }) {

    return (
        <>
            {posicao.prateleira === "Nível 01" ? (
                
            )}
            <div className="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 01</div>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-emerald-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">{posicao.posicao_codigo}</span>
                <strong className="mono mt-1 block text-2xl">{posicao.percentual_ocupacao}%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-emerald-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">B2-01</span>
                <strong className="mono mt-1 block text-2xl">15%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">C3-01</span>
                <strong className="mono mt-1 block text-2xl">78%</strong>
            </Link>
            <Link
                href={`/posicao/${posicao.id}`}
                className="border-b border-r border-white bg-orange-500 p-5 text-center text-white">
                <span className="mono block text-xs font-bold">D4-01</span>
                <strong className="mono mt-1 block text-2xl">78%</strong>
            </Link>
        </>
    );
}
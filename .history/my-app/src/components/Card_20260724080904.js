import Link from "next/link";

Link

export default function Card({ posicao }) {

    return (
            <div class="flex items-center justify-center border-b border-r border-zinc-200 bg-zinc-50 text-xs font-bold">Nível 01</div>
            <a 
            href="posicao.html" 
            class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white">
                <span class="mono block text-xs font-bold">A1-01</span>
                <strong class="mono mt-1 block text-2xl">15%</strong>
            </a>
            <a href="posicao.html" class="border-b border-r border-white bg-emerald-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">B2-01</span><strong class="mono mt-1 block text-2xl">15%</strong></a>
            <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">C3-01</span><strong class="mono mt-1 block text-2xl">78%</strong></a>
            <a href="posicao.html" class="border-b border-r border-white bg-orange-500 p-5 text-center text-white"><span class="mono block text-xs font-bold">D4-01</span><strong class="mono mt-1 block text-2xl">78%</strong></a>
    );
}
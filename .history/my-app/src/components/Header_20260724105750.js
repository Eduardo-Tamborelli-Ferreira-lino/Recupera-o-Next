"use client"

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {

    const pathName = usePathname();

    return (
        <header className="border-b border-zinc-200 bg-white">
            <div className="mx-auto flex max-w-360 items-center justify-between px-6 py-4 lg:px-10">
                <Link href="/" className="flex items-center gap-4">
                    <Image 
                        src="/assets/logo-weg.png" 
                        alt="Logo WEG" 
                        width={51}
                        height={36}
                        priority
                    />
                        <span className="h-8 w-px bg-zinc-300"></span>
                        <span className="text-sm font-bold uppercase tracking-[0.22em] text-zinc-700">Warehouse</span>
                </Link>
                <nav className="flex items-center gap-7 text-sm font-semibold">
                    <Link href="/" className={pathName === '/' ? 'text-blue-800' : 'text-zinc-600 hover:text-blue-800'}>Painel</Link>
                    <Link href="/sobre" className={pathName === '/sobre' ? 'text-blue-800' : 'text-zinc-600 hover:text-blue-800'}>Sobre o sistema</Link>
                </nav>
            </div>
        </header>
    );
}
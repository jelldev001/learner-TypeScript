'use client' // This is a client component, it can use hooks and other client-side features
import Link from "next/link"
import { usePathname } from "next/navigation" // This hook allows us to get the current pathname, which we can use to highlight the active link in the navbar

type Props = {}
export default function Navbar({ }: Props) {
    const pathname = usePathname()
    return (
        <nav className="bg-black text-white flex justify-between p-4 items-center ">
            <h2 className="font-bold text-2xl">
                <Link href="/">Logo</Link>
            </h2>
            <ul className="flex gap-5 ">
                <li> <Link href="/" className={pathname === "/" ? "text-orange-400" : "text-white"} >Home</Link></li>
                <li> <Link href="/about" className={pathname === "/about" ? "text-orange-400" : "text-white"}>About</Link></li>
                <li> <Link href="/contact" className={pathname === "/contact" ? "text-orange-400" : "text-white"}>Contact</Link></li>
                <li> <Link href="/login" className={pathname === "/login" ? "text-orange-400" : "text-white"}>Login</Link></li>
                <li> <Link href="/register" className={pathname === "/register" ? "text-orange-400" : "text-white"}>Register</Link></li>
                <li> <Link href="/user" className={pathname === "/user" ? "text-orange-400" : "text-white"}>Users</Link></li>

            </ul>
        </nav>
    )
}
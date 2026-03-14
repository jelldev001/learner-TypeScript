import Link from "next/link"

type Props = {}
export default function Navbar({ }: Props) {
    return (
        <nav className="bg-black text-white flex justify-between p-4 items-center ">
            <h2>
                <Link href="/">Home</Link>
            </h2>
            <ul className="flex gap-5 ">
                <li> <Link href="/">Home</Link></li>
                <li> <Link href="/about">About</Link></li>
                <li> <Link href="/contact">Contact</Link></li>
                <li> <Link href="/login">Login</Link></li>
                <li> <Link href="/register">Register</Link></li>
            </ul>
        </nav>
    )
}
'use client';

import { authClient } from '@/lib/auth-client';
import { Avatar, Button } from '@heroui/react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { HiOutlineBookOpen, HiMenuAlt3, HiX } from 'react-icons/hi';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Courses', href: '/courses' },
    { label: 'Add Course', href: '/add-course' },
    { label: 'Dashboard', href: '/dashboard' },
];

const isActive = (pathname, href) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

const NavLink = ({ href, label, pathname, onClick }) => {
    const active = isActive(pathname, href);

    return (
        <Link
            href={href}
            onClick={onClick}
            aria-current={active ? 'page' : undefined}
            className={`group relative py-2 font-semibold transition ${active ? 'text-blue-600' : 'text-slate-600 hover:text-blue-600'
                }`}
        >
            {label}
            <span
                className={`absolute -bottom-0.5 left-0 h-0.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
            />
        </Link>
    );
};

const Navbar = () => {
    const {
        data: session,
    } = authClient.useSession()

    const user = session?.user;
    // console.log(user);

    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const handleSignOut = async () => {
        await authClient.signOut();
    }


    return (
        <header className="sticky top-0 z-50 px-4 pt-4">
            <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-2xl border border-white/70 bg-white/75 px-5 py-3 shadow-[0_20px_50px_-20px_rgba(37,99,235,0.1)] backdrop-blur-xl">
                {/* Logo */}
                <Link href="/" className="group flex items-center gap-2">
                    <Image src={'/assets/logo.png'} width={50} height={50} alt='logo' />
                    <span className="text-xl font-black tracking-tight text-slate-900">
                        learn<span className="text-blue-600">nest</span>
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            <NavLink {...link} pathname={pathname} />
                        </li>
                    ))}
                </ul>

                {/* Desktop actions */}
                <div className="hidden items-center gap-4 md:flex">
                    {
                        user ?
                            <>
                                <div className='flex items-center gap-2'>
                                    <Avatar>
                                        <Avatar.Image alt="John Doe" src={user?.image} />
                                        <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
                                    </Avatar>
                                    <Button variant='danger' onClick={handleSignOut}>
                                        Signout
                                    </Button>
                                </div>
                            </> :
                            <>
                                <Link href="/login" className="font-semibold text-slate-600 transition hover:text-blue-600">
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
                                >
                                    Join Free
                                </Link>
                            </>
                    }
                </div>

                {/* Mobile toggle */}
                <button
                    type="button"
                    onClick={() => setOpen((v) => !v)}
                    aria-label="Toggle menu"
                    className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-blue-50 md:hidden"
                >
                    {open ? <HiX className="text-xl" /> : <HiMenuAlt3 className="text-xl" />}
                </button>
            </nav>

            {/* Mobile menu */}
            {open && (
                <div className="mx-auto mt-2 max-w-7xl rounded-2xl border border-white/70 bg-white/95 p-5 shadow-xl backdrop-blur-xl md:hidden">
                    <ul className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <li key={link.href}>
                                <NavLink {...link} pathname={pathname} onClick={() => setOpen(false)} />
                            </li>
                        ))}
                    </ul>
                    {
                        user ?
                            <>
                                <div className='flex items-center gap-2'>
                                    <Avatar>
                                        <Avatar.Image alt="John Doe" src={user?.image} />
                                        <Avatar.Fallback>{user?.name.charAt(0)}</Avatar.Fallback>
                                    </Avatar>
                                    <Button variant='danger' onClick={handleSignOut}>
                                        Signout
                                    </Button>
                                </div>
                            </> :
                            <>
                                <Link href="/login" className="font-semibold text-slate-600 transition hover:text-blue-600">
                                    Login
                                </Link>
                                <Link
                                    href="/signup"
                                    className="rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 px-5 py-2.5 font-bold text-white shadow-lg shadow-blue-300/50 transition hover:-translate-y-0.5 hover:shadow-blue-400/70"
                                >
                                    Join Free
                                </Link>
                            </>
                    }
                </div>
            )}
        </header>
    );
};

export default Navbar;
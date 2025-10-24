import '@/styles/globals.css'
import { AnimatePresence } from 'framer-motion'
import Link from 'next/link';
import { useRouter } from 'next/router';
import '@/styles/styles.scss';
import { Josefin_Sans, Zen_Kaku_Gothic_New } from 'next/font/google'

const josefin = Josefin_Sans({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
})

const zenKaku = Zen_Kaku_Gothic_New({
  weight: ['400', '700'],
  subsets: ['latin'],
  display: 'swap',
})

export default function App({ Component, pageProps, router }) {
  const nextRouter = useRouter();

  const navLinks = [
    { href: "/", label: "Rufus design" },
    { href: "/overview", label: "Overview" },
    { href: "/about", label: "About" },
    { href: "/selected", label: "Selected" },
  ];

  return (
    <div className={`${josefin.className} ${zenKaku.className} main`}>
      <AnimatePresence mode='wait'>
        <Component key={router.route} {...pageProps} />
      </AnimatePresence>

      <div className='header flex gap-4'>
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={nextRouter.pathname === link.href ? "active" : ""}
          >
            {link.label}
          </Link>
        ))}
      </div>

      <style jsx>{`
        .header a {
          text-decoration: none;
          color: black;
          padding: 6px 12px;
          border-radius: 6px;
          transition: background 0.3s;
        }

        .header a:hover {
          background: #f0f0f0;
        }

        .header a.active {
          background: #0070f3;
          color: white;
          font-weight: bold;
        }
      `}</style>
    </div>
  )
}

import Link from "next/link";
import { Pizza } from "lucide-react";
import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const supportEmail = "pizzahub@gmail.com";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#2d241f] text-[#fff8f0]">
      <div aria-hidden="true" className="h-1.5 bg-gradient-to-r from-[#b83227] via-[#e9a23b] to-[#b83227]" />
      <Pizza aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-20 size-80 animate-spin-slow text-[#fff8f0]/5" />
      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div className="space-y-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-bold tracking-tight"
            aria-label="PizzaHub home"
          >
            <Pizza className="size-7 text-red-300" aria-hidden="true" />
            <span>
              Pizza<span className="text-red-300">Hub</span>
            </span>
          </Link>
          <p className="max-w-xs text-sm leading-6 text-[#fff8f0]/75">
            Find neighborhood pizza spots, explore their menus, and enjoy
            something delicious.
          </p>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
            Explore
          </h2>
          <ul className="space-y-3 text-sm text-[#fff8f0]/75">
            <li>
              <Link className="inline-block transition-all hover:translate-x-1 hover:text-red-300" href="/">
                Home
              </Link>
            </li>
            <li>
              <Link
                className="inline-block transition-all hover:translate-x-1 hover:text-red-300"
                href="/browse-menu"
              >
                Browse Menu
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
            Your Account
          </h2>
          <ul className="space-y-3 text-sm text-[#fff8f0]/75">
            <li>
              <Link
                className="inline-block transition-all hover:translate-x-1 hover:text-red-300"
                href="/sign-in"
              >
                Sign In
              </Link>
            </li>
            <li>
              <Link
                className="inline-block transition-all hover:translate-x-1 hover:text-red-300"
                href="/sign-up"
              >
                Create an Account
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide">
            Contact &amp; Social
          </h2>
          <a
            href={`mailto:${supportEmail}`}
            className="text-sm text-[#fff8f0]/75 transition-colors hover:text-red-300"
          >
            {supportEmail}
          </a>

          <div className="mt-4 flex items-center gap-3">
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PizzaHub on Instagram"
              className="flex size-9 items-center justify-center rounded-full bg-[#fff8f0]/10 text-[#fff8f0]/75 transition-all hover:-translate-y-1 hover:bg-[#b83227] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              <FaInstagram className="size-5" aria-hidden="true" />
            </a>
            <a
              href="https://www.facebook.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PizzaHub on Facebook"
              className="flex size-9 items-center justify-center rounded-full bg-[#fff8f0]/10 text-[#fff8f0]/75 transition-all hover:-translate-y-1 hover:bg-[#b83227] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              <FaFacebookF className="size-4" aria-hidden="true" />
            </a>
            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="PizzaHub on X"
              className="flex size-9 items-center justify-center rounded-full bg-[#fff8f0]/10 text-[#fff8f0]/75 transition-all hover:-translate-y-1 hover:bg-[#b83227] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-300"
            >
              <FaXTwitter className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-[#fff8f0]/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-[#fff8f0]/60 sm:px-6 lg:px-8">
          &copy; {new Date().getFullYear()} PizzaHub. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

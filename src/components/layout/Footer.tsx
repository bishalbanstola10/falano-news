import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="mx-auto max-w-6xl px-4 py-6 text-lg text-gray-600">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="flex-1">© {new Date().getFullYear()} फलानो न्युज</p>

          <nav>
            <ul className="flex space-x-6">
              <li>
                <Link href="/about" className="hover:underline">
                  यस संस्थाको बारेमा
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:underline">
                  सम्पर्क
                </Link>
              </li>
              <li>
                <a
                  href="https://www.youtube.com/@falanonews8135"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:underline"
                >
                  युट्युब
                </a>
              </li>
            </ul>
          </nav>
        </div>
        <p className="flex-1 mt-5 text-center lg:text-left">
          फलानो न्युज प्रा. लि., पोखरा–९, नेपाल
        </p>
        <p className="flex-1 text-center lg:text-left">
          दर्ता नं.: १०४९/०७५–७६
          <br />
          सूचना तथा प्रसारण विभाग
        </p>
      </div>
    </footer>
  );
}

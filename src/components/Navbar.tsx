import logo from "../../public/images/logo.png";
import cn from "classnames";
import Image from "next/image";
import Link from "next/link";

const navigation = [
  { name: "Editor", href: "/editor" },
  { name: "Sobre", href: "/sobre" },
  { name: "Colabore", href: "/colabore" },
  { name: "Novidades", href: "/novidades" },
];

export const Navbar = (props: { path: string }) => (
  <nav className="bg-gray-800">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="relative flex h-16 items-center justify-start gap-x-3 sm:gap-x-6">
        <Link href="/" className="shrink-0">
          <Image
            className="h-8 w-auto"
            src={logo}
            alt='Emoji "Rolo de Filmes"'
          />
        </Link>
        {/* Em telas muito estreitas os links rolam na horizontal em vez de
            empurrar a logo para fora */}
        <div className="-m-1 flex min-w-0 gap-x-1 overflow-x-auto p-1 sm:gap-x-4">
          {navigation.map((item) => {
            const current = props.path === item.href.substring(1);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  current
                    ? "bg-gray-900 text-white"
                    : "text-gray-300 hover:bg-gray-700 hover:text-white",
                  "shrink-0 whitespace-nowrap rounded-md px-2 py-2 text-sm font-medium sm:px-3",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
                )}
                aria-current={current ? "page" : undefined}
              >
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  </nav>
);

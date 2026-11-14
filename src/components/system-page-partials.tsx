import { Link } from "react-router";

import { LoaderIcon } from "lucide-react";

import { tableBackground } from "@/shared/utils";

type TSystemPageProps =
  | {
      type: "error" | "not_found";
      text: string;
      subtext: string;
    }
  | {
      type: "loading";
    };

export function SystemPage(props: TSystemPageProps) {
  const wrapperClassNames: string = "text-ivory flex min-h-screen items-center justify-center px-4 py-10";

  if (props.type === "loading") {
    return (
      <main className={wrapperClassNames} style={{ background: tableBackground }}>
        <LoaderIcon className="animate-spin" />
      </main>
    );
  }

  const { text, subtext } = props;
  return (
    <main className={wrapperClassNames} style={{ background: tableBackground }}>
      <div className="border-shoe-track bg-header/90 w-full max-w-md overflow-hidden rounded-2xl border shadow-2xl shadow-black/20 backdrop-blur-sm">
        <header className="flex flex-col items-center justify-center gap-3 px-6 pt-8 pb-6 text-center">
          <h1 className="text-3xl font-bold tracking-wider uppercase">{text}</h1>
          <section className="space-y-3">{subtext}</section>
        </header>

        <footer className="border-shoe-track border-t px-6 py-4 text-center">
          <Link to="/" className="text-muted focus-visible:outline-focus hover:text-ivory text-sm transition-colors">
            Back to homepage
          </Link>
        </footer>
      </div>
    </main>
  );
}

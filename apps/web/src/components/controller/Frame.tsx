import type { ReactNode } from "react";
import "./controller.css";

function Logo() {
  return (
    <strong className="flex items-center gap-2">
      <span
        aria-hidden
        className="grid size-5 place-items-center rounded-full bg-indigo-500 text-xs text-bg"
      >
        ◒
      </span>
      wiiwooh
    </strong>
  );
}

export function RotatePhone() {
  return (
    <div className="controller rotate-screen">
      <Logo />
      <section className="deck flex flex-col items-center gap-6 px-6 py-10 text-center">
        <svg aria-hidden width="220" height="164" viewBox="0 0 220 164" fill="none" strokeWidth="5">
          <rect
            x="6"
            y="6"
            width="60"
            height="110"
            rx="12"
            stroke="var(--color-muted)"
            opacity=".35"
          />
          <path d="M78 22 Q130 12 158 58 l-24 -6 M158 58l6 -24" stroke="#20d5bc" />
          <rect x="80" y="80" width="130" height="72" rx="16" stroke="currentColor" />
          <circle cx="184" cy="116" r="12" fill="#20d5bc" />
          <path d="M96 116h24" stroke="currentColor" />
        </svg>
        <h1 className="text-3xl font-bold">ROTATE YOUR PHONE</h1>
        <p className="text-muted">Hold sideways like a controller.</p>
      </section>
    </div>
  );
}

export function Frame({
  title,
  step,
  children,
}: {
  title: string;
  step: string;
  children: ReactNode;
}) {
  return (
    <>
      <main className="controller landscape-screen">
        <header className="flex items-center gap-[5vw] px-2">
          <Logo />
          <h1 className="text-xl font-bold">{title}</h1>
          <span className="ml-auto font-mono text-xs text-muted">PLAYER LINK / {step}</span>
        </header>
        {children}
      </main>
      <div className="landscape:hidden">
        <RotatePhone />
      </div>
    </>
  );
}

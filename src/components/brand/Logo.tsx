import logo from "@/assets/logo-imob365.svg";

export function Logo({ className = "h-10 w-auto" }: { className?: string }) {
  return <img src={logo} alt="imob365" className={className} loading="lazy" />;
}

export function LogoMark({ className = "h-7 w-auto font-display font-extrabold tracking-tight text-foreground" }: { className?: string }) {
  return (
    <span className={className}>
      imob<span className="text-primary">●</span>b365
    </span>
  );
}
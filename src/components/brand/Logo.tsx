import logoDark from "@/assets/logo-imob365.png";
import logoWhite from "@/assets/logo-imob365-white.png";

export function Logo({
  className = "h-9 w-auto",
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "white";
}) {
  return (
    <img
      src={variant === "white" ? logoWhite : logoDark}
      alt="imoB365"
      className={className}
      loading="lazy"
    />
  );
}

export function LogoMark({ className = "h-7 w-auto font-display font-extrabold tracking-tight text-foreground" }: { className?: string }) {
  return (
    <span className={className}>
      imob<span className="text-primary">●</span>b365
    </span>
  );
}
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import logo from "@/assets/aeroflow-logo.svg";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-header text-header-foreground shadow-lg">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-3 hover:opacity-90 transition-opacity">
          <img src={logo} alt="Aeroflow" width={40} height={40} className="rounded-md" />
          <div className="flex flex-col">
            <span className="text-lg font-bold leading-tight tracking-tight">Aeroflow</span>
            <span className="text-xs text-footer-foreground leading-tight">Tu flujo de compras</span>
          </div>
        </Link>

        <div className="flex items-center gap-2">
          <Button variant="ghost" className="text-header-foreground hover:bg-primary/20">
            Iniciar sesión
          </Button>
          <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
            Crear cuenta
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;

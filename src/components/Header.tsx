import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";
import logo from "@/assets/aeroflow-logo.svg";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { supabase } from "@/integrations/supabase/client";
import { useNavigate } from "react-router-dom";

const Header = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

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

        {!loading && user ? (
          <div className="flex items-center gap-3">
            <Link to="/favorites">
              <Button variant="ghost" className="text-header-foreground hover:bg-primary/20 gap-2">
                <Heart className="h-5 w-5" />
                <span className="hidden sm:inline">Favoritos</span>
              </Button>
            </Link>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <div className="flex items-center gap-3 cursor-pointer">
                  <Avatar>
                    <AvatarFallback>
                      {user.first_name?.[0] ?? ''}{user.last_name?.[0] ?? ''}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium hidden sm:inline">{user.first_name} {user.last_name}</span>
                </div>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem disabled>
                  {user.email}
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout} className="text-red-600">
                  Cerrar sesión
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" className="text-header-foreground hover:bg-primary/20">
                Iniciar sesión
              </Button>
            </Link>
            <Link to="/register">
              <Button className="bg-accent text-accent-foreground hover:bg-accent/90">
                Crear cuenta
              </Button>
            </Link>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;

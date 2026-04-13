import logo from "@/assets/aeroflow-logo.svg";

const Footer = () => {
  return (
    <footer className="w-full bg-footer text-footer-foreground py-6">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Aeroflow" width={32} height={32} className="rounded-md" loading="lazy" />
          <span className="text-sm">© {new Date().getFullYear()} Aeroflow. Todos los derechos reservados.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

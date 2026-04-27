import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Admin = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-6">Panel de administración</h1>
        <div className="flex gap-4 flex-wrap">
                    <Link to="/admin/features">
                      <Button variant="outline">Administrar características</Button>
                    </Link>
          <Link to="/admin/add-product">
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
              <Plus className="h-5 w-5" />
              Agregar producto
            </Button>
          </Link>
          <Link to="/admin/users">
            <Button variant="outline">Gestionar usuarios</Button>
          </Link>
        </div>
      </div>
    </Layout>
  );
};

export default Admin;

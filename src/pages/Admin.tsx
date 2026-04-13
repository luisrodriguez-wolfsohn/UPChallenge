import { Link } from "react-router-dom";
import Layout from "@/components/Layout";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

const Admin = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-6">Panel de administración</h1>
        <Link to="/admin/add-product">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
            <Plus className="h-5 w-5" />
            Agregar producto
          </Button>
        </Link>
      </div>
    </Layout>
  );
};

export default Admin;

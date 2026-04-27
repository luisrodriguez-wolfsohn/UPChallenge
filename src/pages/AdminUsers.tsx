import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";

interface UserRow {
  id: string;
  email: string;
  first_name: string | null;
  last_name: string | null;
  role: string | null;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await supabase.from("profiles").select("id, email, first_name, last_name, role");
      setUsers(data || []);
      setLoading(false);
    };
    fetchUsers();
  }, []);

  const updateRole = async (id: string, role: string) => {
    await supabase.from("profiles").update({ role }).eq("id", id);
    setUsers(users => users.map(u => u.id === id ? { ...u, role } : u));
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Usuarios registrados</h2>
        {loading ? <p>Cargando...</p> : (
          <table className="w-full border mt-4">
            <thead>
              <tr className="bg-muted">
                <th className="p-2">Nombre</th>
                <th className="p-2">Email</th>
                <th className="p-2">Rol</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {users.map(user => (
                <tr key={user.id} className="border-b">
                  <td className="p-2">{user.first_name} {user.last_name}</td>
                  <td className="p-2">{user.email}</td>
                  <td className="p-2">{user.role || 'user'}</td>
                  <td className="p-2 flex gap-2">
                    {user.role === 'admin' ? (
                      <Button variant="outline" onClick={() => updateRole(user.id, 'user')}>Quitar admin</Button>
                    ) : (
                      <Button variant="secondary" onClick={() => updateRole(user.id, 'admin')}>Hacer admin</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </Layout>
  );
}

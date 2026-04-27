import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import Layout from "@/components/Layout";
import { Input } from "@/components/ui/input";

interface Feature {
  id: string;
  name: string;
  icon: string | null;
}

export default function AdminFeatures() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [loading, setLoading] = useState(true);
  const [newFeature, setNewFeature] = useState({ name: "", icon: "" });
  const [editing, setEditing] = useState<Feature | null>(null);

  useEffect(() => {
    const fetchFeatures = async () => {
      const { data } = await supabase.from("features").select("*");
      setFeatures(data || []);
      setLoading(false);
    };
    fetchFeatures();
  }, []);

  const handleAdd = async () => {
    if (!newFeature.name) return;
    const { data } = await supabase.from("features").insert([newFeature]).select();
    if (data) setFeatures(f => [...f, data[0]]);
    setNewFeature({ name: "", icon: "" });
  };

  const handleEdit = async () => {
    if (!editing) return;
    const { data } = await supabase.from("features").update({ name: editing.name, icon: editing.icon }).eq("id", editing.id).select();
    if (data) setFeatures(f => f.map(feat => feat.id === editing.id ? data[0] : feat));
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    await supabase.from("features").delete().eq("id", id);
    setFeatures(f => f.filter(feat => feat.id !== id));
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Características</h2>
        <div className="mb-6 flex gap-2">
          <Input placeholder="Nombre" value={newFeature.name} onChange={e => setNewFeature(f => ({ ...f, name: e.target.value }))} />
          <Input placeholder="Ícono (emoji o nombre)" value={newFeature.icon} onChange={e => setNewFeature(f => ({ ...f, icon: e.target.value }))} />
          <Button onClick={handleAdd}>Añadir nueva</Button>
        </div>
        {loading ? <p>Cargando...</p> : (
          <table className="w-full border mt-4">
            <thead>
              <tr className="bg-muted">
                <th className="p-2">Nombre</th>
                <th className="p-2">Ícono</th>
                <th className="p-2">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {features.map(feat => (
                <tr key={feat.id} className="border-b">
                  <td className="p-2">
                    {editing?.id === feat.id ? (
                      <Input value={editing.name} onChange={e => setEditing(ed => ed && { ...ed, name: e.target.value })} />
                    ) : feat.name}
                  </td>
                  <td className="p-2">
                    {editing?.id === feat.id ? (
                      <Input value={editing.icon || ""} onChange={e => setEditing(ed => ed && { ...ed, icon: e.target.value })} />
                    ) : feat.icon}
                  </td>
                  <td className="p-2 flex gap-2">
                    {editing?.id === feat.id ? (
                      <>
                        <Button variant="secondary" onClick={handleEdit}>Guardar</Button>
                        <Button variant="outline" onClick={() => setEditing(null)}>Cancelar</Button>
                      </>
                    ) : (
                      <>
                        <Button variant="secondary" onClick={() => setEditing(feat)}>Editar</Button>
                        <Button variant="destructive" onClick={() => handleDelete(feat.id)}>Eliminar</Button>
                      </>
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

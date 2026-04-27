import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "../integrations/supabase/client";
import { useState } from "react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { toast } from "../components/ui/use-toast";

const schema = z.object({
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres"),
});

type FormData = z.infer<typeof schema>;

export default function Login() {
  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });
    setLoading(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Bienvenido", description: "Inicio de sesión exitoso." });
      // Redirigir o actualizar estado global aquí si es necesario
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-4 mt-8">
      <h2 className="text-2xl font-bold mb-4">Iniciar sesión</h2>
      <Input placeholder="Correo electrónico" type="email" {...register("email")}/>
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      <Input placeholder="Contraseña" type="password" {...register("password")}/>
      {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      <Button type="submit" disabled={loading} className="w-full">{loading ? "Ingresando..." : "Ingresar"}</Button>
    </form>
  );
}

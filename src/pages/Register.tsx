import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { supabase } from "../integrations/supabase/client";
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { toast } from "../components/ui/use-toast";

const schema = z.object({
  firstName: z.string().min(2, "El nombre es requerido").regex(/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/, "Solo letras"),
  lastName: z.string().min(2, "El apellido es requerido").regex(/^[A-Za-zÁÉÍÓÚáéíóúÑñ ]+$/, "Solo letras"),
  email: z.string().email("Correo inválido"),
  password: z.string().min(8, "Mínimo 8 caracteres").regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/, "Debe contener mayúscula, minúscula y número"),
});

type FormData = z.infer<typeof schema>;

export default function Register() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data: FormData) => {
    setLoading(true);
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: {
          first_name: data.firstName,
          last_name: data.lastName,
        },
      },
    });
    setLoading(false);
    if (error) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "Registro exitoso", description: "Revisa tu correo para confirmar tu cuenta." });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-4 mt-8">
      <h2 className="text-2xl font-bold mb-4">Registro</h2>
      <Input placeholder="Nombre" {...register("firstName")}/>
      {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
      <Input placeholder="Apellido" {...register("lastName")}/>
      {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
      <Input placeholder="Correo electrónico" type="email" {...register("email")}/>
      {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      <div className="relative">
        <Input
          placeholder="Contraseña"
          type={showPassword ? "text" : "password"}
          className="pr-10"
          {...register("password")}
        />
        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="absolute inset-y-0 right-0 flex items-center px-3 text-muted-foreground hover:text-foreground"
          aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
        >
          {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
        </button>
      </div>
      {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
      <Button type="submit" disabled={loading} className="w-full">{loading ? "Registrando..." : "Registrarse"}</Button>
    </form>
  );
}

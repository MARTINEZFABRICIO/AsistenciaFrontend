"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { apiFetch } from "@/lib/api";
import { loginValorInicial } from "./types";
import type { LoginResponse } from "./types";

export function LoginView() {
	const router = useRouter();
	const { login } = useAuth();

	const [form, setForm] = useState(loginValorInicial);
	const [error, setError] = useState<string | null>(null);
	const [loading, setLoading] = useState(false);

	const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) => {
		setForm(prev => ({
			...prev,
			[key]: e.target.value
		}));
	};

	const handleLogin = async () => {
		if (!form.usuario.trim() || !form.password.trim()) {
			setError("Por favor complete todos los campos.");
			return;
		}

		try {
			setLoading(true);
			setError(null);

			const response = await apiFetch<LoginResponse>("/auth/login", {
				method: "POST",
				body: {
					usuario: form.usuario,
					password: form.password
				}
			});

			login(response.token, response.user);

			router.push("/dashboard");
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al iniciar sesión.");
		} finally {
			setLoading(false);
		}
	};

	return (
		<div
			className="flex min-h-svh flex-col items-center justify-center gap-6 bg-muted p-6 md:p-10"
			style={{
				background: "linear-gradient(135deg, #BA003B 0%, #0f172a 60%, #1D4991 100%) fixed"
			}}
		>
			<div className="flex w-full max-w-sm flex-col gap-6">
				<div className="flex items-center gap-3 self-center">
					<Image
						src="/LOGO TVU.png"
						alt="Logo TVUMSA"
						width={90}
						height={32}
						className="object-contain"
					/>

					<div className="flex flex-col leading-tight">
						<span className="text-base font-bold text-white">
							TVUMSA
						</span>
						<span className="text-xs text-slate-200">
							Control de Asistencia
						</span>
					</div>
				</div>

				<Card>
					<CardHeader className="text-center">
						<CardTitle className="text-xl">
							Iniciar Sesión
						</CardTitle>
						<CardDescription>
							Acceso exclusivo para administradores
						</CardDescription>
					</CardHeader>

					<CardContent>
						<div className="flex flex-col gap-5">
							<div className="flex flex-col gap-2">
								<Label htmlFor="usuario">
									Usuario o correo
								</Label>
								<Input
									id="usuario"
									type="text"
									placeholder="admin o admin@tvu.com"
									value={form.usuario}
									onChange={set("usuario")}
									onKeyDown={e => e.key === "Enter" && handleLogin()}
								/>
							</div>

							<div className="flex flex-col gap-2">
								<Label htmlFor="password">
									Contraseña
								</Label>
								<Input
									id="password"
									type="password"
									placeholder="Ingrese su contraseña"
									value={form.password}
									onChange={set("password")}
									onKeyDown={e => e.key === "Enter" && handleLogin()}
								/>
							</div>

							{error && (
								<div className="rounded-lg border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
									{error}
								</div>
							)}

							<Button
								onClick={handleLogin}
								disabled={loading}
								className="w-full"
							>
								{loading ? "Verificando..." : "INGRESAR"}
							</Button>

							<p className="text-center text-xs text-muted-foreground">
								Usuario autorizado desde PostgreSQL.
							</p>
						</div>
					</CardContent>
				</Card>
			</div>
		</div>
	);
}
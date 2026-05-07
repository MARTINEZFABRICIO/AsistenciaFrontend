"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { apiFetch } from "@/lib/api";

type PerfilResponse = {
	user: {
		id: number;
		name: string;
		email: string;
		role: string;
	};
};

type AuthGuardProps = {
	children: React.ReactNode;
};

export function AuthGuard({ children }: AuthGuardProps) {
	const router = useRouter();

	const [checking, setChecking] = useState(true);

	useEffect(() => {
		const verificar = async () => {
			try {
				const token = localStorage.getItem("token");

				if (!token) {
					router.push("/login");
					return;
				}

				const response = await apiFetch<PerfilResponse>("/auth/perfil");

				if (response.user.role !== "admin") {
					localStorage.removeItem("token");
					localStorage.removeItem("user");
					router.push("/login");
					return;
				}

				setChecking(false);
			} catch {
				localStorage.removeItem("token");
				localStorage.removeItem("user");
				router.push("/login");
			}
		};

		verificar();
	}, [router]);

	if (checking) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				Verificando acceso...
			</div>
		);
	}

	return <>{children}</>;
}
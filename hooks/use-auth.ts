"use client";

import { useRouter } from "next/navigation";

export type AuthUser = {
	id: number;
	name: string;
	email: string;
	role: string;
};

export function useAuth() {
	const router = useRouter();

	const login = (token: string, user: AuthUser) => {
		localStorage.setItem("token", token);
		localStorage.setItem("user", JSON.stringify(user));
	};

	const logout = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		router.push("/login");
	};

	const getToken = () => {
		if (typeof window === "undefined") {
			return null;
		}

		return localStorage.getItem("token");
	};

	const getUser = (): AuthUser | null => {
		if (typeof window === "undefined") {
			return null;
		}

		const user = localStorage.getItem("user");

		if (!user) {
			return null;
		}

		try {
			return JSON.parse(user) as AuthUser;
		} catch {
			return null;
		}
	};

	const isAuthenticated = () => {
		return Boolean(getToken());
	};

	return {
		login,
		logout,
		getToken,
		getUser,
		isAuthenticated
	};
}
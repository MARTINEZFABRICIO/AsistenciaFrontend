"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
	ClipboardList,
	Users,
	GraduationCap,
	Building2,
	FileText,
	BarChart3,
	LogIn,
	LogOut
} from "lucide-react";

import {
	Sidebar,
	SidebarContent,
	SidebarFooter,
	SidebarGroup,
	SidebarGroupContent,
	SidebarGroupLabel,
	SidebarHeader,
	SidebarMenu,
	SidebarMenuButton,
	SidebarMenuItem
} from "@/components/ui/sidebar";

type UserAuth = {
	id: number;
	name: string;
	email: string;
	role: string;
};

export function AppSidebar() {
	const pathname = usePathname();
	const router = useRouter();

	const [user, setUser] = useState<UserAuth | null>(null);

	useEffect(() => {
		const userStorage = localStorage.getItem("user");

		if (!userStorage) {
			setUser(null);
			return;
		}

		try {
			setUser(JSON.parse(userStorage));
		} catch {
			setUser(null);
		}
	}, [pathname]);

	const isAdmin = user?.role === "admin";

	const cerrarSesion = () => {
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		setUser(null);
		router.push("/dashboard");
	};

	return (
		<Sidebar
			collapsible="icon"
			className="h-svh min-h-svh overflow-hidden border-r border-white/10"
			style={
				{
					"--sidebar-width": "19rem",
					"--sidebar-width-mobile": "19rem",
					"--sidebar-width-icon": "4.75rem"
				} as React.CSSProperties
			}
		>
			<SidebarHeader className="overflow-hidden border-b border-white/10">
				<div className="overflow-hidden p-4 group-data-[collapsible=icon]:px-2">
					<div className="grid min-h-[86px] w-full grid-cols-[82px_1fr_42px] items-center gap-4 overflow-hidden rounded-xl border border-cyan-700/50 bg-[linear-gradient(135deg,#063B4A_0%,#082F49_100%)] px-4 py-4 shadow-lg shadow-cyan-950/40 transition-all duration-200 group-data-[collapsible=icon]:flex group-data-[collapsible=icon]:min-h-[56px] group-data-[collapsible=icon]:w-[56px] group-data-[collapsible=icon]:items-center group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:gap-0 group-data-[collapsible=icon]:px-0 group-data-[collapsible=icon]:py-0">
						<Image
							src="/LOGO TVU.png"
							alt="TVUMSA"
							width={120}
							height={100}
							className="h-auto w-[82px] object-contain transition-all duration-200 group-data-[collapsible=icon]:w-[34px]"
							priority
						/>

						<div className="min-w-0 leading-tight group-data-[collapsible=icon]:hidden">
							<span className="block whitespace-nowrap text-[12px] font-bold text-white">
								TVU UMSA
							</span>
							<span className="block whitespace-nowrap text-[9px] font-medium text-cyan-100">
								{isAdmin ? "Administrador" : "Asistencia"}
							</span>
						</div>

						<Image
							src="/RADIO.png"
							alt="Radio UMSA"
							width={44}
							height={34}
							className="h-auto w-[40px] object-contain transition-all duration-200 group-data-[collapsible=icon]:hidden"
							priority
						/>
					</div>
				</div>
			</SidebarHeader>

			<SidebarContent className="flex-1 px-2">
				<SidebarGroup>
					<SidebarGroupLabel className="px-3 text-xs font-semibold text-white/70 group-data-[collapsible=icon]:hidden">
						Público
					</SidebarGroupLabel>

					<SidebarGroupContent>
						<SidebarMenu>
							<SidebarMenuItem>
								<SidebarMenuButton
									type="button"
									isActive={pathname === "/dashboard"}
									className="h-11 rounded-xl"
									onClick={() => router.push("/dashboard")}
								>
									<ClipboardList className="h-4 w-4 shrink-0" />
									<span className="whitespace-nowrap text-sm font-medium">
										Asistencia
									</span>
								</SidebarMenuButton>
							</SidebarMenuItem>
						</SidebarMenu>
					</SidebarGroupContent>
				</SidebarGroup>

				{isAdmin && (
					<SidebarGroup>
						<SidebarGroupLabel className="px-3 text-xs font-semibold text-white/70 group-data-[collapsible=icon]:hidden">
							Administración
						</SidebarGroupLabel>

						<SidebarGroupContent>
							<SidebarMenu>
								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/attendanceAdmin"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/attendanceAdmin")}
									>
										<ClipboardList className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Asistencia (Admin)
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>

								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/staff"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/staff")}
									>
										<Users className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Personal
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>

								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/career"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/career")}
									>
										<GraduationCap className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Carreras
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>

								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/area"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/area")}
									>
										<Building2 className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Áreas
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>

								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/Employment-Relationship"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/Employment-Relationship")}
									>
										<FileText className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Relación Laboral
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>

								<SidebarMenuItem>
									<SidebarMenuButton
										type="button"
										isActive={pathname === "/reports"}
										className="h-11 rounded-xl"
										onClick={() => router.push("/reports")}
									>
										<BarChart3 className="h-4 w-4 shrink-0" />
										<span className="whitespace-nowrap text-sm font-medium">
											Reportes
										</span>
									</SidebarMenuButton>
								</SidebarMenuItem>
							</SidebarMenu>
						</SidebarGroupContent>
					</SidebarGroup>
				)}
			</SidebarContent>

			<SidebarFooter className="mt-auto border-t border-white/10">
				<div className="p-3">
					{isAdmin ? (
						<button
							type="button"
							onClick={cerrarSesion}
							className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-white/85 transition hover:bg-white/10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
						>
							<LogOut className="h-4 w-4 shrink-0" />
							<span className="whitespace-nowrap group-data-[collapsible=icon]:hidden">
								Cerrar Sesión
							</span>
						</button>
					) : (
						<Link
							href="/login"
							className="flex h-11 w-full items-center gap-3 rounded-xl px-3 text-sm font-medium text-white/85 transition hover:bg-white/10 group-data-[collapsible=icon]:justify-center group-data-[collapsible=icon]:px-0"
						>
							<LogIn className="h-4 w-4 shrink-0" />
							<span className="whitespace-nowrap group-data-[collapsible=icon]:hidden">
								Entrar como administrador
							</span>
						</Link>
					)}
				</div>
			</SidebarFooter>
		</Sidebar>
	);
}
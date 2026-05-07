import { AppSidebar } from "@/components/app-sidebar";
import { Separator } from "@/components/ui/separator";
import {
	SidebarInset,
	SidebarProvider,
	SidebarTrigger
} from "@/components/ui/sidebar";
import { AttendanceView } from "./attendance-view";

export default function DashboardPage() {
	return (
		<SidebarProvider>
			<div className="flex h-svh w-full overflow-hidden">
				<AppSidebar />

				<SidebarInset className="flex h-svh min-w-0 flex-1 flex-col overflow-hidden md:ml-12">
					<header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur">
						<SidebarTrigger className="ml-1 flex size-11 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white shadow-md transition hover:bg-white/10" />

						<Separator
							orientation="vertical"
							className="mr-2 h-4"
						/>

						<div className="flex flex-col leading-tight">
							<span className="text-sm font-semibold">
								Control de Asistencia
							</span>
							<span className="text-xs text-muted-foreground">
								TVUMSA
							</span>
						</div>
					</header>
					<main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden py-6 pr-6 pl-10">
						<AttendanceView />
					</main>
				</SidebarInset>
			</div>
		</SidebarProvider>
	);
}
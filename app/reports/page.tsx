import { AdminLayout } from "@/components/admin-layout";
import { ReportsView } from "./view";

export default function ReportsPage() {
	return (
		<AdminLayout titulo="Reportes">
			<ReportsView />
		</AdminLayout>
	);
}
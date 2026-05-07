import { AdminLayout } from "@/components/admin-layout";
import { AttendanceAdminView } from "./view";

export default function AttendanceAdminPage() {
	return (
		<AdminLayout titulo="Asistencia (Admin)">
			<AttendanceAdminView />
		</AdminLayout>
	);
}
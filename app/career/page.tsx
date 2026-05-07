import { AdminLayout } from "@/components/admin-layout";
import { CarrerasView } from "./view";

export default function CarrerasPage() {
	return (
		<AdminLayout titulo="Carreras">
			<CarrerasView />
		</AdminLayout>
	);
}
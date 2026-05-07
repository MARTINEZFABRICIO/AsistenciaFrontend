import { AdminLayout } from "@/components/admin-layout";
import { PersonalView } from "./view";

export default function PersonalPage() {
    return (
        <AdminLayout titulo="Personal">
            <PersonalView />
        </AdminLayout>
    )
}
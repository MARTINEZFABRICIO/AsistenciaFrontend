import { AdminLayout } from "@/components/admin-layout"
import { RelacionLaboralView } from "./view"

export default function RelacionLaboralPage() {
  return (
    <AdminLayout titulo="Relación Laboral">
      <RelacionLaboralView />
    </AdminLayout>
  )
}
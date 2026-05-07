import { FieldDef } from "@/types/crud";

export type AsistenciaEstado = "activo" | "completo" | "ausente";

export type Asistencia = {
	id: number;
	ci: string;
	nombre: string;
	entrada: string;
	salida: string;
	horasTrabajadas: string;
	observaciones: string;
	estado: AsistenciaEstado;
};

export type AsistenciaApi = {
	id: number;
	ci: string;
	entrada: string | null;
	salida: string | null;
	hora_dia?: string | null;
	observaciones: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	nombre?: string | null;
	paterno?: string | null;
	materno?: string | null;
};

export const asistenciasIniciales: Asistencia[] = [];

export const asistenciaValorInicial: Omit<Asistencia, "id"> = {
	ci: "",
	nombre: "",
	entrada: "—",
	salida: "—",
	horasTrabajadas: "—",
	observaciones: "",
	estado: "activo"
};

export const estadoConfig: Record<AsistenciaEstado, {
	label: string;
	variant: "default" | "secondary" | "outline";
}> = {
	activo: {
		label: "En turno",
		variant: "default"
	},
	completo: {
		label: "Completado",
		variant: "secondary"
	},
	ausente: {
		label: "Ausente",
		variant: "outline"
	}
};

export const asistenciaCampos: FieldDef[] = [
	{
		key: "ci",
		label: "CI",
		placeholder: "Ej: 12345678",
		required: true
	},
	{
		key: "observaciones",
		label: "Observaciones",
		placeholder: "Ej: Permiso médico"
	},
	{
		key: "estado",
		label: "Estado",
		type: "select",
		options: ["activo", "completo", "ausente"]
	}
];
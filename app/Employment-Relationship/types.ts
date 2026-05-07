import { ColumnDef, FieldDef } from "@/types/crud";

export type RelacionLaboral = {
	id: number;
	nombre: string;
	descripcion: string;
};

export type RelacionLaboralApi = {
	id: number;
	relacion_laboral: string;
	descripcion_relacion_laboral: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export const relacionesIniciales: RelacionLaboral[] = [];

export const relacionValorInicial: Omit<RelacionLaboral, "id"> = {
	nombre: "",
	descripcion: ""
};

export const relacionColumnas: ColumnDef<RelacionLaboral>[] = [
	{
		key: "nombre",
		label: "Relación Laboral"
	},
	{
		key: "descripcion",
		label: "Descripción"
	}
];

export const relacionCampos: FieldDef[] = [
	{
		key: "nombre",
		label: "Nombre",
		placeholder: "Ej: CONTRATO",
		required: true
	},
	{
		key: "descripcion",
		label: "Descripción",
		placeholder: "Descripción breve..."
	}
];


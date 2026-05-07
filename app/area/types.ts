import { ColumnDef, FieldDef } from "@/types/crud";

export type Area = {
	id: number;
	nombre: string;
	descripcion: string;
};

export type AreaApi = {
	id: number;
	nombre_area: string;
	descripcion_area: string | null;
	created_at?: string | null;
	updated_at?: string | null;
};

export const areasIniciales: Area[] = [];

export const areaValorInicial: Omit<Area, "id"> = {
	nombre: "",
	descripcion: ""
};

export const areaColumnas: ColumnDef<Area>[] = [
	{
		key: "nombre",
		label: "Nombre"
	},
	{
		key: "descripcion",
		label: "Descripción"
	}
];

export const areaCampos: FieldDef[] = [
	{
		key: "nombre",
		label: "Nombre del área",
		placeholder: "Ej: PRENSA",
		required: true
	},
	{
		key: "descripcion",
		label: "Descripción del área",
		placeholder: "Ej: Área de noticias y periodismo",
		required: true
	}
];

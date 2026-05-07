import { ColumnDef, FieldDef } from "@/types/crud";

export type Carrera = {
	id: number;
	titulo: string;
};

export type CarreraApi = {
	id: number;
	nombre_carrera: string;
	created_at?: string | null;
	updated_at?: string | null;
};

export const carrerasIniciales: Carrera[] = [];

export const carreraValorInicial: Omit<Carrera, "id"> = {
	titulo: ""
};

export const carreraColumnas: ColumnDef<Carrera>[] = [
	{
		key: "titulo",
		label: "Título"
	}
];

export const carreraCampos: FieldDef[] = [
	{
		key: "titulo",
		label: "Título de la carrera",
		placeholder: "Ej: INFORMÁTICA",
		required: true
	}
];
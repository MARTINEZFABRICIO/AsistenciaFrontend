import { FieldDef } from "@/types/crud";

export type Personal = {
	id: number;
	ci: string;
	nombre: string;
	apPaterno: string;
	apMaterno: string;
	correo: string;
	celular: string;
	gestion: string;
	sexo: string;
	fechaInicio: string;
	fechaFin: string;
	turno: string;
	carrera: string;
	area: string;
	relacionLaboral: string;
	horasAcumuladas: number;
};

export type PersonalApi = {
	id: number;
	ci: string;
	nombre: string;
	paterno: string | null;
	materno: string | null;
	correo: string;
	celular: string;
	sexo: string;
	fechaini: string;
	fechafin: string;
	gestion: string;
	turno: string;
	carrera: string;
	area: string;
	relacion_laboral: string;
	status: string;
	horas_acumuladas: string | number;
	created_at?: string | null;
	updated_at?: string | null;
};

export type CarreraApi = {
	id: number;
	nombre_carrera: string;
};

export type AreaApi = {
	id: number;
	nombre_area: string;
};

export type RelacionLaboralApi = {
	id: number;
	relacion_laboral: string;
};

export const personalInicial: Personal[] = [];

export const personalValorInicial: Omit<Personal, "id"> = {
	ci: "",
	nombre: "",
	apPaterno: "",
	apMaterno: "",
	correo: "",
	celular: "",
	gestion: "2026",
	sexo: "HOMBRE",
	fechaInicio: "",
	fechaFin: "",
	turno: "MAÑANA",
	carrera: "",
	area: "",
	relacionLaboral: "",
	horasAcumuladas: 0
};

export const TURNOS = ["MAÑANA", "TARDE", "NOCHE"];

export const turnoColor: Record<string, string> = {
	MAÑANA: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
	TARDE: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
	NOCHE: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400"
};

export const personalCampos: FieldDef[] = [
	{
		key: "ci",
		label: "Número de Carnet",
		placeholder: "Ej: 12345678",
		required: true
	},
	{
		key: "nombre",
		label: "Nombre(s)",
		placeholder: "Ej: GABRIEL ALEXEI",
		required: true
	},
	{
		key: "apPaterno",
		label: "Apellido Paterno",
		placeholder: "Ej: JORDAN"
	},
	{
		key: "apMaterno",
		label: "Apellido Materno",
		placeholder: "Ej: SILES"
	},
	{
		key: "correo",
		label: "Correo electrónico",
		placeholder: "correo@gmail.com",
		type: "email",
		required: true
	},
	{
		key: "celular",
		label: "Celular",
		placeholder: "Ej: 69868802",
		required: true
	},
	{
		key: "gestion",
		label: "Gestión",
		placeholder: "Ej: 2026",
		required: true
	},
	{
		key: "sexo",
		label: "Sexo",
		type: "select",
		options: ["HOMBRE", "MUJER"],
		required: true
	},
	{
		key: "fechaInicio",
		label: "Fecha de Inicio",
		placeholder: "aaaa-mm-dd",
		required: true
	},
	{
		key: "fechaFin",
		label: "Fecha de Culminación",
		placeholder: "aaaa-mm-dd",
		required: true
	},
	{
		key: "turno",
		label: "Turno",
		type: "select",
		options: TURNOS,
		required: true
	},
	{
		key: "carrera",
		label: "Carrera",
		type: "select",
		options: [],
		required: true
	},
	{
		key: "area",
		label: "Área",
		type: "select",
		options: [],
		required: true
	},
	{
		key: "relacionLaboral",
		label: "Relación Laboral",
		type: "select",
		options: [],
		required: true
	},
	{
		key: "horasAcumuladas",
		label: "Horas Acumuladas",
		placeholder: "Calculado por asistencias"
	}
];
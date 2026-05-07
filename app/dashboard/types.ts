import {
	ClipboardList,
	Users,
	GraduationCap,
	Building2,
	FileText,
	BarChart3,
	LucideIcon
} from "lucide-react";


export type Stat = {
	label: string;
	value: string;
	sub: string;
	color: string;
	bg: string;
	border: string;
};

export type Modulo = {
	label: string;
	descripcion: string;
	href: string;
	icon: LucideIcon;
	stat: string;
};

export const stats: Stat[] = [
	{
		label: "Total Personal",
		value: "0",
		sub: "activos en planilla",
		color: "text-blue-600",
		bg: "bg-blue-50",
		border: "border-blue-200"
	},
	{
		label: "Presentes",
		value: "0",
		sub: "con entrada registrada",
		color: "text-green-600",
		bg: "bg-green-50",
		border: "border-green-200"
	},
	{
		label: "Completados",
		value: "0",
		sub: "con salida registrada",
		color: "text-slate-600",
		bg: "bg-slate-50",
		border: "border-slate-200"
	},
	{
		label: "Horas Promedio",
		value: "0h",
		sub: "por empleado",
		color: "text-purple-600",
		bg: "bg-purple-50",
		border: "border-purple-200"
	}
];

export const modulos: Modulo[] = [
	{
		label: "Asistencia",
		descripcion: "Gestionar registros de entrada y salida",
		href: "/attendanceAdmin",
		icon: ClipboardList,
		stat: "Ver registros"
	},
	{
		label: "Personal",
		descripcion: "Gestión de empleados y cargos",
		href: "/staff",
		icon: Users,
		stat: "Ver personal"
	},
	{
		label: "Carreras",
		descripcion: "Administración de carreras universitarias",
		href: "/career",
		icon: GraduationCap,
		stat: "Ver carreras"
	},
	{
		label: "Relación Laboral",
		descripcion: "Contratos, cargos y escalafón",
		href: "/Employment-Relationship",
		icon: FileText,
		stat: "Ver relaciones"
	},
	{
		label: "Áreas",
		descripcion: "Unidades y departamentos",
		href: "/area",
		icon: Building2,
		stat: "Ver áreas"
	},
	{
		label: "Reportes",
		descripcion: "Exportar informes y estadísticas",
		href: "/reportes",
		icon: BarChart3,
		stat: "Ver todo"
	}
];


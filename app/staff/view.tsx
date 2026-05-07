"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { PersonalDetailDialog } from "@/components/personal-detail-dialog";
import { CrudPage } from "@/components/crud-page";
import { ColumnDef, FieldDef } from "@/types/crud";
import { apiFetch } from "@/lib/api";
import {
	Personal,
	PersonalApi,
	CarreraApi,
	AreaApi,
	RelacionLaboralApi,
	personalInicial,
	personalValorInicial,
	personalCampos,
	turnoColor
} from "./types";
import { QrCode } from "lucide-react";

const personalColumnas: ColumnDef<Personal>[] = [
	{
		key: "ci",
		label: "CI"
	},
	{
		key: "nombre",
		label: "Nombre"
	},
	{
		key: "apPaterno",
		label: "Ap. Paterno"
	},
	{
		key: "apMaterno",
		label: "Ap. Materno"
	},
	{
		key: "carrera",
		label: "Carrera"
	},
	{
		key: "area",
		label: "Área"
	},
	{
		key: "turno",
		label: "Turno",
		render: row => (
			<span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${turnoColor[row.turno] ?? "bg-gray-100 text-gray-700"}`}>
				{row.turno}
			</span>
		)
	},
	{
		key: "relacionLaboral",
		label: "Rel. Laboral",
		render: row => (
			<Badge variant="secondary" className="text-xs">
				{row.relacionLaboral}
			</Badge>
		)
	},
	{
		key: "fechaInicio",
		label: "Inicio"
	},
	{
		key: "fechaFin",
		label: "Fin"
	},
	{
		key: "horasAcumuladas",
		label: "Horas",
		render: row => (
			<span className="font-bold">
				{row.horasAcumuladas}h
			</span>
		)
	}
];

function formatearFecha(valor: string | null | undefined) {
	if (!valor) {
		return "";
	}

	const fecha = new Date(valor);

	if (Number.isNaN(fecha.getTime())) {
		return valor;
	}

	const anio = fecha.getFullYear();
	const mes = String(fecha.getMonth() + 1).padStart(2, "0");
	const dia = String(fecha.getDate()).padStart(2, "0");

	return `${anio}-${mes}-${dia}`;
}

function mapearPersonal(row: PersonalApi): Personal {
	return {
		id: row.id,
		ci: row.ci,
		nombre: row.nombre,
		apPaterno: row.paterno || "",
		apMaterno: row.materno || "",
		correo: row.correo,
		celular: row.celular,
		gestion: row.gestion,
		sexo: row.sexo,
		fechaInicio: formatearFecha(row.fechaini),
		fechaFin: formatearFecha(row.fechafin),
		turno: row.turno,
		carrera: row.carrera,
		area: row.area,
		relacionLaboral: row.relacion_laboral,
		horasAcumuladas: Number(row.horas_acumuladas || 0)
	};
}

function mapearBody(form: Omit<Personal, "id">) {
	return {
		ci: form.ci,
		nombre: form.nombre,
		paterno: form.apPaterno,
		materno: form.apMaterno,
		correo: form.correo,
		celular: form.celular,
		sexo: form.sexo,
		fechaini: form.fechaInicio,
		fechafin: form.fechaFin,
		gestion: form.gestion,
		turno: form.turno,
		carrera: form.carrera,
		area: form.area,
		relacion_laboral: form.relacionLaboral,
		status: "ACTIVO"
	};
}

export function PersonalView() {
	const [personal, setPersonal] = useState<Personal[]>(personalInicial);
	const [campos, setCampos] = useState<FieldDef[]>(personalCampos);
	const [valorInicial, setValorInicial] = useState<Omit<Personal, "id">>(personalValorInicial);
	const [selectedPersona, setSelectedPersona] = useState<Personal | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const cargarCatalogos = async () => {
		const [carreras, areas, relaciones] = await Promise.all([
			apiFetch<CarreraApi[]>("/carreras"),
			apiFetch<AreaApi[]>("/areas"),
			apiFetch<RelacionLaboralApi[]>("/relaciones-laborales")
		]);

		const carrerasOpciones = carreras.map(item => item.nombre_carrera);
		const areasOpciones = areas.map(item => item.nombre_area);
		const relacionesOpciones = relaciones.map(item => item.relacion_laboral);

		setCampos(
			personalCampos.map(campo => {
				if (campo.key === "carrera") {
					return {
						...campo,
						options: carrerasOpciones
					};
				}

				if (campo.key === "area") {
					return {
						...campo,
						options: areasOpciones
					};
				}

				if (campo.key === "relacionLaboral") {
					return {
						...campo,
						options: relacionesOpciones
					};
				}

				return campo;
			})
		);

		setValorInicial(prev => ({
			...prev,
			carrera: carrerasOpciones[0] || "",
			area: areasOpciones[0] || "",
			relacionLaboral: relacionesOpciones[0] || ""
		}));
	};

	const cargarPersonal = async () => {
		try {
			setLoading(true);
			setError("");

			await cargarCatalogos();

			const response = await apiFetch<PersonalApi[]>("/personal");

			setPersonal(response.map(mapearPersonal));
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al cargar personal");
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async (form: Omit<Personal, "id">) => {
		try {
			await apiFetch<{ message: string; personal: PersonalApi }>("/personal", {
				method: "POST",
				body: mapearBody(form)
			});

			await cargarPersonal();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al crear personal");
		}
	};

	const handleEdit = async (id: number, form: Omit<Personal, "id">) => {
		try {
			await apiFetch<{ message: string; personal: PersonalApi }>(`/personal/${id}`, {
				method: "PUT",
				body: mapearBody(form)
			});

			await cargarPersonal();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al editar personal");
		}
	};

	const handleDelete = async (idOrRow: number | Personal) => {
		try {
			let ci = "";

			if (typeof idOrRow === "object") {
				ci = idOrRow.ci;
			} else {
				const personaEncontrada = personal.find(item => item.id === idOrRow);
				ci = personaEncontrada?.ci || "";
			}

			if (!ci) {
				alert("No se pudo obtener el CI del personal. No se puede eliminar.");
				return;
			}

			const confirmar = window.confirm(
				`¿Seguro que desea eliminar al personal con CI ${ci}? También se eliminarán sus asistencias relacionadas.`
			);

			if (!confirmar) {
				return;
			}

			await apiFetch<{ message: string; personal: PersonalApi }>(`/personal/ci/${encodeURIComponent(ci)}`, {
				method: "DELETE"
			});

			setSelectedPersona(null);
			await cargarPersonal();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al eliminar personal");
		}
	};

	const columnasConQR: ColumnDef<Personal>[] = [
		...personalColumnas,
		{
			key: "qr" as keyof Personal,
			label: "Info",
			render: (row: Personal) => (
				<Button
					size="sm"
					variant="ghost"
					className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-950"
					onClick={(e) => {
						e.stopPropagation();
						setSelectedPersona(row);
					}}
				>
					<QrCode className="size-4 mr-1" />
					Ver
				</Button>
			)
		}
	];

	useEffect(() => {
		cargarPersonal();
	}, []);

	if (loading) {
		return (
			<div className="p-4">
				Cargando personal...
			</div>
		);
	}

	if (error) {
		return (
			<div className="rounded bg-red-100 p-4 text-red-700">
				{error}
			</div>
		);
	}

	return (
		<>
			<CrudPage<Personal>
				titulo="Personal de TVU"
				subtitulo="Gestión de empleados y cargos"
				datos={personal}
				columnas={columnasConQR}
				campos={campos}
				valorInicial={valorInicial}
				buscarPor={(row, q) =>
					row.ci.includes(q) ||
					row.nombre.toLowerCase().includes(q.toLowerCase()) ||
					row.apPaterno.toLowerCase().includes(q.toLowerCase())
				}
				onAdd={handleAdd}
				onEdit={handleEdit}
				onDelete={handleDelete}
			/>

			<PersonalDetailDialog
				persona={selectedPersona}
				open={selectedPersona !== null}
				onClose={() => setSelectedPersona(null)}
			/>
		</>
	);
}
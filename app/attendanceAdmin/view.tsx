"use client";

import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { CrudPage } from "@/components/crud-page";
import { ColumnDef } from "@/types/crud";
import { apiFetch } from "@/lib/api";
import {
	Asistencia,
	AsistenciaApi,
	AsistenciaEstado,
	asistenciasIniciales,
	asistenciaValorInicial,
	asistenciaCampos,
	estadoConfig
} from "./types";

const asistenciaColumnas: ColumnDef<Asistencia>[] = [
	{
		key: "ci",
		label: "CI"
	},
	{
		key: "nombre",
		label: "Nombre"
	},
	{
		key: "entrada",
		label: "Entrada"
	},
	{
		key: "salida",
		label: "Salida"
	},
	{
		key: "horasTrabajadas",
		label: "Horas"
	},
	{
		key: "estado",
		label: "Estado",
		render: (row) => (
			<Badge variant={estadoConfig[row.estado].variant}>
				{estadoConfig[row.estado].label}
			</Badge>
		)
	},
	{
		key: "observaciones",
		label: "Observaciones"
	}
];

function formatearFecha(valor: string | null) {
	if (!valor) {
		return "—";
	}

	const fecha = new Date(valor);

	if (Number.isNaN(fecha.getTime())) {
		return valor;
	}

	return fecha.toLocaleString("es-BO", {
		day: "2-digit",
		month: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit"
	});
}

function calcularHoras(entrada: string | null, salida: string | null) {
	if (!entrada || !salida) {
		return "—";
	}

	const fechaEntrada = new Date(entrada);
	const fechaSalida = new Date(salida);

	if (
		Number.isNaN(fechaEntrada.getTime()) ||
		Number.isNaN(fechaSalida.getTime())
	) {
		return "—";
	}

	const diferencia = fechaSalida.getTime() - fechaEntrada.getTime();

	if (diferencia <= 0) {
		return "—";
	}

	const minutosTotales = Math.floor(diferencia / 60000);
	const horas = Math.floor(minutosTotales / 60);
	const minutos = minutosTotales % 60;

	return `${horas}h ${minutos}m`;
}

function obtenerEstado(row: AsistenciaApi): AsistenciaEstado {
	if (row.salida) {
		return "completo";
	}

	if (row.observaciones && row.observaciones.trim().length > 0) {
		return "ausente";
	}

	return "activo";
}

function obtenerNombre(row: AsistenciaApi) {
	const nombreCompleto = [
		row.nombre,
		row.paterno,
		row.materno
	]
		.filter(Boolean)
		.join(" ")
		.trim();

	return nombreCompleto || "Sin nombre";
}

function mapearAsistencia(row: AsistenciaApi): Asistencia {
	return {
		id: row.id,
		ci: row.ci,
		nombre: obtenerNombre(row),
		entrada: formatearFecha(row.entrada),
		salida: formatearFecha(row.salida),
		horasTrabajadas: calcularHoras(row.entrada, row.salida),
		observaciones: row.observaciones || "",
		estado: obtenerEstado(row)
	};
}

export function AttendanceAdminView() {
	const [datos, setDatos] = useState<Asistencia[]>(asistenciasIniciales);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const cargarAsistencias = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await apiFetch<AsistenciaApi[]>("/asistencias");

			setDatos(response.map(mapearAsistencia));
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al cargar asistencias");
		} finally {
			setLoading(false);
		}
	};

	const obtenerId = (idOrRow: number | Asistencia) => {
		if (typeof idOrRow === "number") {
			return idOrRow;
		}

		return idOrRow.id;
	};

	const handleAdd = async (form: Omit<Asistencia, "id">) => {
		try {
			await apiFetch<{ message: string; asistencia: AsistenciaApi }>("/asistencias/entrada", {
				method: "POST",
				body: {
					ci: form.ci,
					observaciones: form.observaciones || null
				}
			});

			if (form.estado === "completo") {
				await apiFetch<{ message: string; asistencia: AsistenciaApi }>("/asistencias/salida", {
					method: "POST",
					body: {
						ci: form.ci,
						observaciones: form.observaciones || null
					}
				});
			}

			await cargarAsistencias();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al registrar asistencia");
		}
	};

	const handleEdit = async (id: number, form: Omit<Asistencia, "id">) => {
		try {
			const asistenciaActual = datos.find((item) => item.id === id);

			if (!asistenciaActual) {
				alert("Asistencia no encontrada");
				return;
			}

			await apiFetch<{ message: string; asistencia: AsistenciaApi }>(`/asistencias/${id}`, {
				method: "PUT",
				body: {
					observaciones: form.observaciones || null,
					estado: form.estado
				}
			});

			await cargarAsistencias();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al actualizar asistencia");
		}
	};

	const handleDelete = async (idOrRow: number | Asistencia) => {
		try {
			const id = obtenerId(idOrRow);

			if (!id || Number.isNaN(Number(id))) {
				alert("No se pudo obtener el ID de la asistencia");
				return;
			}

			const confirmar = window.confirm("¿Seguro que desea eliminar esta asistencia?");

			if (!confirmar) {
				return;
			}

			await apiFetch<{ message: string; asistencia: AsistenciaApi }>(`/asistencias/${id}`, {
				method: "DELETE"
			});

			await cargarAsistencias();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al eliminar asistencia");
		}
	};

	useEffect(() => {
		cargarAsistencias();
	}, []);

	if (loading) {
		return (
			<div className="p-4">
				Cargando asistencias...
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
		<div className="flex flex-col gap-6">
			<div className="flex gap-4">
				{[
					{
						label: "Total registros",
						value: datos.length,
						color: "text-blue-500"
					},
					{
						label: "En turno",
						value: datos.filter((d) => d.estado === "activo").length,
						color: "text-green-500"
					},
					{
						label: "Completado",
						value: datos.filter((d) => d.estado === "completo").length,
						color: "text-slate-400"
					},
					{
						label: "Con observaciones",
						value: datos.filter((d) => d.observaciones.trim().length > 0).length,
						color: "text-amber-500"
					}
				].map((s) => (
					<Card key={s.label} className="flex-1">
						<CardContent className="flex items-center gap-4 p-5">
							<p className={`text-4xl font-bold ${s.color} leading-none`}>
								{s.value}
							</p>
							<p className="text-sm font-medium text-muted-foreground items-center flex gap-1">
								{s.label}
							</p>
						</CardContent>
					</Card>
				))}
			</div>

			<CrudPage<Asistencia>
				titulo="Asistencias del Personal"
				subtitulo="Administre los registros de entrada y salida"
				datos={datos}
				columnas={asistenciaColumnas}
				campos={asistenciaCampos}
				valorInicial={asistenciaValorInicial}
				buscarPor={(row, q) =>
					row.ci.includes(q) ||
					row.nombre.toLowerCase().includes(q.toLowerCase())
				}
				onAdd={handleAdd}
				onEdit={handleEdit}
				onDelete={handleDelete}
			/>
		</div>
	);
}


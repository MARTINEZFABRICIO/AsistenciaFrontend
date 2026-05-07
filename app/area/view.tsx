"use client";

import { useEffect, useState } from "react";
import { CrudPage } from "@/components/crud-page";
import { apiFetch } from "@/lib/api";
import {
	Area,
	AreaApi,
	areasIniciales,
	areaValorInicial,
	areaColumnas,
	areaCampos
} from "./types";

function mapearArea(row: AreaApi): Area {
	return {
		id: row.id,
		nombre: row.nombre_area,
		descripcion: row.descripcion_area || ""
	};
}

export function AreaView() {
	const [datos, setDatos] = useState<Area[]>(areasIniciales);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const cargarAreas = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await apiFetch<AreaApi[]>("/areas");

			setDatos(response.map(mapearArea));
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al cargar áreas");
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async (form: Omit<Area, "id">) => {
		try {
			await apiFetch<AreaApi>("/areas", {
				method: "POST",
				body: {
					nombre_area: form.nombre,
					descripcion_area: form.descripcion
				}
			});

			await cargarAreas();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al crear área");
		}
	};

	const handleEdit = async (id: number, form: Omit<Area, "id">) => {
		try {
			await apiFetch<{ message: string; area: AreaApi }>(`/areas/${id}`, {
				method: "PUT",
				body: {
					nombre_area: form.nombre,
					descripcion_area: form.descripcion
				}
			});

			await cargarAreas();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al editar área");
		}
	};

	const handleDelete = async (id: number) => {
		try {
			const confirmar = window.confirm("¿Seguro que desea eliminar esta área?");

			if (!confirmar) {
				return;
			}

			await apiFetch<{ message: string; area: AreaApi }>(`/areas/${id}`, {
				method: "DELETE"
			});

			await cargarAreas();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al eliminar área");
		}
	};

	useEffect(() => {
		cargarAreas();
	}, []);

	if (loading) {
		return (
			<div className="p-4">
				Cargando áreas...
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
		<CrudPage<Area>
			titulo="Áreas"
			subtitulo="Administre las áreas institucionales"
			datos={datos}
			columnas={areaColumnas}
			campos={areaCampos}
			valorInicial={areaValorInicial}
			buscarPor={(row, q) =>
				row.nombre.toLowerCase().includes(q.toLowerCase()) ||
				row.descripcion.toLowerCase().includes(q.toLowerCase())
			}
			onAdd={handleAdd}
			onEdit={handleEdit}
			onDelete={handleDelete}
		/>
	);
}
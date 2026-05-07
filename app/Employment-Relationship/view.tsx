"use client";

import { useEffect, useState } from "react";
import { CrudPage } from "@/components/crud-page";
import { apiFetch } from "@/lib/api";
import {
	RelacionLaboral,
	RelacionLaboralApi,
	relacionesIniciales,
	relacionValorInicial,
	relacionColumnas,
	relacionCampos
} from "./types";

function mapearRelacion(row: RelacionLaboralApi): RelacionLaboral {
	return {
		id: row.id,
		nombre: row.relacion_laboral,
		descripcion: row.descripcion_relacion_laboral || ""
	};
}

export function RelacionLaboralView() {
	const [relaciones, setRelaciones] = useState<RelacionLaboral[]>(relacionesIniciales);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const cargarRelaciones = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await apiFetch<RelacionLaboralApi[]>("/relaciones-laborales");

			setRelaciones(response.map(mapearRelacion));
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al cargar relaciones laborales");
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async (form: Omit<RelacionLaboral, "id">) => {
		try {
			await apiFetch<{ message: string; relacion: RelacionLaboralApi }>("/relaciones-laborales", {
				method: "POST",
				body: {
					relacion_laboral: form.nombre,
					descripcion_relacion_laboral: form.descripcion
				}
			});

			await cargarRelaciones();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al crear relación laboral");
		}
	};

	const handleEdit = async (id: number, form: Omit<RelacionLaboral, "id">) => {
		try {
			await apiFetch<{ message: string; relacion: RelacionLaboralApi }>(`/relaciones-laborales/${id}`, {
				method: "PUT",
				body: {
					relacion_laboral: form.nombre,
					descripcion_relacion_laboral: form.descripcion
				}
			});

			await cargarRelaciones();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al editar relación laboral");
		}
	};

	const handleDelete = async (id: number) => {
		try {
			const confirmar = window.confirm("¿Seguro que desea eliminar esta relación laboral?");

			if (!confirmar) {
				return;
			}

			await apiFetch<{ message: string; relacion: RelacionLaboralApi }>(`/relaciones-laborales/${id}`, {
				method: "DELETE"
			});

			await cargarRelaciones();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al eliminar relación laboral");
		}
	};

	useEffect(() => {
		cargarRelaciones();
	}, []);

	if (loading) {
		return (
			<div className="p-4">
				Cargando relaciones laborales...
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
		<CrudPage<RelacionLaboral>
			titulo="Relaciones Laborales en TVU"
			subtitulo="Tipos de relación laboral del personal"
			datos={relaciones}
			columnas={relacionColumnas}
			campos={relacionCampos}
			valorInicial={relacionValorInicial}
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
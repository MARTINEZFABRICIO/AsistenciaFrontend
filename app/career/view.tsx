"use client";

import { useEffect, useState } from "react";
import { CrudPage } from "@/components/crud-page";
import { apiFetch } from "@/lib/api";
import {
	Carrera,
	CarreraApi,
	carrerasIniciales,
	carreraValorInicial,
	carreraColumnas,
	carreraCampos
} from "./types";

function mapearCarrera(row: CarreraApi): Carrera {
	return {
		id: row.id,
		titulo: row.nombre_carrera
	};
}

export function CarrerasView() {
	const [carreras, setCarreras] = useState<Carrera[]>(carrerasIniciales);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState("");

	const cargarCarreras = async () => {
		try {
			setLoading(true);
			setError("");

			const response = await apiFetch<CarreraApi[]>("/carreras");

			setCarreras(response.map(mapearCarrera));
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al cargar carreras");
		} finally {
			setLoading(false);
		}
	};

	const handleAdd = async (form: Omit<Carrera, "id">) => {
		try {
			await apiFetch<{ message: string; carrera: CarreraApi }>("/carreras", {
				method: "POST",
				body: {
					nombre_carrera: form.titulo
				}
			});

			await cargarCarreras();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al crear carrera");
		}
	};

	const handleEdit = async (id: number, form: Omit<Carrera, "id">) => {
		try {
			await apiFetch<{ message: string; carrera: CarreraApi }>(`/carreras/${id}`, {
				method: "PUT",
				body: {
					nombre_carrera: form.titulo
				}
			});

			await cargarCarreras();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al editar carrera");
		}
	};

	const handleDelete = async (id: number) => {
		try {
			const confirmar = window.confirm("¿Seguro que desea eliminar esta carrera?");

			if (!confirmar) {
				return;
			}

			await apiFetch<{ message: string; carrera: CarreraApi }>(`/carreras/${id}`, {
				method: "DELETE"
			});

			await cargarCarreras();
		} catch (error) {
			alert(error instanceof Error ? error.message : "Error al eliminar carrera");
		}
	};

	useEffect(() => {
		cargarCarreras();
	}, []);

	if (loading) {
		return (
			<div className="p-4">
				Cargando carreras...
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
		<CrudPage<Carrera>
			titulo="Carreras de TVU"
			subtitulo="Administración de carreras universitarias"
			datos={carreras}
			columnas={carreraColumnas}
			campos={carreraCampos}
			valorInicial={carreraValorInicial}
			buscarPor={(row, q) =>
				row.titulo.toLowerCase().includes(q.toLowerCase())
			}
			onAdd={handleAdd}
			onEdit={handleEdit}
			onDelete={handleDelete}
		/>
	);
}
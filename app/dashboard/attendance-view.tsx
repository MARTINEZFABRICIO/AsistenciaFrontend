"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
	Card,
	CardContent,
	CardHeader,
	CardTitle
} from "@/components/ui/card";
import { apiFetch } from "@/lib/api";

type RegistroEstado = "activo" | "salida" | "pendiente";

type Registro = {
	id: number;
	ci: string;
	nombre: string;
	entrada: string;
	salida: string;
	horasTrabajadas: string;
	obs: string;
	estado: RegistroEstado;
};

type AsistenciaApi = {
	id: number;
	ci: string;
	entrada: string | null;
	salida: string | null;
	hora_dia?: string | null;
	observaciones: string | null;
	created_at?: string | null;
	updated_at?: string | null;
	nombre?: string | null;
	paterno?: string | null;
	materno?: string | null;
};

const estadoConfig: Record<
	RegistroEstado,
	{ label: string; variant: "default" | "secondary" | "outline" }
> = {
	activo: {
		label: "En turno",
		variant: "default"
	},
	salida: {
		label: "Completado",
		variant: "secondary"
	},
	pendiente: {
		label: "Pendiente",
		variant: "outline"
	}
};

type MensajeTipo = "exito" | "error" | "info";

const mensajeEstilo: Record<MensajeTipo, string> = {
	exito: "border-green-200 bg-green-50 text-green-700",
	error: "border-red-200 bg-red-50 text-red-700",
	info: "border-blue-200 bg-blue-50 text-blue-700"
};

function formatearFecha(valor: string | null) {
	if (!valor) {
		return "—";
	}

	const fecha = new Date(valor);

	if (Number.isNaN(fecha.getTime())) {
		return valor;
	}

	return fecha.toLocaleString("es-BO", {
		hour: "2-digit",
		minute: "2-digit",
		day: "2-digit",
		month: "2-digit",
		year: "numeric"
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

function obtenerEstado(row: AsistenciaApi): RegistroEstado {
	if (row.salida) {
		return "salida";
	}

	if (row.observaciones && row.observaciones.trim().length > 0) {
		return "pendiente";
	}

	return "activo";
}

function mapearRegistro(row: AsistenciaApi): Registro {
	return {
		id: row.id,
		ci: row.ci,
		nombre: obtenerNombre(row),
		entrada: formatearFecha(row.entrada),
		salida: formatearFecha(row.salida),
		horasTrabajadas: calcularHoras(row.entrada, row.salida),
		obs: row.observaciones || "",
		estado: obtenerEstado(row)
	};
}

export function AttendanceView() {
	const [carnet, setCarnet] = useState("");
	const [registros, setRegistros] = useState<Registro[]>([]);
	const [mensaje, setMensaje] = useState<{
		tipo: MensajeTipo;
		texto: string;
	} | null>(null);
	const [loading, setLoading] = useState(false);
	const [cargandoTabla, setCargandoTabla] = useState(true);

	const totalRegistros = registros.length;
	const presentes = registros.filter((r) => r.estado === "activo").length;
	const conSalida = registros.filter((r) => r.estado === "salida").length;

	const cargarRegistros = async () => {
		try {
			setCargandoTabla(true);

			const response = await apiFetch<AsistenciaApi[]>("/asistencias");

			setRegistros(response.map(mapearRegistro));
		} catch (error) {
			setMensaje({
				tipo: "error",
				texto: error instanceof Error ? error.message : "Error al cargar asistencias"
			});
		} finally {
			setCargandoTabla(false);
		}
	};

	const limpiarMensaje = () => {
		setTimeout(() => {
			setMensaje(null);
		}, 4000);
	};

	const handleMarcar = async () => {
		const ci = carnet.trim();

		if (!ci) {
			setMensaje({
				tipo: "error",
				texto: "Ingrese su número de carnet."
			});
			return;
		}

		try {
			setLoading(true);

			/*
				Regla:
				Si existe una fila del CI con salida "—", se registra salida.
				Si no existe una fila abierta, se registra una nueva entrada.
				Esto permite varias entradas y salidas en un mismo día.
			*/
			const registroAbierto = registros.find(
				(registro) =>
					registro.ci === ci &&
					registro.salida === "—"
			);

			if (registroAbierto) {
				await apiFetch<{ message: string; asistencia: AsistenciaApi }>("/asistencias/salida", {
					method: "POST",
					body: {
						ci,
						observaciones: registroAbierto.obs || null
					}
				});

				setMensaje({
					tipo: "info",
					texto: `Salida registrada para CI: ${ci}`
				});
			} else {
				await apiFetch<{ message: string; asistencia: AsistenciaApi }>("/asistencias/entrada", {
					method: "POST",
					body: {
						ci,
						observaciones: null
					}
				});

				setMensaje({
					tipo: "exito",
					texto: `Entrada registrada para CI: ${ci}`
				});
			}

			setCarnet("");
			await cargarRegistros();
			limpiarMensaje();
		} catch (error) {
			setMensaje({
				tipo: "error",
				texto: error instanceof Error ? error.message : "Error al registrar asistencia"
			});
			limpiarMensaje();
		} finally {
			setLoading(false);
		}
	};

	useEffect(() => {
		cargarRegistros();
	}, []);

	return (
		<div className="flex flex-col gap-6">
			<div className="flex gap-4">
				{[
					{
						label: "Total registros",
						value: totalRegistros,
						color: "text-blue-500"
					},
					{
						label: "Actualmente en turno",
						value: presentes,
						color: "text-green-500"
					},
					{
						label: "Con salida registrada",
						value: conSalida,
						color: "text-slate-400"
					}
				].map((s) => (
					<Card key={s.label} className="flex-1">
						<CardContent className="flex items-center gap-4 p-5">
							<p className={`text-4xl font-bold ${s.color} leading-none`}>
								{s.value}
							</p>
							<p className="text-sm font-medium text-muted-foreground">
								{s.label}
							</p>
						</CardContent>
					</Card>
				))}
			</div>

			<Card>
				<CardHeader>
					<CardTitle className="text-lg">
						Registrar Asistencia
					</CardTitle>
					<p className="text-sm text-muted-foreground">
						Ingrese su número de carnet para marcar entrada o salida
					</p>
				</CardHeader>

				<CardContent className="flex flex-col gap-3">
					<div className="flex gap-3">
						<Input
							placeholder="Número de Carnet (CI)"
							value={carnet}
							onChange={(e) => setCarnet(e.target.value)}
							onKeyDown={(e) => e.key === "Enter" && handleMarcar()}
							className="flex-1"
						/>

						<Button onClick={handleMarcar} disabled={loading}>
							{loading ? "Registrando..." : "MARCAR"}
						</Button>
					</div>

					{mensaje && (
						<div
							className={`rounded-lg border px-4 py-3 text-sm font-medium ${mensajeEstilo[mensaje.tipo]}`}
						>
							{mensaje.texto}
						</div>
					)}
				</CardContent>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle className="text-lg">
						Registros de Asistencia
					</CardTitle>
				</CardHeader>

				<CardContent className="p-0">
					<div className="overflow-x-auto">
						<table className="w-full text-sm">
							<thead>
								<tr className="border-b bg-muted/50">
									{["CI", "Nombre", "Entrada", "Salida", "Horas", "Estado"].map(
										(h) => (
											<th
												key={h}
												className="px-4 py-3 text-left text-xs font-semibold tracking-wide text-muted-foreground uppercase"
											>
												{h}
											</th>
										)
									)}
								</tr>
							</thead>

							<tbody>
								{cargandoTabla && (
									<tr>
										<td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">
											Cargando registros...
										</td>
									</tr>
								)}

								{!cargandoTabla && registros.length === 0 && (
									<tr>
										<td colSpan={6} className="px-4 py-6 text-center text-muted-foreground">
											No hay registros de asistencia.
										</td>
									</tr>
								)}

								{!cargandoTabla && registros.map((r, i) => (
									<tr
										key={r.id}
										className={`border-b last:border-0 ${r.estado === "activo" ? "bg-green-50/50" : i % 2 === 0 ? "" : "bg-muted/30"}`}
									>
										<td className="px-4 py-3 font-mono text-xs font-semibold">
											{r.ci}
										</td>
										<td className="px-4 py-3">
											{r.nombre}
										</td>
										<td className="px-4 py-3 text-xs whitespace-nowrap">
											{r.entrada}
										</td>
										<td className="px-4 py-3 text-xs whitespace-nowrap text-muted-foreground">
											{r.salida}
										</td>
										<td className="px-4 py-3 text-xs font-semibold">
											{r.horasTrabajadas}
										</td>
										<td className="px-4 py-3">
											<Badge variant={estadoConfig[r.estado].variant}>
												{estadoConfig[r.estado].label}
											</Badge>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</CardContent>
			</Card>
		</div>
	);
}
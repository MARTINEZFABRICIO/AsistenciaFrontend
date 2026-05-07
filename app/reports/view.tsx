"use client";

import { useState } from "react";
import { Search, FileDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
	Card,
	CardContent,
	CardDescription,
	CardHeader,
	CardTitle
} from "@/components/ui/card";
import { apiFetch, apiDownloadFile } from "@/lib/api";
import { ReportePersonal, reporteValorInicial } from "./types";

type ApiResponse = {
	message: string;
	data: ReportePersonal;
};

export function ReportsView() {
	const [form, setForm] = useState(reporteValorInicial);
	const [data, setData] = useState<ReportePersonal | null>(null);
	const [loadingBuscar, setLoadingBuscar] = useState(false);
	const [loadingPdf, setLoadingPdf] = useState(false);
	const [error, setError] = useState("");

	const buscar = async () => {
		try {
			if (!form.ci.trim()) {
				setError("Debe ingresar el CI.");
				return;
			}

			setLoadingBuscar(true);
			setError("");

			const response = await apiFetch<ApiResponse>(`/reportes/vista/${form.ci.trim()}`);
			setData(response.data);
		} catch (error) {
			setData(null);
			setError(error instanceof Error ? error.message : "Error al obtener el reporte.");
		} finally {
			setLoadingBuscar(false);
		}
	};

	const descargarPdf = async () => {
		try {
			if (!form.ci.trim()) {
				setError("Debe ingresar el CI.");
				return;
			}

			setLoadingPdf(true);
			setError("");

			await apiDownloadFile(
				`/reportes/pdf/${form.ci.trim()}`,
				`reporte_${form.ci.trim()}.pdf`
			);
		} catch (error) {
			setError(error instanceof Error ? error.message : "Error al descargar PDF.");
		} finally {
			setLoadingPdf(false);
		}
	};

	const nombreCompleto = data
		? [data.personal.nombre, data.personal.paterno, data.personal.materno]
				.filter(Boolean)
				.join(" ")
		: "";

	return (
		<div className="flex flex-col gap-6">
			<Card>
				<CardHeader>
					<CardTitle>Reporte de Asistencia</CardTitle>
					<CardDescription>
						Ingrese el CI del personal y se mostrará el reporte completo.
					</CardDescription>
				</CardHeader>

				<CardContent>
					<div className="flex flex-col gap-4 md:flex-row">
						<Input
							value={form.ci}
							onChange={(e) => setForm({ ci: e.target.value })}
							placeholder="Ingrese CI"
							className="md:max-w-xs"
						/>

						<div className="flex gap-3">
							<Button type="button" onClick={buscar} disabled={loadingBuscar}>
								<Search className="mr-2 size-4" />
								{loadingBuscar ? "Buscando..." : "Buscar"}
							</Button>

							<Button
								type="button"
								variant="outline"
								onClick={descargarPdf}
								disabled={loadingPdf}
							>
								<FileDown className="mr-2 size-4" />
								{loadingPdf ? "Generando PDF..." : "Descargar PDF"}
							</Button>
						</div>
					</div>

					{error && (
						<div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
							{error}
						</div>
					)}
				</CardContent>
			</Card>

			{data && (
				<Card className="overflow-hidden">

					<CardContent className="p-6">
						<div className="rounded-xl border bg-white p-6 text-slate-800 shadow-sm">
							<h3 className="mb-8 text-center text-4xl font-bold text-blue-500">
								{data.personal.relacion_laboral === "PASANTE"
									? "Asistencias del Pasante"
									: "Asistencias del Personal"}
							</h3>

							<div className="grid grid-cols-1 gap-10 md:grid-cols-2">
								<div className="space-y-4 text-lg">
									<p><span className="font-semibold">Carnet:</span> {data.personal.ci}</p>
									<p><span className="font-semibold">Celular:</span> {data.personal.celular || "—"}</p>
									<p><span className="font-semibold">Fecha de Inicio:</span> {data.personal.fechaini ? new Date(data.personal.fechaini).toLocaleDateString("es-BO") : "—"}</p>
									<p><span className="font-semibold">Gestión:</span> {data.personal.gestion || "—"}</p>
									<p><span className="font-semibold">Área:</span> {data.personal.area || "—"}</p>
								</div>

								<div className="space-y-4 text-lg">
									<p><span className="font-semibold">Nombre:</span> {nombreCompleto || "—"}</p>
									<p><span className="font-semibold">Email:</span> {data.personal.correo || "—"}</p>
									<p><span className="font-semibold">Fecha de Fin:</span> {data.personal.fechafin ? new Date(data.personal.fechafin).toLocaleDateString("es-BO") : "—"}</p>
									<p><span className="font-semibold">Carrera:</span> {data.personal.carrera || "—"}</p>
									<p><span className="font-semibold">Relación Laboral:</span> {data.personal.relacion_laboral || "—"}</p>
								</div>
							</div>
						</div>

						<div className="mt-6 overflow-x-auto rounded-xl border">
							<div className="flex items-center justify-between border-b bg-muted/40 px-5 py-3">
								<h4 className="font-semibold">Horas Trabajadas Acumuladas</h4>
								<span className="text-lg font-bold">{data.totalHorasTexto}</span>
							</div>

							<table className="w-full text-sm">
								<thead className="bg-muted/30">
									<tr>
										<th className="px-4 py-3 text-left">CI</th>
										<th className="px-4 py-3 text-left">ENTRADA</th>
										<th className="px-4 py-3 text-left">SALIDA</th>
										<th className="px-4 py-3 text-left">HORAS TRABAJADAS</th>
										<th className="px-4 py-3 text-left">OBSERVACIONES</th>
									</tr>
								</thead>

								<tbody>
									{data.registros.length === 0 ? (
										<tr>
											<td colSpan={5} className="px-4 py-6 text-center text-muted-foreground">
												No existen registros.
											</td>
										</tr>
									) : (
										data.registros.map((item) => (
											<tr key={item.id} className="border-t">
												<td className="px-4 py-3">{item.ci}</td>
												<td className="px-4 py-3">{item.entrada_formateada}</td>
												<td className="px-4 py-3">{item.salida_formateada}</td>
												<td className="px-4 py-3">{item.horas_trabajadas_texto}</td>
												<td className="px-4 py-3">{item.observaciones || "—"}</td>
											</tr>
										))
									)}
								</tbody>
							</table>
						</div>
					</CardContent>
				</Card>
			)}
		</div>
	);
}
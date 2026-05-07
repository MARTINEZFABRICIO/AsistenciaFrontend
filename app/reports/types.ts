export type ReportePersonal = {
	personal: {
		ci: string;
		nombre: string;
		paterno: string;
		materno: string;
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
	};
	registros: {
		id: number;
		ci: string;
		entrada: string;
		salida: string;
		entrada_formateada: string;
		salida_formateada: string;
		horas_trabajadas_minutos: number;
		horas_trabajadas_texto: string;
		observaciones: string;
	}[];
	totalMinutos: number;
	totalHorasTexto: string;
};

export const reporteValorInicial = {
	ci: ""
};
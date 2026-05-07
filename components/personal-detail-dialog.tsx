"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Download,
  User,
  Briefcase,
  GraduationCap,
  Calendar,
  Phone,
  Mail,
  Clock,
} from "lucide-react"

export type PersonaDetalle = {
  ci: string
  nombre: string
  apPaterno: string
  apMaterno: string
  correo: string
  celular: string
  gestion: string
  sexo: string
  fechaInicio: string
  fechaFin: string
  turno: string
  carrera: string
  area: string
  relacionLaboral: string
  horasAcumuladas: number
}

const turnoColor: Record<string, string> = {
  MAÑANA: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400",
  TARDE: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  NOCHE: "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400",
}

function buildQRData(p: PersonaDetalle): string {
  const lines = [
    `N° DE CARNET: ${p.ci}`,
    `NOMBRES: ${p.nombre}`,
    `APELLIDO PATERNO: ${p.apPaterno}`,
    `APELLIDO MATERNO: ${p.apMaterno}`,
    `FECHA DE INICIO: ${p.fechaInicio}`,
    `FECHA DE CONCLUSIÓN: ${p.fechaFin}`,
    `CARRERA: ${p.carrera}`,
    `ÁREA: ${p.area}`,
    `RELACIÓN LABORAL: ${p.relacionLaboral}`,
    `TURNO: ${p.turno}`,
    `GESTIÓN: ${p.gestion}`,
    `HORAS ACUMULADAS: ${p.horasAcumuladas}`,
  ]
  if (p.horasAcumuladas >= 400) {
    lines.push(`NÚMERO DE PASANTÍAS: ${p.horasAcumuladas < 800 ? "1" : "2"}`)
  } else {
    lines.push(`PASANTÍA: EN CURSO`)
  }
  return lines.join("\n")
}

function qrImageUrl(data: string, size = 200): string {
  return `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(data)}&format=png`
}

function InfoRow({ icon, label, children }: { icon: React.ReactNode; label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2 text-sm py-1 border-b border-border/30 last:border-0">
      <span className="text-muted-foreground shrink-0">{icon}</span>
      <span className="font-semibold text-muted-foreground w-24 shrink-0 text-xs">{label}</span>
      <span className="font-medium text-xs">{children}</span>
    </div>
  )
}

type Props = {
  persona: PersonaDetalle | null
  open: boolean
  onClose: () => void
}

export function PersonalDetailDialog({ persona, open, onClose }: Props) {
  if (!persona) return null

  const qrData = buildQRData(persona)
  const qrUrl = qrImageUrl(qrData, 200)
  const qrUrlHD = qrImageUrl(qrData, 600)

  const pasantiaStatus = persona.horasAcumuladas < 400
    ? "EN CURSO"
    : persona.horasAcumuladas < 800 ? "PASANTÍA 1" : "PASANTÍA 2"

  const descargarQR = () => {
    const a = document.createElement("a")
    a.href = qrUrlHD
    a.download = `QR_${persona.ci}_${persona.apPaterno}.png`
    a.target = "_blank"
    a.click()
  }

  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent className="!max-w-2xl max-h-[92vh] overflow-y-auto p-5">
        <DialogHeader className="pb-2">
          <DialogTitle className="text-base font-bold">
            {persona.nombre} {persona.apPaterno} {persona.apMaterno}
          </DialogTitle>
          <p className="text-xs text-muted-foreground">
            Información completa y código QR de pasantía
          </p>
        </DialogHeader>

        <div className="flex flex-col md:flex-row gap-5">
          {/* Columna izquierda: Info */}
          <div className="flex-1 flex flex-col gap-3 min-w-0">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Datos Personales
            </h3>
            <div className="rounded-lg border bg-card p-3">
              <InfoRow icon={<User className="size-3.5" />} label="CI:">{persona.ci}</InfoRow>
              <InfoRow icon={<User className="size-3.5" />} label="Nombre:">{persona.nombre}</InfoRow>
              <InfoRow icon={<User className="size-3.5" />} label="Ap. Paterno:">{persona.apPaterno}</InfoRow>
              <InfoRow icon={<User className="size-3.5" />} label="Ap. Materno:">{persona.apMaterno}</InfoRow>
              <InfoRow icon={<Mail className="size-3.5" />} label="Correo:">
                <span className="break-all">{persona.correo}</span>
              </InfoRow>
              <InfoRow icon={<Phone className="size-3.5" />} label="Celular:">{persona.celular}</InfoRow>
              <InfoRow icon={<User className="size-3.5" />} label="Sexo:">{persona.sexo}</InfoRow>
            </div>

            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mt-1">
              Datos Laborales
            </h3>
            <div className="rounded-lg border bg-card p-3">
              <InfoRow icon={<GraduationCap className="size-3.5" />} label="Carrera:">{persona.carrera}</InfoRow>
              <InfoRow icon={<Briefcase className="size-3.5" />} label="Área:">{persona.area}</InfoRow>
              <InfoRow icon={<Briefcase className="size-3.5" />} label="Rel. Laboral:">
                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{persona.relacionLaboral}</Badge>
              </InfoRow>
              <InfoRow icon={<Calendar className="size-3.5" />} label="Turno:">
                <span className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold ${turnoColor[persona.turno] ?? ""}`}>
                  {persona.turno}
                </span>
              </InfoRow>
              <InfoRow icon={<Calendar className="size-3.5" />} label="Inicio:">{persona.fechaInicio}</InfoRow>
              <InfoRow icon={<Calendar className="size-3.5" />} label="Fin:">{persona.fechaFin}</InfoRow>
              <InfoRow icon={<Calendar className="size-3.5" />} label="Gestión:">{persona.gestion}</InfoRow>
              <InfoRow icon={<Clock className="size-3.5" />} label="Horas:">
                <span className="font-bold">{persona.horasAcumuladas}h</span>
              </InfoRow>
              <InfoRow icon={<Briefcase className="size-3.5" />} label="Pasantía:">
                <Badge variant={persona.horasAcumuladas >= 400 ? "default" : "outline"} className="text-[10px] px-1.5 py-0">
                  {pasantiaStatus}
                </Badge>
              </InfoRow>
            </div>
          </div>

          {/* Columna derecha: QR */}
          <div className="flex flex-col items-center gap-3 md:w-[220px] shrink-0">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">
              Código QR
            </h3>
            <div className="rounded-xl border bg-white p-3 shadow-sm">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrUrl}
                alt={`QR de ${persona.nombre}`}
                width={200}
                height={200}
                className="rounded"
              />
            </div>
            <p className="text-[10px] text-muted-foreground text-center">
              Escanee para verificar datos
            </p>
            <Button variant="outline" size="sm" className="w-full text-xs" onClick={descargarQR}>
              <Download className="size-3.5 mr-1.5" />
              Descargar QR
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
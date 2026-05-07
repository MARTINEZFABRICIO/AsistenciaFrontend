"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CrudPageProps, FieldDef } from "@/types/crud"
import { Pencil, Trash2, Plus } from "lucide-react"

export function CrudPage<T extends { id: number }>({
  titulo,
  subtitulo,
  columnas,
  campos,
  datos,
  onAdd,
  onEdit,
  onDelete,
  valorInicial,
  buscarPor,
}: CrudPageProps<T>) {
  const [busqueda, setBusqueda] = useState("")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [editItem, setEditItem] = useState<T | null>(null)
  const [form, setForm] = useState<Record<string, string>>(
    Object.fromEntries(Object.keys(valorInicial as object).map(k => [k, (valorInicial as any)[k] ?? ""]))
  )

  const filtrados = buscarPor
    ? datos.filter(row => buscarPor(row, busqueda))
    : datos

  const abrirAdd = () => {
    setEditItem(null)
    setForm(Object.fromEntries(Object.keys(valorInicial as object).map(k => [k, (valorInicial as any)[k] ?? ""])))
    setDialogOpen(true)
  }

  const abrirEdit = (item: T) => {
    setEditItem(item)
    setForm(Object.fromEntries(Object.keys(valorInicial as object).map(k => [k, String((item as any)[k] ?? "")])))
    setDialogOpen(true)
  }

  const guardar = () => {
    if (editItem) {
      onEdit(editItem.id, form as any)
    } else {
      onAdd(form as any)
    }
    setDialogOpen(false)
  }

  const setField = (key: string, value: string) => setForm(p => ({ ...p, [key]: value }))

  const renderField = (field: FieldDef) => {
    const value = form[field.key] ?? ""

    if (field.type === "select" && field.options) {
      return (
        <Select value={value} onValueChange={v => setField(field.key, v)}>
          <SelectTrigger>
            <SelectValue placeholder={field.placeholder ?? `Seleccione ${field.label}`} />
          </SelectTrigger>
          <SelectContent>
            {field.options.map(opt => (
              <SelectItem key={opt} value={opt}>{opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      )
    }

    return (
      <Input
        type={field.type ?? "text"}
        value={value}
        onChange={e => setField(field.key, e.target.value)}
        placeholder={field.placeholder}
        onKeyDown={e => e.key === "Enter" && guardar()}
      />
    )
  }

  return (
    <div className="flex flex-col gap-6">
      {/* Encabezado */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h2 className="text-xl font-bold">{titulo}</h2>
          {subtitulo && <p className="text-sm text-muted-foreground">{subtitulo}</p>}
          <p className="text-sm text-muted-foreground">{filtrados.length} registros</p>
        </div>
        <div className="flex gap-2">
          {buscarPor && (
            <Input
              placeholder="Buscar..."
              value={busqueda}
              onChange={e => setBusqueda(e.target.value)}
              className="w-48"
            />
          )}
          <Button onClick={abrirAdd}>
            <Plus className="size-4 mr-1" />
            Añadir
          </Button>
        </div>
      </div>

      {/* Tabla */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-10">#</TableHead>
                {columnas.map(col => (
                  <TableHead key={String(col.key)}>{col.label}</TableHead>
                ))}
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtrados.map((row, i) => (
                <TableRow key={row.id}>
                  <TableCell className="text-muted-foreground text-xs">{i + 1}</TableCell>
                  {columnas.map(col => (
                    <TableCell key={String(col.key)}>
                      {col.render
                        ? col.render(row)
                        : String((row as any)[col.key] ?? "—")}
                    </TableCell>
                  ))}
                  <TableCell className="text-right">
                    <div className="flex gap-1 justify-end">
                      <Button size="sm" variant="outline" onClick={() => abrirEdit(row)}>
                        <Pencil className="size-3.5" />
                      </Button>
                      <Button size="sm" variant="destructive" onClick={() => setDeleteId(row.id)}>
                        <Trash2 className="size-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
              {filtrados.length === 0 && (
                <TableRow>
                  <TableCell colSpan={columnas.length + 2} className="py-10 text-center text-muted-foreground">
                    No se encontraron registros
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Dialog agregar/editar */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editItem ? `Editar ${titulo}` : `Nuevo registro`}</DialogTitle>
          </DialogHeader>

          <div className="flex flex-col gap-4 py-2">
            {campos.map(field => (
              <div key={field.key} className="flex flex-col gap-1.5">
                <Label htmlFor={field.key}>
                  {field.label}{field.required && " *"}
                </Label>
                {renderField(field)}
              </div>
            ))}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancelar</Button>
            <Button onClick={guardar}>
              {editItem ? "Guardar cambios" : "Añadir"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* AlertDialog eliminar */}
      <AlertDialog open={deleteId !== null} onOpenChange={open => !open && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>¿Eliminar registro?</AlertDialogTitle>
            <AlertDialogDescription>
              Esta acción no se puede deshacer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancelar</AlertDialogCancel>
            <AlertDialogAction
              className="bg-destructive text-white hover:bg-destructive/90"
              onClick={() => { onDelete(deleteId!); setDeleteId(null) }}
            >
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
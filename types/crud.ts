export type ColumnDef<T> = {
    key: keyof T | string
    label: string
    render?: (row: T) => React.ReactNode
}


export type FieldDef = {
    key: string
    label: string
    type?: "text" | "email" | "select" | "date" | "numbre"
    placeholder?: string
    options?: string[]
    required?: boolean
}


export type CrudPageProps<T extends { id: number }> = {
  titulo: string
  subtitulo?: string
  columnas: ColumnDef<T>[]
  campos: FieldDef[]
  datos: T[]
  onAdd: (form: Omit<T, "id">) => void
  onEdit: (id: number, form: Omit<T, "id">) => void
  onDelete: (id: number) => void
  valorInicial: Omit<T, "id">
  buscarPor?: (row: T, query: string) => boolean
}
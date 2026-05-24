import { useState } from 'react'
import { Plus, Trash2, Search } from 'lucide-react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import {
  MOCK_FACULTIES,
  MOCK_GROUPS,
  MOCK_SUBJECTS,
  MOCK_DEPARTMENTS,
} from '@/hooks/useAcademic'

interface Column<T> {
  key: string
  header: string
  render: (item: T) => React.ReactNode
}

function DataTable<T extends { id: number }>({
  columns,
  data,
  onDelete,
  searchQuery,
  onSearchChange,
}: {
  columns: Column<T>[]
  data: T[]
  onDelete?: (id: number) => void
  searchQuery?: string
  onSearchChange?: (q: string) => void
}) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        {onSearchChange && (
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="pl-9 pr-3 py-1.5 border rounded-lg text-sm w-64 bg-white"
            />
          </div>
        )}
      </div>
      <div className="border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b">
              {columns.map((col) => (
                <th key={col.key} className="text-left px-4 py-2.5 text-xs font-medium text-slate-500 uppercase">
                  {col.header}
                </th>
              ))}
              {onDelete && <th className="w-16" />}
            </tr>
          </thead>
          <tbody>
            {data.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (onDelete ? 1 : 0)} className="px-4 py-8 text-center text-sm text-slate-400">
                  No records found
                </td>
              </tr>
            ) : (
              data.map((item) => (
                <tr key={item.id} className="border-b last:border-0 hover:bg-slate-50 transition-colors">
                  {columns.map((col) => (
                    <td key={col.key} className="px-4 py-3">{col.render(item)}</td>
                  ))}
                  {onDelete && (
                    <td className="px-4 py-3">
                      <button
                        onClick={() => onDelete(item.id)}
                        className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition"
                      >
                        <Trash2 size={14} />
                      </button>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

interface FormField {
  key: string
  label: string
  type: 'text' | 'select'
  placeholder?: string
  options?: { value: string | number; label: string }[]
  required?: boolean
}

function AddDialog({
  open,
  onOpenChange,
  title,
  fields,
  onSubmit,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: string
  fields: FormField[]
  onSubmit: (values: Record<string, string>) => void
}) {
  const [values, setValues] = useState<Record<string, string>>({})

  function handleSubmit() {
    onSubmit(values)
    setValues({})
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4">
          {fields.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-500 mb-1">{field.label}</label>
              {field.type === 'select' ? (
                <select
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                  className="w-full border rounded-lg px-3 py-2 text-sm bg-white"
                >
                  <option value="">Select {field.label}...</option>
                  {field.options?.map((opt) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                  ))}
                </select>
              ) : (
                <input
                  type="text"
                  value={values[field.key] ?? ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.key]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="w-full border rounded-lg px-3 py-2 text-sm"
                />
              )}
            </div>
          ))}
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button onClick={handleSubmit}>Create</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}

// --- Faculty Tab ---

const facultyColumns: Column<(typeof MOCK_FACULTIES)[0]>[] = [
  { key: 'name', header: 'Name', render: (f) => <span className="font-medium">{f.name}</span> },
  { key: 'code', header: 'Code', render: (f) => <Badge variant="outline">{f.code}</Badge> },
  {
    key: 'departments',
    header: 'Departments',
    render: (f) => (
      <div className="flex gap-1 flex-wrap">
        {f.departments?.map((d) => (
          <Badge key={d.id} variant="secondary" className="text-xs">{d.name}</Badge>
        ))}
      </div>
    ),
  },
]

function FacultyTab() {
  const [data, setData] = useState(MOCK_FACULTIES)
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = data.filter((f) =>
    f.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleDelete(id: number) {
    setData((prev) => prev.filter((f) => f.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">{data.length} faculties</p>
        <Button size="sm" onClick={() => setDialogOpen(true)}>
          <Plus size={14} className="mr-1" /> Add Faculty
        </Button>
      </div>
      <DataTable
        columns={facultyColumns}
        data={filtered}
        onDelete={handleDelete}
        searchQuery={search}
        onSearchChange={setSearch}
      />
      <AddDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Add Faculty"
        fields={[
          { key: 'name', label: 'Faculty Name', type: 'text', placeholder: 'e.g. Engineering Faculty' },
          { key: 'code', label: 'Code', type: 'text', placeholder: 'e.g. ENG' },
        ]}
        onSubmit={(values) => {
          setData((prev) => [
            ...prev,
            { id: Date.now(), name: values.name, code: values.code, departments: [] },
          ])
        }}
      />
    </div>
  )
}

// --- Groups Tab ---

const groupColumns: Column<(typeof MOCK_GROUPS)[0]>[] = [
  { key: 'name', header: 'Name', render: (g) => <span className="font-medium">{g.name}</span> },
  { key: 'department', header: 'Department', render: (g) => {
    const dept = MOCK_DEPARTMENTS.find((d) => d.id === g.department)
    return <span className="text-slate-600">{dept?.name ?? '—'}</span>
  }},
  { key: 'year_of_study', header: 'Year', render: (g) => <Badge variant="outline">{g.year_of_study}</Badge> },
  { key: 'semester', header: 'Semester', render: (g) => <Badge variant="secondary">{g.semester}</Badge> },
]

function GroupTab() {
  const [data, setData] = useState(MOCK_GROUPS)
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = data.filter((g) =>
    g.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleDelete(id: number) {
    setData((prev) => prev.filter((g) => g.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">{data.length} groups</p>
        <Button size="sm" onClick={() => setDialogOpen(true)}>
          <Plus size={14} className="mr-1" /> Add Group
        </Button>
      </div>
      <DataTable
        columns={groupColumns}
        data={filtered}
        onDelete={handleDelete}
        searchQuery={search}
        onSearchChange={setSearch}
      />
      <AddDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Add Group"
        fields={[
          { key: 'name', label: 'Group Name', type: 'text', placeholder: 'e.g. SE-2025' },
          {
            key: 'department',
            label: 'Department',
            type: 'select',
            options: MOCK_DEPARTMENTS.map((d) => ({ value: d.id, label: d.name })),
          },
        ]}
        onSubmit={(values) => {
          setData((prev) => [
            ...prev,
            {
              id: Date.now(),
              name: values.name,
              department: Number(values.department),
              semester: 1,
              year_of_study: 1,
            },
          ])
        }}
      />
    </div>
  )
}

// --- Subjects Tab ---

const subjectColumns: Column<(typeof MOCK_SUBJECTS)[0]>[] = [
  { key: 'name', header: 'Name', render: (s) => <span className="font-medium">{s.name}</span> },
  { key: 'code', header: 'Code', render: (s) => <Badge variant="outline">{s.code}</Badge> },
  { key: 'department', header: 'Department', render: (s) => {
    const dept = MOCK_DEPARTMENTS.find((d) => d.id === s.department)
    return <span className="text-slate-600">{dept?.name ?? '—'}</span>
  }},
]

function SubjectTab() {
  const [data, setData] = useState(MOCK_SUBJECTS)
  const [search, setSearch] = useState('')
  const [dialogOpen, setDialogOpen] = useState(false)

  const filtered = data.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  )

  function handleDelete(id: number) {
    setData((prev) => prev.filter((s) => s.id !== id))
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-slate-500">{data.length} subjects</p>
        <Button size="sm" onClick={() => setDialogOpen(true)}>
          <Plus size={14} className="mr-1" /> Add Subject
        </Button>
      </div>
      <DataTable
        columns={subjectColumns}
        data={filtered}
        onDelete={handleDelete}
        searchQuery={search}
        onSearchChange={setSearch}
      />
      <AddDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Add Subject"
        fields={[
          { key: 'name', label: 'Subject Name', type: 'text', placeholder: 'e.g. Data Structures' },
          { key: 'code', label: 'Code', type: 'text', placeholder: 'e.g. DS201' },
          {
            key: 'department',
            label: 'Department',
            type: 'select',
            options: MOCK_DEPARTMENTS.map((d) => ({ value: d.id, label: d.name })),
          },
        ]}
        onSubmit={(values) => {
          setData((prev) => [
            ...prev,
            {
              id: Date.now(),
              name: values.name,
              code: values.code,
              department: Number(values.department),
            },
          ])
        }}
      />
    </div>
  )
}

// --- Main Page ---

export function AcademicPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold tracking-tight">Academic Management</h2>
      </div>

      <Card className="p-4">
        <Tabs defaultValue="faculties">
          <TabsList className="mb-4">
            <TabsTrigger value="faculties">Faculties</TabsTrigger>
            <TabsTrigger value="groups">Groups</TabsTrigger>
            <TabsTrigger value="subjects">Subjects</TabsTrigger>
          </TabsList>

          <TabsContent value="faculties">
            <FacultyTab />
          </TabsContent>
          <TabsContent value="groups">
            <GroupTab />
          </TabsContent>
          <TabsContent value="subjects">
            <SubjectTab />
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  )
}

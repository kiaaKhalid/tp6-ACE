"use client"

import { useState } from "react"
import { StudentList } from "@/components/student-list"
import { StudentForm } from "@/components/student-form"

export default function Home() {
  const [showForm, setShowForm] = useState(false)
  const [editingStudentId, setEditingStudentId] = useState<number | undefined>()

  const handleAddClick = () => {
    setEditingStudentId(undefined)
    setShowForm(true)
  }

  const handleEditClick = (studentId: number) => {
    setEditingStudentId(studentId)
    setShowForm(true)
  }

  const handleFormSuccess = () => {
    setShowForm(false)
    setEditingStudentId(undefined)
  }

  const handleFormCancel = () => {
    setShowForm(false)
    setEditingStudentId(undefined)
  }

  return (
    <main className="min-h-screen bg-background p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <div>
          <h1 className="text-4xl font-bold tracking-tight">Student Management</h1>
          <p className="mt-2 text-muted-foreground">Manage your student database with ease</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <StudentList onAdd={handleAddClick} onEdit={handleEditClick} />
          </div>

          {showForm && (
            <div>
              <StudentForm studentId={editingStudentId} onSuccess={handleFormSuccess} onCancel={handleFormCancel} />
            </div>
          )}
        </div>
      </div>
    </main>
  )
}

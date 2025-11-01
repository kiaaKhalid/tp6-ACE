"use client"

import { useState, useCallback } from "react"
import { apiClient, type Student } from "@/lib/api-client"

export function useStudents() {
  const [students, setStudents] = useState<Student[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [pagination, setPagination] = useState({
    page: 0,
    size: 10,
    totalPages: 0,
    totalElements: 0,
  })

  const fetchStudents = useCallback(async (page = 0, size = 10) => {
    setLoading(true)
    setError(null)
    try {
      const data = await apiClient.getStudents(page, size)
      setStudents(data._embedded?.students || [])
      if (data.page) {
        setPagination({
          page: data.page.number,
          size: data.page.size,
          totalPages: data.page.totalPages,
          totalElements: data.page.totalElements,
        })
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setLoading(false)
    }
  }, [])

  const addStudent = useCallback(async (student: Omit<Student, "id">) => {
    try {
      const newStudent = await apiClient.createStudent(student)
      setStudents((prev) => [newStudent, ...prev])
      return newStudent
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to create student")
      throw err
    }
  }, [])

  const updateStudent = useCallback(async (id: number, student: Partial<Student>) => {
    try {
      const updated = await apiClient.updateStudent(id, student)
      setStudents((prev) => prev.map((s) => (s.id === id ? updated : s)))
      return updated
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to update student")
      throw err
    }
  }, [])

  const removeStudent = useCallback(async (id: number) => {
    try {
      await apiClient.deleteStudent(id)
      setStudents((prev) => prev.filter((s) => s.id !== id))
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to delete student")
      throw err
    }
  }, [])

  return {
    students,
    loading,
    error,
    pagination,
    fetchStudents,
    addStudent,
    updateStudent,
    removeStudent,
  }
}

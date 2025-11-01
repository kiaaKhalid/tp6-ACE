const API_BASE_URL = "http://localhost:8080"

export interface Student {
  id: number
  firstName: string
  lastName: string
  email: string
  phone?: string
  enrollmentDate?: string
}

export interface StudentResponse {
  _embedded?: {
    students: Student[]
  }
  page?: {
    size: number
    totalElements: number
    totalPages: number
    number: number
  }
}

export const apiClient = {
  async getStudents(page = 0, size = 10) {
    const response = await fetch(`${API_BASE_URL}/students?page=${page}&size=${size}`, {
      headers: {
        Accept: "application/hal+json",
      },
    })
    if (!response.ok) throw new Error("Failed to fetch students")
    return response.json() as Promise<StudentResponse>
  },

  async getStudent(id: number) {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      headers: {
        Accept: "application/hal+json",
      },
    })
    if (!response.ok) throw new Error("Failed to fetch student")
    return response.json() as Promise<Student>
  },

  async createStudent(student: Omit<Student, "id">) {
    const response = await fetch(`${API_BASE_URL}/students`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    })
    if (!response.ok) throw new Error("Failed to create student")
    return response.json() as Promise<Student>
  },

  async updateStudent(id: number, student: Partial<Student>) {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(student),
    })
    if (!response.ok) throw new Error("Failed to update student")
    return response.json() as Promise<Student>
  },

  async deleteStudent(id: number) {
    const response = await fetch(`${API_BASE_URL}/students/${id}`, {
      method: "DELETE",
    })
    if (!response.ok) throw new Error("Failed to delete student")
  },
}

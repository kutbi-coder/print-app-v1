/**
 * Employees Data Store
 */
import { defineStore } from 'pinia'
import { v4 as uuidv4 } from 'uuid'
import { computed, ref } from 'vue'

interface EmployeesData {
  id: string
  name: string
  surname: string
  phone: string
  email: string
  role: string
  company_since: Date
  department: string
  shift: string
  isLoggedId: boolean
  private: {
    address: {
      country: string
      zipCode: number
      city: string
      street: string
      number: string
    }
    steuerklasse: number
    fuehrerschein: []
  }
  any: []
}

export const handleEmployees = defineStore('employees', {
  state: (): EmployeesData => {
    return {
      id: '',
      name: '',
      surname: '',
      phone: '',
      email: '',
      role: '',
      company_since: new Date('1.1.1970'),
      department: '',
      shift: '',
      isLoggedId: false,
      private: {
        address: {
          country: '',
          zipCode: 0,
          city: '',
          street: '',
          number: '',
        },
        steuerklasse: 3,
        fuehrerschein: [],
      },
      any: [],
    }
  },
  getters: {
    getEmployeeId: (state: any) => state.id,
    getEmployeeName: (state: any) => state.name,
  },
  actions: {
    setEmployee(EmployeesData: any) {
      this.$state = EmployeesData
    },
  },
})

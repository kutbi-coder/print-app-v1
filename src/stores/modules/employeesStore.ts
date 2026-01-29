/**
 * Employees Data Store
 */
import { defineStore } from 'pinia';
import { v4 as uuidv4 } from 'uuid';
import { computed, ref } from 'vue';

interface EmployeesData {
    id: string;
    name: string;
    surname: string;
    phone: string;
    email: string;
    role: string;
    company_since: Date;
    department: string;
    shift: string;
    isLoggedId: boolean;
    private: {
        address: {
            country: string;
            zipCode: number;
            city: string;
            street: string;
            number: string;
        };
        steuerklasse: number;
        fuehrerschein: [];
    };
    any: [];
}

export const useEmployeesStore = defineStore('employees', {
    state: () => {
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
            mitarbeiter: [],
            loading: false,
            activeId: '',
        };
    },
    getters: {
        getEmployeeIds(state: any) {
            return this.$state.mitarbeiter.filter((emp: any) => emp.isLoggedId);
        },
        getEmployeeFavs(state: any) {
            return this.$state.mitarbeiter.filter((emp: any) => emp.favs);
        },
    },
    actions: {
        addNewEmployee(EmployeesData: any) {
            this.$state = EmployeesData;
        },
        async getEmployees() {
            this.loading = true;
            const res = await fetch('http://localhost:3000/mitarbeiter');
            const data = await res.json();

            this.mitarbeiter = data;
            this.loading = false;
        },
        setActiveId(id: string) {
            const obj: any = this.$state.mitarbeiter.find(
                (o: any) => o.id === id,
            );

            obj.isLoggedId = !obj.isLoggedId;
            this.$state.isLoggedId = true;
            return obj; //this.$state.activeId;
        },
        getEmployeeById(id: string): string {
            const o: any = this.$state.mitarbeiter.find(
                (o: any) => o.id === id,
            );
            return o;
        },
    },
});

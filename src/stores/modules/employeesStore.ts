/**
 * Employees Data Store
 */
import { defineStore } from 'pinia';

export const useEmployeesStore = defineStore('employees', {
    state: () => ({
        mitarbeiter: [],
        loading: false,
        activeId: '',
        favsCount: 0,
    }),
    getters: {
        getEmployeeIds(state: any) {
            return state.mitarbeiter.filter((emp: any) => emp.isLoggedId);
        },
        getEmployeeFavs(state: any) {
            return state.mitarbeiter.filter((emp: any) => emp.favs);
        },
        favCount(state: any) {
            return (this.favsCount = state.mitarbeiter.reduce(
                (p: number, c: any) => {
                    return c.favs ? p + 1 : p;
                },
                0,
            ));
        },
        totalCount(state: any) {
            return state.mitarbeiter.length;
        },
    },
    actions: {
        async fetchEmployees() {
            this.loading = true;
            const res = await fetch('http://localhost:3000/mitarbeiter');
            this.mitarbeiter = await res.json();

            //this.mitarbeiter = data;
            this.loading = false;
        },
        async addNewEmployee(mitarbeiter: any) {
            console.clear();
            console.table(mitarbeiter);
            this.$state.mitarbeiter.push(mitarbeiter);
            console.table(this.$state.mitarbeiter);
            /**/
            const res: any = await fetch('http://localhost:3000/mitarbeiter', {
                method: 'POST',
                body: JSON.stringify(mitarbeiter),
                headers: {'Content-Type': 'application/json'},
            });

            if (res.error) {
                console.error('An --> ERROR occured! <--', res.error);
            }
        },
        async deleteEmployee(id: string) {
            console.log(id, this.$state.mitarbeiter);

            this.$state.mitarbeiter = this.$state.mitarbeiter.filter(
                (t: any) => {
                    return t.id !== id;
                },
            );

            const res: any = await fetch(
                'http://localhost:3000/mitarbeiter/' + id,
                {
                    method: 'DELETE',
                    body: JSON.stringify(this.$state.mitarbeiter),
                    headers: {'Content-Type': 'application/json'},
                },
            );
            /**/
            if (res.error) {
                console.error('An --> ERROR occured! <--', res.error);
            }
        },
        async toggleFav(id: string) {
            const favEmp = this.mitarbeiter.find((t: any) => t.id === id);
            favEmp.favs = !favEmp.favs;
            console.log(favEmp);
            /**/
            const res: any = await fetch(
                'http://localhost:3000/mitarbeiter/' + id,
                {
                    method: 'PATCH',
                    body: JSON.stringify({favs: favEmp.favs}),
                    headers: {'Content-Type': 'application/json'},
                },
            );

            if (res.error) {
                console.error('An --> ERROR occured! <--', res.error);
            }

            return 0;
        },
        setActiveId(state: any, id: string) {
            const obj: any = state.mitarbeiter.find((o: any) => o.id === id);

            obj.isLoggedId = !obj.isLoggedId;
            this.$state.isLoggedId = true;
            return obj; //this.$state.activeId;
        },
        getEmployeeById(state: any, id: string): string {
            const o: any = state.mitarbeiter.find((o: any) => o.id === id);
            return o;
        },
    },
});

<script lang="ts">
import {ref, computed, onMounted} from 'vue';
import {HEADING, WARNING, INFO} from '../assets/js/.config.js';
import EmployeesDetails from '../components/employees/EmployeesDetails.vue';
import {useEmployeesStore} from '../stores/modules/employeesStore.js';
import EmployeeForm from '../components/employees/EmployeeForm.vue';

export default {
    components: {EmployeesDetails, EmployeeForm},
    setup() {
        const employeesStore = useEmployeesStore();
        employeesStore.getEmployees();
        const emps: any = ref([
            {id: '001', name: 'Joshi', position: 'CEO'},
            {id: '002', name: 'Susi', position: 'Vice-President'},
        ]);
        const filter = ref('all');

        return {employeesStore, emps, filter};
    },
    data() {
        return {
            mitarbeiter: [],
            loading: !this.loading,
            active: false,
        };
    },
    methods: {
        selectEmployee(event) {
            console.clear();
            let id = event.currentTarget.id;
            console.info('selectEmployee ...', id);
        },
    },
    mounted() {
        console.log('%cEmployeesView mounted ...', HEADING);
        //this.emps.push(this.mitarbeiter);
        console.log('Mitarbeiter(emps):', this.emps);
    },
};
</script>

<template>
    <!-- HEADER -->
    <header>
        <h1>Employees - Mitarbeiterliste</h1>
        <h2>Unsere Mitarbeiter</h2>
        <h3>Wir freuen Uns Ihnen helfen zu können</h3>
        <p>call: 911 oder für Deutsche: 110</p>
    </header>
    <!-- MAIN -->
    <main class="space-y-8 my-5">
        <nav class="inline-flex">
            <button
                class="bg-gray-300 hover:bg-red-400 text-red-800 font-bold py-2 px-4 rounded-l"
                @click="filter = 'all'"
                :class="filter === 'all' ? 'active' : 'notActive'"
            >
                Alle Mitarbeiter
            </button>
            <button
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4"
                @click="filter = 'favs'"
                :class="filter === 'favs' ? 'loading' : 'notActive'"
            >
                Aktive Mitarbeiter (favs, loggedIn)
            </button>
            <button
                class="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-2 px-4 rounded-r"
                @click="filter = 'newEmployee'"
                :class="filter === 'newEmployee' ? 'newEmployee' : 'notActive'"
            >
                Neuen Mitarbeiter anlegen
            </button>
        </nav>

        <!-- Add New Employee Form -->
        <div class="" v-if="filter === 'newEmployee'">
            <EmployeeForm />
        </div>
        <!-- All Employees-->
        <div class="my-3" v-if="filter === 'all'">
            <p>Anzahl der Mitarbeiter ist: {{ employeesStore.totalCount }}</p>
            <div
                v-for="mitarbeiter in employeesStore.mitarbeiter"
                class="bg-blue-100 p-2 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-400 my-5"
                @click=""
                :id="mitarbeiter.id"
            >
                <EmployeesDetails :mitarbeiter="mitarbeiter" :emps />
            </div>
        </div>
        <!-- Favorite Employee -->
        <div class="" v-if="filter === 'favs'">
            <p>Anzahl der Mitarbeiter ist: {{ employeesStore.favCount }}</p>
            <div
                v-for="mitarbeiter in employeesStore.getEmployeeFavs"
                class="bg-green-100 p-2 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-400 my-5"
                @click=""
                :id="`${mitarbeiter['id']}`"
            >
                <EmployeesDetails :mitarbeiter="mitarbeiter" :emps />
            </div>
        </div>
    </main>
</template>

<style scoped>
section {
    margin: 2.25rem 0 !important;
}

section:first-child {
    background-color: aliceblue;
    padding: 0.25rem !important;
    border: 1.25px solid crimson;
}
section:nth-child(n + 2) {
    background-color: aliceblue;
    padding: 0.25rem !important;
    border: 2.25px dotted darkblue;
}
img {
    margin: auto;
}
.logged,
.loading {
    background-color: darkgoldenrod !important;
}

.active {
    background-color: green;
    color: white;
}
.notActive {
    background-color: black;
    color: white;
}

.notActive:hover {
    background-color: crimson;
    color: white;
}

.newEmployee {
    background-color: aliceblue;
    color: crimson;
}
</style>

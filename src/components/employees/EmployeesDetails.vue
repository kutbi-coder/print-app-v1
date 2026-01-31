<template>
    <section class="grid grid-cols-2 md:grid-cols-2 gap-6">
        <div>
            <h2>Ihr Mitarbeiter ist ...</h2>
            <p class="text-sm font-medium text-gray-500">Name</p>
            <p class="text-2xl font-bold text-gray-900">
                {{ mitarbeiter.name }} {{ mitarbeiter.surname }}
            </p>
            <p class="text-sm font-medium text-gray-500">
                Telefon:
                <span class="text-1xl font-bold text-gray-900">{{
                    mitarbeiter.phone
                }}</span>
            </p>
            <p class="text-sm font-medium text-gray-500">
                Email:
                <span class="text-1xl font-bold text-gray-900">{{
                    mitarbeiter.email
                }}</span>
            </p>
        </div>
        <div class="flex">
            <img
                :src="mitarbeiter.image"
                alt="Bild von Mitarbeiter 1"
                width="90"
                height="auto"
            />
            <div class="icons" data-role="icons">
                <i
                    class="material-icons block m-1 p-2 hover:text-red-700"
                    @click="employeeStore.deleteEmployee(mitarbeiter.id)"
                    >delete</i
                >
                <i
                    class="material-icons block m-1 p-2 hover:text-green-400"
                    :class="{active: mitarbeiter.favs}"
                    @click="employeeStore.toggleFav(mitarbeiter.id)"
                    >favorite</i
                >
            </div>
        </div>
    </section>
</template>

<script lang="js">
import {ref, computed, defineProps} from 'vue';
import {HEADING, WARNING, INFO} from '../../assets/js/.config.js';
import {useEmployeesStore} from '../../stores/modules/employeesStore.js';

export default {
    props: ['mitarbeiter', 'emps', 'filter'],
    computed: {
        getEmps() {
            //console.info('getEmps(props):', this.emps);
            return this.emps;
        },
    },
    setup() {
        const employeeStore = useEmployeesStore();
        return {employeeStore};
    },
    data() {
        return {
            emp: {
                id: 'buero-001',
                arr: {},
                loading: [],
                active: false,
                employees: [],
            },
        };
    },
    methods: {},
    mounted() {
        console.log('%cEmployeeDetails mounted ...', HEADING);
        this.employees = this.getEmps;
        // Computed properties - comes from parent component
        /*console.log(
            this.getEmps[0].id,
            this.getEmps[0].name,
            this.getEmps[0].position,
            this.employees,
        );*/
    },
    updated() {
        console.info('%cUpdated EmployeesDetails ...', INFO);
    },
};
</script>

<style scoped>
img {
    margin: 0.25rem;
}
[data-role='icons'] {
    margin: 2rem 3rem;
    padding: 0.5rem;
    color: darkorange;
}
[data-role='icons'] i {
    margin-left: 0.5rem;
    font-size: 24pt;
}
.active {
    background-color: rgba(100, 100, 100, 0.5);
    border-radius: 11px;
    color: crimson;
}
</style>

<!--


-->

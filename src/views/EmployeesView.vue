<script setup lang="ts">
import {ref, computed, onMounted} from 'vue';
import {handleEmployees} from '../stores/modules/employeesStore';
import employeesData from '../../data/employees.json';

const props = defineProps({
    imgURL: String,
});
const imgURL = computed(() => new URL(`@/assets/images/${props.imgURL}.jpg`));
const imageUrl = new URL(
    '/src/assets/images/Avatar_Michael.png',
    import.meta.url,
).href;

//const employeesStore: any = handleEmployees();

const employee_xy = employeesData[0];
const employee_fuat = employeesData[1];
const employee_tahsin = employeesData[2];
const employee_hakan = employeesData[3];

onMounted(() => {
    //console.clear();
    console.log('employees mounted ...');
});

const setIDandImage = () => {
    employee_fuat.image = imageUrl;
    employee_tahsin.image = new URL(
        '/src/assets/images/young-men-with-beart.jpg',
        import.meta.url,
    ).href;
    employee_hakan.image = new URL(
        '/src/assets/images/Avatar-Mustach.jpg',
        import.meta.url,
    ).href;
    employee_xy.image = new URL(
        '/src/assets/images/Avatar-Anonym.png',
        import.meta.url,
    ).href;
};

function selectEmployee(event: any) {
    console.clear();
    console.info('selectEmployee ...', event.currentTarget.id);
    let obj = employeesData.find((o) => o.id === event.currentTarget.id);
    console.table(obj);
    // Need some process:
    //employeesStore.setEmployee(obj);
    //console.log(employeesStore.getEmployeeId, employeesStore.getEmployeeName);
}

/**** */
setIDandImage();

console.log(employeesData);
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
        <!-- Employee/Mitarbeiter 1 -->
        <section class="" @click="selectEmployee" id="buero-001">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-role="">
                <div
                    class="col-span bg-red-100 p-2 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-400"
                >
                    <p class="text-sm font-medium text-gray-500">Name</p>
                    <p class="text-2xl font-bold text-gray-900">
                        {{ employee_fuat.name }} {{ employee_fuat.surname }}
                    </p>
                    <p class="text-1xl font-bold text-red-700">
                        {{ employee_fuat.role }}
                    </p>
                    <p>ID: {{ employee_fuat.id }}</p>
                    <p>Mitarbeiter seit: {{ employee_fuat.company_since }}</p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Führerschein
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.private.fuehrerschein }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Steueerklasse
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.private.steuerklasse }}
                    </p>
                </div>
                <!-- Position -->
                <div
                    class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-400"
                >
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Position/Rolle
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.role }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Telefon
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.phone }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Mobil/Handy
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.mobile }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Email
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_fuat.email }}
                    </p>
                </div>
                <!-- Image -->
                <div
                    class="bg-white p-3 rounded-xl shadow-sm border dorder-gray-100 border-l-4 border-l-green-400"
                >
                    <p class="text-sm font-medium text-gray-500 uppercase">
                        {{ employee_fuat.name }}
                    </p>
                    <img
                        :src="employee_fuat.image"
                        alt="Bild von Mitarbeiter 1"
                        width="120"
                        height="auto"
                    />
                    <p class="text-1xl font-bold text-red-700">Private Data</p>
                    <ul class="text-1xl font-bold text-red-700">
                        <li
                            v-for="(item, index) in employee_fuat.private
                                .address"
                        >
                            <span class="text-gray-400 uppercase"
                                >{{ index }}:</span
                            >
                            {{ item }}
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Employee/Mitarbeiter 2 -->
        <section class="" @click="selectEmployee" id="buero-002">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-role="">
                <div
                    class="col-span bg-blue-100 p-6 rounded-xl shadow-sm border border-gray-100"
                >
                    <p class="text-sm font-medium text-gray-500">Mitarbeiter</p>
                    <p class="text-3xl font-bold text-gray-900">
                        {{ employee_tahsin.name }} {{ employee_tahsin.surname }}
                    </p>
                    <p class="text-1xl font-bold text-red-700">
                        {{ employee_tahsin.role }}
                    </p>
                    <p>ID: {{ employee_tahsin.id }}</p>
                </div>
                <!-- Position/Rolle -->
                <div
                    class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-400"
                >
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Position
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_tahsin.role }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Telefon
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_tahsin.phone }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Mobil/Handy
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_tahsin.mobile }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Email
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_tahsin.email }}
                    </p>
                </div>
                <!-- Bild/Avatar -->
                <div
                    class="bg-white p-3 rounded-xl shadow-sm border dorder-gray-100 border-l-4 border-l-green-400"
                >
                    <p class="text-sm font-medium text-gray-500 uppercase">
                        Bild/Avatar
                    </p>
                    <img
                        :src="employee_tahsin.image"
                        alt=""
                        width="90"
                        height="auto"
                    />
                    <ul class="text-1xl font-bold text-red-700">
                        <li
                            v-for="(item, index) in employee_tahsin.private
                                .address"
                        >
                            <span class="text-gray-400 uppercase"
                                >{{ index }}:</span
                            >
                            {{ item }}
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Employee/Mitarbeiter 3 -->
        <section class="" @click="selectEmployee" id="druck-003">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-role="">
                <div
                    class="col-span bg-orange-100 p-6 rounded-xl shadow-sm border border-gray-100"
                >
                    <p class="text-sm font-medium text-gray-500">Mitarbeiter</p>
                    <p class="text-3xl font-bold text-gray-900">
                        {{ employee_hakan.name }} {{ employee_hakan.surname }}
                    </p>
                    <p class="text-1xl font-bold text-red-700">
                        {{ employee_hakan.role }}
                    </p>
                    <p>ID: {{ employee_hakan.id }}</p>
                </div>
                <!-- Position/Rolle -->
                <div
                    class="bg-white p-3 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-400"
                >
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Position
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_hakan.role }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Telefon
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_hakan.phone }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Mobil/Handy
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_hakan.mobile }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Email
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_hakan.email }}
                    </p>
                </div>
                <!-- Bild/Avatar -->
                <div
                    class="bg-white p-6 rounded-xl shadow-sm border dorder-gray-100 border-l-4 border-l-green-400"
                >
                    <p class="text-sm font-medium text-gray-500 uppercase">
                        Bild/Avatar
                    </p>
                    <img
                        :src="employee_hakan.image"
                        alt=""
                        width="60"
                        height="60"
                    />
                    <ul class="text-1xl font-bold text-red-700">
                        <li
                            v-for="(item, index) in employee_hakan.private
                                .address"
                            :key="index"
                        >
                            <span class="text-gray-400 uppercase"
                                >{{ index }}:</span
                            >
                            {{ item }}
                        </li>
                    </ul>
                </div>
            </div>
        </section>

        <!-- Employee/Mitarbeiter Unbenannt XY -->
        <section class="" @click="selectEmployee" id="buero-100">
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6" data-role="">
                <div
                    class="col-span bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-red-400"
                >
                    <p class="text-sm font-medium text-gray-400 uppercase">
                        Name
                    </p>
                    <p class="text-2xl font-bold text-gray-900">
                        {{ employee_xy.name }} {{ employee_xy.surname }}
                    </p>
                    <p class="text-1xl font-bold text-red-700">
                        {{ employee_xy.role }}
                    </p>
                    <p>
                        <span class="text-gray-400 uppercase">ID:</span>
                        {{ employee_xy.id }}
                    </p>
                    <p>
                        <span class="text-gray-400 uppercase"
                            >Mitarbeiter seit:</span
                        >
                        {{ employee_xy.company_since }}
                    </p>
                </div>
                <!-- Position -->
                <div
                    class="bg-white p-6 rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-yellow-400"
                >
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Position/Rolle
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_xy.role }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Telefon
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_xy.phone }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Mobil/Handy
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_xy.mobile }}
                    </p>
                    <p class="text-sm fint-medium text-gray-500 uppercase">
                        Email
                    </p>
                    <p class="text-1xl font-bold text-gray-900">
                        {{ employee_xy.email }}
                    </p>
                </div>
                <!-- Bild/Avatar -->
                <div
                    class="bg-yellow-300 p-2 rounded-xl shadow-sm border dorder-gray-100 border-l-4 border-l-green-400"
                >
                    <p class="text-sm font-medium text-gray-500 uppercase">
                        Bild/Avatar
                    </p>
                    <img
                        :src="employee_xy.image"
                        alt=""
                        width="90"
                        height="auto"
                    />
                    <ul class="text-1xl font-bold text-red-700">
                        <li
                            v-for="(item, index) in employee_xy.private.address"
                            :key="index"
                        >
                            <span class="text-gray-400 uppercase"
                                >{{ index }}:</span
                            >
                            {{ item }}
                        </li>
                    </ul>
                </div>
            </div>
        </section>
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
</style>

<!--
/*
const employeeData = {
  id: '',
  name: '',
  surname: '',
  phone: '',
  email: '',
  role: '',
  image: '',
  createdAt: '',
  isLoggedId: false,
  private: [
    {
      address: '',
      zipCode: 0,
      city: '',
      street: '',
      number: '',
    },
  ],
  store: [],
}
*/
-->

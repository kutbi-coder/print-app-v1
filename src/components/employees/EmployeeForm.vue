<template>
    <form class="grid grid-cols-2" @submit.prevent="handleSubmit">
        <div class="col-span-2 flex flex-nowrap -mx-3 mb-3">
            <!-- newEmployeeName | Surname | Role  -->
            <div class="w-full px-3 m-6 md:mb-0">
                <!-- newEmployeeName -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="name"
                    >Vorname:
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="name"
                        id="name"
                        placeholder="Hans"
                        v-model="newEmployeeName"
                    />
                    <p class="text-1xl text-red-300">
                        Vorname: {{ newEmployeeName }}
                    </p>
                </label>
                <!-- newEmployeeSurname -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="surname"
                    >Nachname:
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="surname"
                        id="surname"
                        placeholder="Wurst"
                        v-model="newEmployeeSurname"
                    />
                    <p class="text-1xl text-red-300">
                        Nachname: {{ newEmployeeSurname }}
                    </p>
                </label>
                <!-- newEmployeeRole -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="role"
                    >Position:
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="role"
                        id="role"
                        placeholder="Rolle/Position"
                        v-model="newEmployeeRole"
                    />
                    <p class="text-1xl text-red-300">
                        Rolle:{{ newEmployeeRole }} - Your id will be
                        {{ newEmployeeId }}
                    </p>
                </label>
            </div>
            <!-- newEmployeePhone | Whatsup or Mobile | Telefon | Email  -->
            <div class="w-full px-3 m-6 md:mb-0">
                <!-- newEmployeeWhatsup/Mobile -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="whatsup"
                    >WhatsupNummer/Mobile
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="whatsup"
                        id="whatsup"
                        placeholder="0156 - 12 34 45"
                        v-model="newEmployeeWhatsup"
                    />
                    <p class="text-1xl text-red-300">
                        WhatsupNumber/Mobile: {{ newEmployeeWhatsup }}
                    </p>
                </label>
                <!-- newEmployeeTelefon -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="telefon"
                    >Telefon:
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="telefon"
                        id="telefon"
                        placeholder="030 - 391 34 56"
                        v-model="newEmployeeTelefon"
                    />
                    <p class="text-1xl text-red-300">
                        Telefon:{{ newEmployeeTelefon }}
                    </p>
                </label>
                <!-- newEmployeeEmail -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="email"
                    >Email:
                    <input
                        class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="email"
                        name="email"
                        id="email"
                        placeholder="mitarbeitername@duruprint.de"
                        v-model="newEmployeeEmail"
                    />
                    <p class="text-1xl text-red-300">
                        Email: {{ newEmployeeEmail }}
                    </p>
                </label>
            </div>
            <!-- newEmployeePrivateData | City | ZipCode etc.  -->
            <div class="w-full px-3 m-6 md:mb-0">
                <!-- newEmployeeCity -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="whatsup"
                    >City/Stadt
                    <input
                        class="appearance-none block w-48 bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="text"
                        name="whatsup"
                        id="whatsup"
                        placeholder="0156 - 12 34 45"
                        v-model="newEmployeeCity"
                    />
                    <p class="text-1xl text-red-300">
                        City/Stadt: {{ newEmployeeCity }}
                    </p>
                </label>
                <!-- newEmployeeZipCode -->
                <label
                    class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                    for="zip"
                    >zipCode:
                    <input
                        class="appearance-none block w-24 bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                        type="number"
                        name="zip"
                        id="zip"
                        placeholder="13355"
                        v-model="newEmployeeZipCode"
                    />
                    <p class="text-1xl text-red-300">
                        PLZ: {{ newEmployeeZipCode }}
                    </p>
                </label>
                <!-- Straße und Hausnr.-->
                <div class="inline-flex max-w-sm min-w-[200px] gap-3">
                    <!-- newEmployeeStreet -->
                    <label
                        class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                        for="street"
                        >Street:
                        <input
                            class="appearance-none block w-full bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                            type="street"
                            name="street"
                            id="street"
                            placeholder="Turmstr."
                            v-model="newEmployeeStreet"
                        />
                        <p class="text-1xl text-red-300">
                            Street: {{ newEmployeeStreet }}
                        </p>
                    </label>
                    <!-- newEmployeeNumber -->
                    <label
                        class="block uppercase tracking-wide text-gray-700 text-xs font-bold mb-2"
                        for="number"
                        >Hausnr.:
                        <input
                            class="appearance-none block w-20 bg-gray-200 text-gray-700 border border-red-500 rounded py-3 px-4 mb-3 leading-tight focus:outline-none focus:bg-white"
                            type="text"
                            name="number"
                            id="number"
                            placeholder="142a"
                            v-model="newEmployeeNumber"
                        />
                        <p class="text-1xl text-red-300">
                            PLZ: {{ newEmployeeNumber }}
                        </p>
                    </label>
                </div>
            </div>
        </div>
        <!-- Buttons | Gender (Options)-->
        <div class="grid grid-cols-3 w-full px-3">
            <!-- Gender -->
            <div class="col-span w-full px-3 m-3">
                <h2 class="text-1xl text-red-500 my-1">Geschlecht/Gender</h2>
                <div class="inline-flex items-center mx-3">
                    <label
                        class="relative flex items-center cursor-pointer"
                        for="men"
                    >
                        <input
                            name="gender"
                            type="radio"
                            class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                            id="men"
                        />
                        <span
                            class="absolute bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                        </span>
                    </label>
                    <label
                        class="ml-2 text-slate-600 cursor-pointer text-sm"
                        for="men"
                        >Men</label
                    >
                </div>

                <div class="inline-flex items-center mx-3">
                    <label
                        class="relative flex items-center cursor-pointer"
                        for="female"
                    >
                        <input
                            name="gender"
                            type="radio"
                            class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                            id="female"
                            checked=""
                        />
                        <span
                            class="absolute bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                        </span>
                    </label>
                    <label
                        class="ml-2 text-slate-600 cursor-pointer text-sm"
                        for="female"
                        >Female</label
                    >
                </div>

                <div class="inline-flex items-center mx-3">
                    <label
                        class="relative flex items-center cursor-pointer"
                        for="divers"
                    >
                        <input
                            name="gender"
                            type="radio"
                            class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-300 checked:border-slate-400 transition-all"
                            id="divers"
                            checked=""
                        />
                        <span
                            class="absolute bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        >
                        </span>
                    </label>
                    <label
                        class="ml-2 text-slate-600 cursor-pointer text-sm"
                        for="divers"
                        >Divers</label
                    >
                </div>
            </div>
            <!-- Buttons -->
            <div class="col-span-2 w-full px-3 m-3">
                <button
                    class="bg-slate-500 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-full m-3"
                >
                    Abbrechen
                </button>
                <button
                    class="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-full m-3"
                >
                    Hinzufügen
                </button>
            </div>
        </div>
    </form>
</template>

<script>
import {reactive, ref} from 'vue';
import {useEmployeesStore} from '../../stores/modules/employeesStore';

export default {
    props: [],
    setup() {
        const EmployeesStore = useEmployeesStore();
        const newEmployeeName = ref('');
        const newEmployeeSurname = ref('');
        const newEmployeeRole = ref('');
        const newEmployeeId = ref('_' + Math.floor(Math.random() * 100));
        const newEmployeeWhatsup = ref('');
        const newEmployeeTelefon = ref('');
        const newEmployeeEmail = ref('');
        const defaultImgPathMen = '../src/assets/images/man-avatar.png';
        const defaultImgPathWomen = '../src/assets/images/man-avatar.png';
        const newEmployeeCity = ref('');
        const newEmployeeZipCode = ref('');
        const newEmployeeStreet = ref('');
        const newEmployeeNumber = ref('');
        const newEmployeeGender = ref('men');

        const handleSubmit = () => {
            console.clear();
            const empData = {
                name: newEmployeeName.value,
                surname: newEmployeeSurname.value,
                role: newEmployeeRole.value,
                id: newEmployeeRole.value + newEmployeeId.value,
                email: newEmployeeEmail.value,
                phone: newEmployeeTelefon.value,
                mobile: newEmployeeWhatsup.value,
                image: defaultImgPathMen,
                isLogged: true,
                favs: false,
                company_since: new Date().toISOString().slice(0, 10),
                private: {
                    address: {
                        country: 'Germany',
                        zipCode: newEmployeeZipCode.value,
                        city: newEmployeeCity.value,
                        street: newEmployeeStreet.value,
                        number: newEmployeeNumber.value,
                    },
                },
            };
            console.info('handleSubmit ...');
            if (newEmployeeName.value.length > 0) {
                console.table('newEmp:', empData);
                EmployeesStore.addNewEmployee(empData);
            }
            newEmployeeName.value = '';
            newEmployeeSurname.value = '';
            newEmployeeRole.value = '';
            newEmployeeId.value = '';
            newEmployeeEmail.value = '';
            newEmployeeTelefon.value = '';
            newEmployeeWhatsup.value = '';
        };

        return {
            EmployeesStore,
            newEmployeeName,
            newEmployeeSurname,
            newEmployeeRole,
            newEmployeeId,
            newEmployeeWhatsup,
            newEmployeeTelefon,
            newEmployeeEmail,
            defaultImgPathMen,
            newEmployeeCity,
            newEmployeeZipCode,
            newEmployeeGender,
            newEmployeeStreet,
            newEmployeeNumber,
            handleSubmit,
        };
    },
    data() {
        return {
            name: '',
            surname: '',
            role: '',
            id: Math.floor(Math.random() * 100),
            isLogged: false,
            isFavs: false,
        };
    },
};
</script>

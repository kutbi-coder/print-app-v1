<template>
    <!-- Section-Part -->
    <section @mouseout="handleProductFalzenHeftenData">
        <!-- Falzen (radio) -->
        <div class="my-5 mx-2 text-gray-400">
            <h2 class="text-2xl text-green-500 my-2">Falzen</h2>
            <div class="col-span-2 flex w-full gap-5">
                <!--  -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.falzen"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.falzen"
                            name="falzen"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-slate-300 cursor-pointer text-1xl hover:text-green-500"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Heften (radio) -->
        <div class="my-5 mx-2 text-gray-400">
            <h2 class="text-2xl text-green-500 my-2">Heften</h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- Ringbindung, Rückstichheftung, Klebebindung -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.heften"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.heften"
                            name="heften"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Sonstiges (checkboxes) -->
        <div class="my-5 mx-2 text-gray-400">
            <h2 class="text-2xl text-green-500 my-2">Sonstiges</h2>
            <div class="col-span-2 flex w-full gap-5">
                <div
                    class="inline-flex items-center"
                    v-for="item in props.sonstiges"
                >
                    <label class="flex items-center cursor-pointer relative">
                        <input
                            type="checkbox"
                            class="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                            :id="item"
                            :value="item"
                            v-model="data.sonstiges"
                        />
                        <span
                            class="absolute text-white opacity-0 peer-checked:opacity-100 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                class="h-3.5 w-3.5"
                                viewBox="0 0 20 20"
                                fill="currentColor"
                                stroke="currentColor"
                                stroke-width="1"
                            >
                                <path
                                    fill-rule="evenodd"
                                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                    clip-rule="evenodd"
                                ></path>
                            </svg>
                        </span>
                    </label>
                    <label class="mx-3 text-base hover:text-green-400">{{
                        item
                    }}</label>
                </div>
            </div>
        </div>
        <!-- Nummerierung (radio) -->
        <div class="my-5 mx-2 text-gray-400 hover:text-red-400">
            <h2 class="text-2xl text-green-500 my-2">Nummerierung</h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- ohne, fortlaufend, 0001 ..., individuell -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.nummerierung"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.nummerierung"
                            name="nummerierung"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                        for="{{ item }}"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Hardcover (radio) -->
        <div class="my-5 mx-2 text-gray-400 hover:text-red-400">
            <h2 class="text-2xl text-green-500 my-2">Hardcover</h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- Digitaldruckfolie, Leinen(sww, color) -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="value in props.hardcover"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ value }}"
                    >
                        <input
                            type="radio"
                            :value="value"
                            v-model="data.hardcover"
                            name="hardcover"
                            :id="value"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                    >
                        {{ value }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Schrauben (radio)-->
        <div class="my-5 mx-2 text-gray-400 hover:text-red-400">
            <h2 class="text-2xl text-green-500 my-2">Schrauben</h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- Gold, Silber und Schwarz -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.schrauben"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.schrauben"
                            name="schrauben"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                        for="{{ item }}"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Metallecken (radio) -->
        <div class="my-5 mx-2 text-gray-400 hover:text-red-400">
            <h2 class="text-2xl text-green-500 my-2 hover:text-red-400">
                Metallecken
            </h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- Gold, Silber und Schwaz -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.metallecken"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.metallecken"
                            name="metallecken"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                        for="{{ item }}"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
        <!-- Eckenabrunden (radio) -->
        <div class="my-5 mx-2 text-gray-400 hover:text-red-400">
            <h2 class="text-2xl text-green-500 my-2 hover:text-red-400">
                Ecken abrunden
            </h2>
            <div class="col-span-2 flex w-full gap-5">
                <!-- klein, mittel, groß -->
                <div
                    class="inline-flex items-center text-red-500 text-base"
                    v-for="item in props.eckenAbrunden"
                >
                    <label
                        class="peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        for="{{ item }}"
                    >
                        <input
                            type="radio"
                            :value="item"
                            v-model="data.eckenAbrunden"
                            name="eckenAbrunden"
                            :id="item"
                            class="peer h-5 w-5 cursor-pointer rounded-full border border-slate-200 bg-slate-100 checked:border-slate-300 transition-all"
                        />
                        <span
                            class="bg-slate-800 w-3 h-3 rounded-full opacity-0 peer-checked:opacity-100 transition-opacity duration-200 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
                        ></span>
                    </label>
                    <label
                        class="ml-2 text-blue-300 cursor-pointer text-1xl hover:text-red-400"
                        for="{{ item }}"
                    >
                        {{ item }}
                    </label>
                </div>
            </div>
        </div>
    </section>
</template>

<script setup lang="ts">
import {reactive, ref, onMounted, onUpdated} from 'vue';
import {
    MOUNTED,
    UPDATED,
    ERROR,
    HEADING,
    INFO,
    SUCCESS,
    WARNING,
    CHILD_VIEW,
} from '../../assets/js/.config.js';
const emit = defineEmits(['updateVerarbeitungsData']);

const props = ref({
    falzen: ['Einbruchfalz', 'Wickelfalz', 'Zickzackfalz', 'Fensterfalz'],
    heften: ['Ringbindung', 'Rückstichbindung', 'Klebebindung'],
    sonstiges: ['Nuten', 'Perforieren', 'Lochen', 'Blockleimung'],
    nummerierung: ['ohne', 'fortlaufend', '0001 - ...', 'Individuell'],
    hardcover: ['Digitaldruckfolie', 'Leinen - Schwarz', 'Leinen - Color'],
    schrauben: ['Gold', 'Silber', 'Schwarz'],
    metallecken: ['Gold', 'Silber', 'Schwarz'],
    eckenAbrunden: ['klein', 'mittel', 'groß'],
});

const data = reactive({
    falzen: 'Einbruchfalz',
    heften: 'Ringbindung',
    sonstiges: [],
    nummerierung: 'ohne',
    hardcover: 'Digitaldruckfolie',
    schrauben: 'Gold',
    metallecken: 'Gold',
    eckenAbrunden: 'klein',
});

onMounted(() => {
    //console.info('%cFalzenVeredeln ... onMounted', MOUNTED);
});

onUpdated(() => {
    //console.clear();
    //console.info('%cFalzen ... onUpdated: ', UPDATED);
    //console.info(data);
});

const handleProductFalzenHeftenData = () => {
    //console.clear();
    /* OrderStore is also empty not added to OrderStore (form);
     */
    //console.info('%chandleProductFalzenHeftenData: ', CHILD_VIEW);
    emit('updateVerarbeitungsData', data);
};
</script>

<style scoped></style>

<!-- Script-Part -->
<script setup>
import {reactive, ref, onMounted, onUpdated} from 'vue';
import {
    MOUNTED,
    UPDATED,
    ERROR,
    HEADING,
    INFO,
    SUCCESS,
    WARNING,
} from '../../assets/js/.config.js';
//import {useOrderStore} from '../../stores/modules/orderStore';

//const orderVorstufeData = useOrderStore();
const emit = defineEmits(['updateVorstufeData']);
const props = ref({
    layout: ['Neu erstellen', 'Kundenwunsch', 'Nachdruck', 'mit Änderungen'],
    musteransicht: ['Alles', 'per Mail', "What's up", 'vor Ort'],
    layouttermin: new Date().toLocaleDateString('de-DE'),
    liefertermin: '',
    preisstaffelung: {
        Preisstaffel_A: {key: 'Staffelpreis A', value: 100, stk: 250},
        Preisstaffel_B: {key: 'Staffelpreis B', value: 250, stk: 500},
        Preisstaffel_C: {key: 'Staffelpreis C', value: 500, stk: 1000},
    },
});

const vorstufeData = reactive({
    layout: '',
    layouttermin: '',
    liefertermin: '',
    druck: '',
    preisstaffelung: {
        Preisstaffel_A: {key: 'Staffelpreis A', value: 100, stk: 250},
        Preisstaffel_B: {key: 'Staffelpreis B', value: 250, stk: 500},
        Preisstaffel_C: {key: 'Staffelpreis C', value: 500, stk: 1000},
    },
    stueckzahl: 1000,
    produktpreis: 9.99,
    musteransicht: [],
});

var musteransichtViewAll = true;

onMounted(() => {
    /**/
    //console.info('%cProductVorstufeComp ... onMounted', MOUNTED, vorstufeData);
});

onUpdated(() => {
    //console.clear();
    //console.info('%cProductVorstufeComp ... onUpdated: ', UPDATED);
    //console.table(vorstufeData);
});

/** Vorstufe Layouttermin & Liefertermin
 * werden gesetzt.
 * Emitted @updateVorstufeData
 */
const handleProductVorstufeData = () => {
    //console.clear();
    //console.info('%chandleProductProductVorstufeData: ', INFO, vorstufeData);
    vorstufeData.layouttermin = new Date().toLocaleDateString('en-CA');
    vorstufeData.liefertermin = setDate(14).toLocaleDateString('en-CA');
    emit('updateVorstufeData', vorstufeData);
    //console.table(vorstufeData);
};
/** setDate()
 * Ermitteln des zu setzenden Datums
 * @param days
 */
const setDate = (days) => {
    let today = new Date();
    let liefertermin = new Date();
    liefertermin.setDate(today.getDate() + days);

    return liefertermin;
};
// Handling Musteransicht-Data & Styles(hidden, checked)
const handleMusteransichtView = (eve) => {
    //console.clear();
    const el = document.getElementById('Alles');
    /*
    console.info(
        '%chandleMusteransichView -> Alles',
        INFO,
        vorstufeData.musteransicht,
    );
    */
    if (eve.target.value === 'Alles') {
        el.style.display = 'none';
        el.parentElement.style.color = 'crimson';
        el.parentElement.style.fontSize = '16pt';
        console.log('%cAlles', INFO, vorstufeData.musteransicht, eve.target);
        const arr = ['per Mail', "What's up", 'vor Ort'];
        vorstufeData.musteransicht = [];
        vorstufeData.musteransicht.push(...arr);
    } else {
        musteransichtViewAll = true;
        el.style.display = 'block';
        el.parentElement.style.color = 'darkblue';
        el.parentElement.style.fontSize = '11pt';
        const index = vorstufeData.musteransicht.indexOf('Alles');
        if (index > -1) {
            vorstufeData.musteransicht.splice(index, 1);
            el.checked = false;
            vorstufeData.musteransicht.push(eve.target.value);
        }
        /*
        console.info('Alle anderen Elemente ...');
        console.log(
            '%cNicht Alles',
            ERROR,
            vorstufeData.musteransicht,
            eve.target.value,
        );
        */
    }
};
/**
 *
 */
const handlePreisstaffelung = (item) => {
    /*
    console.info(
        '%chandlePreisstaffelung',
        INFO,
        vorstufeData.preisstaffelung,
        item,
    );
    */
    switch (item.key) {
        case 'Staffelpreis A':
            vorstufeData.preisstaffelung.Preisstaffel_A.value = item.value;
            console.log(
                item.key + ' : ' + item.value,
                vorstufeData.preisstaffelung.Preisstaffel_A.value,
            );

            break;
        case 'Staffelpreis B':
            vorstufeData.preisstaffelung.Preisstaffel_B.value = item.value;

            console.log(
                item.key + ' : ' + item.value,
                vorstufeData.preisstaffelung.Preisstaffel_B.value,
            );
            break;
        case 'Staffelpreis C':
            vorstufeData.preisstaffelung.Preisstaffel_C.value = item.value;

            console.log(
                item.key + ' : ' + item.value,
                vorstufeData.preisstaffelung.Preisstaffel_C.value,
            );
            break;
    }
};
</script>
<!-- Template-Part -->
<template>
    <section
        class="grid grid-cols-3 gap-6"
        @mouseout="handleProductVorstufeData"
    >
        <!-- Produktvorstufe Beschreibung -->
        <div class="col-span-1 text-gray-500">
            <h2 class="text-2xl text-red-500">Produktvorstufe</h2>
            <ul>
                <li>
                    Layout: Neu erstellen, Kundenwunsch,Nachdruck, mit Änderung
                </li>
                <li>Datei hochladen</li>
                <li>
                    Anzeige: Summe, Mehrwertsteuer, Gesamt- und Restbetrag,
                    Anzahlung
                </li>
                <li>Musteransicht: per Mail, per WhatsApp, vor Ort</li>
                <li>Liefertermin</li>
                <li>Druck: Digital, Offset, ONL</li>
                <li>
                    Preisstaffelung: Staffelpreis A, - B, -C - Stückzahl und
                    Produktpreis
                </li>
                <li>Freihandskizze</li>
                <li>Notizfeld</li>
            </ul>
        </div>
        <!-- Layout | Liefertermin | Musteransicht -->
        <div class="inline-block">
            <h2 class="text-2xl text-green-500">Layout</h2>
            <div class="grid grid-cols-2 my-3">
                <label
                    >Neu erstellen:
                    <input
                        type="radio"
                        value="Neu erstellen"
                        v-model="vorstufeData.layout"
                        name="layout"
                        checked="checked"
                /></label>
                <label
                    >Kundenwunsch:
                    <input
                        type="radio"
                        value="Nach kundenwunsch"
                        v-model="vorstufeData.layout"
                        name="layout"
                /></label>
                <label
                    >Nachdruck:
                    <input
                        type="radio"
                        value="Nachdruck"
                        v-model="vorstufeData.layout"
                        name="layout"
                /></label>
                <label
                    >mit Änderungen:
                    <input
                        type="radio"
                        value="Mit Änderungen"
                        v-model="vorstufeData.layout"
                        name="layout"
                /></label>
            </div>
            <hr />
            <!-- Layout- & Liefertermin -->
            <div class="grid my-3">
                <h2 class="text-2xl text-green-500">Layouttermin</h2>
                <div>
                    <input
                        type="date"
                        class="border border-l-red-900 border-r-red-900"
                        placeholder="12.12.2026"
                        id="layouttermin"
                        name="layouttermin"
                        v-model="vorstufeData.layouttermin"
                        pattern="\d{2}.\d{2}.\d{4}"
                    />
                </div>
                <h2 class="text-2xl text-green-500">Liefertermin</h2>
                <div>
                    <input
                        type="date"
                        class="border border-l-red-900 border-r-red-900"
                        placeholder="12.12.2026"
                        v-model="vorstufeData.liefertermin"
                        id="liefertermin"
                        name="liefertermin"
                    />
                </div>
            </div>
            <hr />
            <!-- Musteransicht -->
            <div class="inline-block grid-cols-2 my-3">
                <h2 class="text-2xl text-green-500">Musteransicht</h2>
                <!-- Musteransicht: Label & Input -->
                <div class="grid grid-cols-2">
                    <div
                        class="flex w-20 my-1 mx-3 p-1"
                        v-for="item in props.musteransicht"
                    >
                        <label
                            class="items-center cursor-pointer relative"
                            v-if="musteransichtViewAll"
                            >{{ item }}

                            <input
                                type="checkbox"
                                class="peer h-5 w-5 cursor-pointer transition-all rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
                                :value="item"
                                :id="item"
                                v-model="vorstufeData.musteransicht"
                                :name="item"
                                @input="handleMusteransichtView"
                            />
                        </label>
                    </div>
                </div>
            </div>
        </div>

        <!-- (3. Grid) Druck | Preistaffelung | Stückzahl | Produktpreis -->
        <div class="inline-block">
            <!-- Druck -->
            <h2 class="text-2xl text-green-500">Druck</h2>
            <div class="grid grid-cols-3 my-3">
                <label
                    >Digital:
                    <input
                        type="radio"
                        value="digital"
                        v-model="vorstufeData.druck"
                        name="print"
                        checked="checked"
                /></label>
                <label
                    >Offset:
                    <input
                        type="radio"
                        value="offset"
                        v-model="vorstufeData.druck"
                        name="print"
                /></label>
                <label
                    >ONL:
                    <input
                        type="radio"
                        value="online"
                        v-model="vorstufeData.druck"
                        name="print"
                /></label>
            </div>
            <hr />
            <!-- Preisstaffelung -->
            <div class="w-full my-3">
                <h2 class="text-2xl text-green-500">Preistaffelung in €</h2>
                <label
                    v-for="item in props.preisstaffelung"
                    key="index"
                    class="text-blue-700"
                    >{{ item.key }} <br />
                    <input
                        type="number"
                        step="0.01"
                        v-model="item.value"
                        class="bg-yellow-100 text-red-500 w-25"
                        :placeholder="`${item.value}`"
                        :id="item.key"
                        :name="item.key"
                        @input="handlePreisstaffelung(item)"
                    />
                    €</label
                >
            </div>
            <!-- Stückzahl -->
            <div class="w-full text-blue-700">
                <h3>Stückzahl:</h3>
                <label>
                    <input
                        type="number"
                        name="amount"
                        class="bg-yellow-100 text-red-500 w-25"
                        placeholder="1000"
                        v-model="vorstufeData.stueckzahl"
                    />
                    Stk.</label
                >
            </div>
            <!-- Produktpreis -->
            <div class="w-full text-blue-700">
                <h3>Produktpreis:</h3>
                <label
                    ><input
                        type="number"
                        name="product_price"
                        class="bg-yellow-100 text-red-500 w-25"
                        placeholder="9.99"
                        v-model="vorstufeData.produktpreis"
                        step="0.001"
                    />
                    €</label
                >
            </div>
        </div>
    </section>
</template>
<!-- Scoped-Style-Part -->
<style scoped>
section {
    padding: 0.5rem;
    border: 1.25px dashed crimson;
}
label {
    display: block;
    min-width: 120px;
    min-width: 140px;
}
input[type='radio'][name='layout'] {
    display: block;
    position: relative;
    top: 0;
    left: 10px;
}
/** Input type date */
/*
Source - https://stackoverflow.com/a/59225076
Posted by user7219771, modified by community. See post 'Timeline' for change history
Retrieved 2026-04-02, License - CC BY-SA 4.0
*/

input[type='date']::-webkit-datetime-edit,
input[type='date']::-webkit-inner-spin-button,
input[type='date']::-webkit-clear-button {
    color: #fff;
    position: relative;
}

input[type='date']::-webkit-datetime-edit-year-field {
    position: absolute !important;
    border-left: 1px solid #8c8c8c;
    padding: 2px;
    color: #000;
    left: 56px;
}

input[type='date']::-webkit-datetime-edit-month-field {
    position: absolute !important;
    border-left: 1px solid #8c8c8c;
    padding: 2px;
    color: #000;
    left: 26px;
}

input[type='date']::-webkit-datetime-edit-day-field {
    position: absolute !important;
    color: #000;
    padding: 2px;
    left: 4px;
}
</style>

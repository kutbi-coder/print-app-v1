<!-- Script-Part-Beegin -->
<script setup>
import {useOrderStore} from '../../stores/modules/orderStore';
import {
    reactive,
    ref,
    computed,
    defineProps,
    inject,
    onMounted,
    onUpdated,
    onUnmounted,
} from 'vue';
import {
    HEADING,
    INFO,
    MOUNTED,
    MAIN_VIEW,
    CHILD_VIEW,
} from '../../assets/js/.config.js';

const emit = defineEmits(['updateProductArtData', 'resetProduktAuswahl']);

//const productArtData = ref({});

const orderStore = useOrderStore();
var form = reactive({
    productType: '',
    productPages: '',
    productMaterial: '',
    productGrammatur: '',
    productFormat: '',
});

const type = reactive([
    'Artikel',
    'Auftragsblöcke',
    'Bonuskarten',
    'Briefbogen',
    'Briefumschlaege',
    'Broschuere',
    'Digitaldruck',
    'Durchschreibesaetze',
    'Einladungskarten',
    'Eintrittskarten',
    'Etiketten',
    'Etiketten Rolle',
    'Falzflyer',
    'Flyer',
    'Kalender',
    'Katalog',
    'Klappkarten',
    'Layout',
    'Layouterstellung',
    'Mappen',
    'Notizbloecke',
    'Plakate',
    'Postkarten',
    'PVC Plane',
    'Roll-up',
    'Schild',
    'Schneidereikarten',
    'Speisekarten',
    'Stempel',
    'Terminkarten',
    'Visitenkarten',
    'Weinachtskarten',
    'Individuell',
]);
const pages = reactive(['25', '50', '100', '200', '250', '500', 'Individuell']);
const format = reactive([
    'DIN A7',
    'DIN A6',
    'DIN A5',
    'DIN A4',
    'DIN A3',
    'DIN A2',
    'DIN A1',
    'DIN A0',
    'Individuell',
]);
const material = reactive([
    'preprint',
    'offsetpapier',
    'condat',
    'lonajet',
    'invercote',
    'chromokarton',
    'haftpapier',
    'sd_papier_2fach',
    'sd_papier_3fach',
    'sd_papier_4fach',
    'individuell',
]);
const grammatur = reactive([
    '80g',
    '90g',
    '100g',
    '120g',
    '135g',
    '160g',
    '170g',
    '200g',
    '250g',
    '300g',
    'individuell',
]);

//const resetData = inject('resetProductArtData');

onMounted(() => {
    //console.info('%cProductArtComp ... onMounted: ', MOUNTED, form);
    setTimeout(() => {
        resetProductArtData();
    }, 3000);
});

onUpdated(() => {
    //console.log('updated: ');
});

onUnmounted(() => {
    //return ();
});

const handleProductArtData = () => {
    //console.clear();
    /* OrderStore is also empty not added to OrderStore (form);
     */
    //console.info('%chandleProductArtData: ', INFO);
    updateProductArtData(form);
};

const updateProductArtData = (data) => {
    //console.info('%cupdateProductSearchData(ProductArtComp):', CHILD_VIEW);
    emit('updateProductArtData', data);
    //console.log(data);
};

const resetProductArtData = (data) => {
    //console.clear();
    emit('resetProduktAuswahl', data);
    form = {...data};
    //console.log('Reset ProduktAuswahl:', form, data);
};
</script>
<!-- Template-Part-Begin -->
<template>
    <!-- @dblclick="resetProductArtData" -->
    <section
        class="grid grid-cols-3 gap-6 my-5"
        @mouseout="handleProductArtData"
    >
        <!-- HEADER -->
        <header class="col-span-1">
            <h2 class="col-span-1 text-1xl text-red-500">Produktauswahl</h2>
            <h3>
                Artikel, Seitenanzahl, Format, Material und Grammatur -
                Stückzahl und Produktpreis
            </h3>
        </header>
        <!-- Produkart -->
        <div class="col-span-1 md:col-span-1">
            <label class="block text-sm font-medium text-gray-700"
                >Produktart</label
            >
            <select
                name=""
                id=""
                class="blcok border border-gray-300 rounded-md p-2"
                v-model="form.productType"
            >
                <option
                    v-for="(value, index) in type"
                    :key="index"
                    :value="value"
                >
                    {{ value }}
                </option>
            </select>
            <!-- Seiten -->
            <label class="block text-sm font-medium text-gray-700"
                >Seiten</label
            >
            <select
                name=""
                id=""
                class="mt-1 blcok w-full border border-gray-300 rounded-md p-2"
                v-model="form.productPages"
            >
                <option
                    v-for="(value, index) in pages"
                    :key="index"
                    :value="value"
                >
                    {{ value }}
                </option>
            </select>
            <!-- Format -->
            <label class="block text-sm font-medium text-gray-700"
                >Format</label
            >
            <select
                name=""
                id=""
                class="mt-1 blcok w-full border border-gray-300 rounded-md p-2"
                v-model="form.productFormat"
            >
                <option
                    v-for="(value, index) in format"
                    :key="index"
                    :value="value"
                >
                    {{ value }}
                </option>
            </select>
        </div>
        <!-- -->
        <div class="col-span-1 md:col-span-1">
            <div class="col-span md:col-span-1">
                <label class="block text-sm font-medium text-gray-700"
                    >Papier/Material</label
                >
                <select
                    name=""
                    id=""
                    class="mt-1 blcok w-full border border-gray-300 rounded-md p-2"
                    v-model="form.productMaterial"
                >
                    <option
                        v-for="(value, index) in material"
                        :key="index"
                        :value="value"
                    >
                        {{ value }}
                    </option>
                </select>
                <!-- Seiten -->
                <label class="block text-sm font-medium text-gray-700"
                    >Grammatur</label
                >
                <select
                    name=""
                    id=""
                    class="mt-1 blcok w-full border border-gray-300 rounded-md p-2"
                    v-model="form.productGrammatur"
                >
                    <option
                        v-for="(value, index) in grammatur"
                        :key="index"
                        :value="value"
                    >
                        {{ value }}
                    </option>
                </select>
                <!-- Druck PDF -->
                <div
                    data-role="pdf-druck"
                    class="flex bg-gray-50 p-4 border-2 border-dashed border-gray-300 rounded-lg text-center my-3"
                >
                    <p class="text-gray-500">
                        Druck-PDF hier hochladen (Platzhalter)
                    </p>
                </div>
            </div>
        </div>
    </section>
</template>
<!-- Scoped-Styles-Part -->
<style scoped>
section {
    margin-top: 0.5rem;
    padding: 0.5rem;
    border: 1.25px dashed crimson;
}

[data-role='pdf-druck'] {
    margin: 0.75rem 0 !important;
    border-color: crimson;
}
</style>

<!-- Script-Part -->
<script setup>
import {HEADING, INFO, MOUNTED, UPDATED} from '../../assets/js/.config.js';
import {reactive, ref, onMounted, onUpdated} from 'vue';
import ProductsFalzenHeftenComp from './ProductsFalzenHeftenComp.vue';
import ProductsVeredelungComp from './ProductsVeredelungComp.vue';
import ProductSchneidenVerpackenComp from './ProductSchneidenVerpackenComp.vue';

const emit = defineEmits(['collectVerarbeitunsData']);
let produktVerarbeitung = reactive({
    weiterverarbeitung: {
        falzen: '',
        heften: '',
        sonstiges: [],
        nummerierung: '',
        hardcover: '',
        schrauben: '',
        metallecken: '',
        eckenAbrunden: '',
    },
    veredelung: {
        laminierung: [],
        praegung_lackierung: [],
        stanzen: [],
        doppeltbogen: [],
    },
    schneidenVerpacken: false,
});

onMounted(() => {
    //console.info('%cProductVerarbeitungComp ... onMounted: ', MOUNTED);
});

onUpdated(() => {
    /*
    console.log(
        '%cProductVerarbeitungComp ... onUpdated: ',
        UPDATED,
        produktVerarbeitung,
    );
    */
    handleProductWeiterverarbeitungData();
});

const handleProductWeiterverarbeitungData = (data) => {
    //console.clear();

    //console.info('%chandleProductWeiterverarbeitungData: ', INFO);

    /**/
    if (data.hasOwnProperty('falzen')) {
        //console.clear();
        produktVerarbeitung.weiterverarbeitung = data;
        /*
        console.info(
            '%cweiterverarbeitung',
            INFO,
            produktVerarbeitung.weiterverarbeitung,
        );
        */
    }

    if (data.hasOwnProperty('doppeltbogen')) {
        //console.clear();
        produktVerarbeitung.veredelung = data;
        //console.info('%cveredelung', INFO, produktVerarbeitung.veredelung);
    }

    if (data.hasOwnProperty('schneidenVerpacken')) {
        //console.clear();
        produktVerarbeitung.schneidenVerpacken = data.schneidenVerpacken;
        /*
        console.info(
            '%cschneidenVerpacken',
            INFO,
            produktVerarbeitung.schneidenVerpacken,
        );
        */
    }

    //toggleData();
    emit('collectVerarbeitunsData', produktVerarbeitung);
    //console.table(data);
};

const toggleData = () => {
    produktVerarbeitung.schneidenVerpacken =
        !produktVerarbeitung.schneidenVerpacken;
    console.log(produktVerarbeitung.schneidenVerpacken);
};
</script>
<!-- Template-Part:
      Includes Components{ProductsFalzenHeftenComp, ProductsVeredelungComp &
      ProductSchneidenVerpackenComp}
      @mouseout="handleProductWeiterverarbeitungData"
-->
<template>
    <section class="">
        <!-- Produktverarbeitung & -veredelung -->
        <div class="col-span-1 md:col-span-1 w-full">
            <h2 class="text-2xl text-red-500">
                Produktverarbeitung & -veredelung
            </h2>
            <tabs class="text-1xl text-gray-500 hover:text-green-500">
                <tab
                    name="Weiterverarbeitung"
                    class="is-active col-span-2 md:col-span-2 hover:text-green-500"
                >
                    <ProductsFalzenHeftenComp
                        @update-verarbeitungs-data="
                            handleProductWeiterverarbeitungData
                        "
                    />
                </tab>
                <tab name="Veredelung" class="hover:text-green-500">
                    <ProductsVeredelungComp
                        @update-veredelungs-data="
                            handleProductWeiterverarbeitungData
                        "
                    />
                </tab>
                <tab name="Schneiden/Verpacken" class="hover:text-green-500">
                    <ProductSchneidenVerpackenComp
                        @update-schneiden-verpacken-data="
                            handleProductWeiterverarbeitungData
                        "
                    />
                </tab>
            </tabs>
        </div>
    </section>
</template>
<!-- Scoped-Style-Part -->
<style scoped>
section {
    margin-top: 0.5rem;
    padding: 0.5rem;
    border: 1.25px dashed crimson;
}
div.tabs-component-panels section {
    color: inherit;
}
</style>

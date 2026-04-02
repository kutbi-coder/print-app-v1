<!-- Script-Part -->
<script setup>
import {HEADING, INFO, MOUNTED} from '../../assets/js/.config.js';
import {reactive, ref, onMounted, onUpdated} from 'vue';
import ProductsFalzenHeftenComp from './ProductsFalzenHeftenComp.vue';
import ProductsVeredelungComp from './ProductsVeredelungComp.vue';
import ProductSchneidenVerpackenComp from './ProductSchneidenVerpackenComp.vue';

const productData = reactive({
    weiterverarbeitung: {
        falzen: '',
        heften: '',
        sonstiges: {
            nuten: false,
            perforieren: false,
            lochen: false,
            blockleimung: false,
            nummerierung: false,
            hardcover: false,
            schrauben: false,
            metallecken: false,
            eckenabrunden: false,
        },
    },
    verdelung: {
        laminierung: {
            matt_kratzfest: false,
            glaenzend: false,
            softtouch: false,
            lederstruktur: false,
            mic_matt_100: false,
            mic_matt_125: false,
            mic_matt_250: false,
        },
        praegung: {
            einseitig: false,
            beidseitig: false,
            goldfolie: false,
            silberfolie: false,
            blindpraegung: false,
            uv_lackierung: false,
            individuell: false,
        },
        stanzen: {
            lochstanzung: false,
            formstanzung: false,
            anstanzung: false,
        },
        doppeltbogen: {
            standard: false,
            mit_kernblatt: false,
        },
    },
    schneidenVerpacken: false,
});

onMounted(() => {
    console.info(
        '%cProductVerarbeitungComp ... onMounted: ',
        MOUNTED,
        productData,
    );
});

onUpdated(() => {
    console.log('%cProductVerarbeitungComp ... onUpdated: ', INFO, productData);
});

const handleProductWeiterverarbeitungData = () => {
    console.clear();
    /* OrderStore is also empty not added to OrderStore (form);
     */
    console.info('%chandleProductWeiterverarbeitungData: ', INFO);

    console.table(productData);
    return productData;
};
</script>
<!-- Template-Part:
      Includes Components{ProductsFalzenHeftenComp, ProductsVeredelungComp &
      ProductSchneidenVerpackenComp}
-->
<template>
    <section class="" @dblclick="handleProductWeiterverarbeitungData">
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
                    <ProductsFalzenHeftenComp />
                </tab>
                <tab name="Veredelung" class="hover:text-green-500">
                    <ProductsVeredelungComp />
                </tab>
                <tab name="Schneiden/Verpacken" class="hover:text-green-500">
                    <ProductSchneidenVerpackenComp />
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

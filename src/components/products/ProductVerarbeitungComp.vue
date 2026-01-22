<script setup>
import { reactive, ref, onMounted, onUpdated } from 'vue'
import ProductsFalzenHeftenComp from './ProductsFalzenHeftenComp.vue'
import ProductsVeredelungComp from './ProductsVeredelungComp.vue'
import ProductSchneidenVerpackenComp from './ProductSchneidenVerpackenComp.vue'
const form = reactive({})
</script>

<template>
  <section class="">
    <!-- Produktverarbeitung & -veredelung -->
    <div class="col-span-1 md:col-span-1 w-full">
      <h2 class="text-2xl text-red-500">Produktverarbeitung & -veredelung</h2>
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
<!--

-->

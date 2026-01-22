<script setup>
import { reactive, ref, onMounted, onUpdated } from 'vue'

const product = reactive({
  liefertermin: Date,
})
</script>

<template>
  <section class="grid grid-cols-3 gap-6">
    <!-- Produktvorstufe -->
    <div class="col-span-1 text-gray-500">
      <h2 class="text-2xl text-red-500">Produktvorstufe</h2>
      <ul>
        <li>Layout: Neu erstellen, Kundenwunsch,Nachdruck, mit Änderung</li>
        <li>Datei hochladen</li>
        <li>Anzeige: Summe, Mehrwertsteuer, Gesamt- und Restbetrag, Anzahlung</li>
        <li>Musteransicht: per Mail, per WhatsApp, vor Ort</li>
        <li>Liefertermin</li>
        <li>Druck: Digital, Offset, ONL</li>
        <li>Preisstaffelung: Staffelpreis A, - B, -C - Stückzahl und Produktpreis</li>
        <li>Freihandskizze</li>
        <li>Notizfeld</li>
      </ul>
    </div>
    <!-- Layout -->
    <div class="inline-block">
      <h2 class="text-2xl text-green-500">Layout</h2>
      <div class="grid grid-cols-2 my-3">
        <label>Neu erstellen: <input type="radio" value="erstellen" name="layout" /></label>
        <label>Kundenwunsch: <input type="radio" value="kundenwunsch" name="layout" /></label>
        <label>Nachdruck: <input type="radio" value="nachdruck" name="layout" /></label>
        <label>mit Änderungen: <input type="radio" value="aenderungen" name="layout" /></label>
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
            value="Date.now()"
          />
        </div>
        <h2 class="text-2xl text-green-500">Liefertermin</h2>
        <div>
          <input
            type="date"
            class="border border-l-red-900 border-r-red-900"
            placeholder="12.12.2026"
            value="Date.now()"
          />
        </div>
      </div>
      <hr />
      <!-- Musteransicht -->
      <div class="grid my-3">
        <h2 class="text-2xl text-green-500">Musteransicht</h2>
        <div class="grid grid-cols-2 my-3">
          <label>Per Mail: <input type="checkbox" value="perMail" name="perMail" /></label>
          <label>Whatup: <input type="checkbox" value="whatsup" name="whatsup" /></label>
          <label>Vor Ort: <input type="checkbox" value="vorOrt" name="vorOrt" /></label>
          <label>Alles: <input type="checkbox" value="unbestimmt" name="unbestimmt" /></label>
        </div>
      </div>
    </div>

    <!-- 3. Grid -->
    <div class="inline-block">
      <h2 class="text-2xl text-green-500">Druck</h2>
      <div class="grid grid-cols-3 my-3">
        <label>Digital: <input type="radio" value="digital" name="print" /></label>
        <label>Offset: <input type="radio" value="offset" name="print" /></label>
        <label>ONL: <input type="radio" value="onl" name="print" /></label>
      </div>
      <hr />
      <h2 class="text-2xl text-green-500">Preistaffelung</h2>
      <div class="grid grid-cols-1 my-3">
        <label
          >Staffelpreis A:
          <input type="number" value="" name="price_a" class="bg-yellow-100" placeholder="100€"
        /></label>
        <label
          >Staffelpreis B:
          <input type="number" value="" name="price_b" class="bg-yellow-100" placeholder="250€"
        /></label>
        <label
          >Staffelpreis C:
          <input type="number" value="" name="price_c" class="bg-yellow-100" placeholder="500€"
        /></label>
      </div>
      <label
        >Stückzahl:
        <input type="number" value="" name="amount" class="bg-yellow-100" placeholder="100 Stk."
      /></label>
      <label
        >Produktpreis:
        <input type="number" value="" name="product_price" class="bg-yellow-100" placeholder="100€"
      /></label>
    </div>
  </section>
</template>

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
</style>

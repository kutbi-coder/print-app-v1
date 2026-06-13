<template>
<div class="grid grid-cols-4 my-3 mx-2 text-gray-400">
  <!-- Lamminierung (checkboxes) -->
  <div class="inline-block my-3 mx-2 text-gray-400">
    <div class="w-30 h-23 text-slate-300 hover:text-green-500">
      <h2 class="text-2xl">Veredelung</h2>
      <h3>Laminierung ...</h3>
    </div>
    <div class="w-full">
      <div class="inline-flex items-center" v-for="item in props.laminierung">
        <label class="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            class="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
            :id="item"
            :value="item"
            v-model="veredelung.laminierung"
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
        <label class="mx-3 text-base hover:text-green-400"">{{ item }}</label>
      </div>
    </div>
  </div>
  <!-- Prägung/Lackierung (checkboxes) -->
  <div class="inline-block my-3 mx-2 text-gray-400">
    <div class="w-30 h-23 text-slate-300 hover:text-green-500">
      <h2 class="text-2xl">Veredelung</h2>
      <h3>Prägung/Lackierung</h3>
    </div>
    <div class="w-full">
      <div class="inline-flex items-center" v-for="item in props.praegung">
        <label class="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            class="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
            :id="item"
            :value="item"
            v-model="veredelung.praegung"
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
        <label class="mx-3 text-base hover:text-green-400"">{{ item }}</label>
      </div>
    </div>
  </div>
  <!-- Stanzen (checkboxes) -->
  <div class="inline-block my-3 mx-2 text-gray-400">
    <div class="w-30 h-23 text-slate-300 hover:text-green-500">
      <h2 class="text-2xl">Stanzen</h2>
      <h3>Stanzen etc.</h3>
    </div>
    <div class="w-full">
      <div class="inline-flex items-center" v-for="item in props.stanzen">
        <label class="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            class="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
            :id="item"
            :value="item"
            v-model="veredelung.stanzen"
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
        <label class="mx-3 text-base hover:text-green-400"">{{ item }}</label>
      </div>
    </div>
  </div>
  <!-- Doppeltbogen (checkboxes) -->
  <div class="inline-block my-3 mx-2 text-gray-400">
    <div class="w-30 h-23 text-slate-300 hover:text-green-500">
      <h2 class="text-2xl">Doppeltbogen</h2>
      <h3>Standard - mit Kernblatt</h3>
    </div>
    <div class="w-full">
      <div class="inline-flex items-center" v-for="item in props.doppeltbogen">
        <label class="flex items-center cursor-pointer relative">
          <input
            type="checkbox"
            class="peer h-5 w-5 cursor-pointer transition-all appearance-none rounded shadow hover:shadow-md border border-slate-300 checked:bg-slate-800 checked:border-slate-800"
            :id="item"
            :value="item"
            v-model="veredelung.doppeltbogen"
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
        <label class="mx-3 text-base hover:text-green-400"">{{ item }}</label>
      </div>
    </div>
  </div>

</div>
</template>

<script setup lang="ts">
import { reactive, ref, onMounted, onUpdated } from 'vue'

const emit = defineEmits(['updateVeredelungsData'])
const props = ref({
  laminierung: ['Matt(kratzfest)', 'Glänzend', 'Softtouch', 'Lederstruktur', '100 mic matt', '125 mic matt', '250 mic matt'],
  praegung: ['einseitig', 'beidseitig', 'Goldfolie', 'Silberfolie', 'Blindprägung', 'UV-Lackierung', 'Individuell'],
  stanzen: ['Lochstanzung', 'Formstanzung', 'Anstanzung'],
  doppeltbogen: ['Standard', 'mit Kernblatt'],
})

const veredelung = reactive({
  laminierung: [],
  praegung: [],
  stanzen: [],
  doppeltbogen: []
})

onMounted(()=>{
  //console.info('Verdelung mounted ...')
})

onUpdated(()=>{
  //console.clear()
  //console.info('Veredelung ... updated: ')
  emit('updateVeredelungsData', veredelung)
  //console.info(veredelung)
})

</script>

<style scoped></style>

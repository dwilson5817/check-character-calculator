<script setup lang="ts">
import { computed, ComputedRef, Ref, ref } from 'vue';
import { getPhoneticOrSpecial } from '../utils/phonetics.ts';
import { getCheckCharOrSpecial } from '../utils/checkCharacter.ts';

const location: Ref<string> = ref("")

const phoneticLocation: ComputedRef<string[]> = computed(() => getPhoneticOrSpecial(location.value))

const checkCharacter: ComputedRef<string | undefined> = computed(() => getCheckCharOrSpecial(location.value))

const filterInput = (event: Event) => {
  return (event.target as HTMLInputElement).value
      .toUpperCase()
      .substring(0, 4)
      .replace(/[^A-Z0-9+\-]/g, '');
}
</script>

<template>
  <div class="text-center">
    <div class="bg-yellow-400">
      <div class="py-2">
        <input v-model="location" @input="(event) => (location = filterInput(event))"
               class="bg-yellow-400 text-center font-extrabold text-6xl w-full"
               placeholder="TYPE HERE"
        >
      </div>
      <div class="pb-1">
        "{{ phoneticLocation.join(' ') || 'NONE' }}"
      </div>
    </div>
    <div class="bg-black text-white py-1">
      Check: {{ checkCharacter || 'NONE' }}
    </div>
  </div>
</template>

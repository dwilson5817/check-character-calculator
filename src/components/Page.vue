<script setup lang="ts">
import Sticker from "./Sticker.vue";
</script>

<template>
  <div class="flex flex-col min-h-screen">
    <nav class="bg-blue-700 w-full z-20 top-0 start-0 border-b border-blue-600">
      <div class="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <div class="flex items-center space-x-3 rtl:space-x-reverse">
          <span class="self-center text-2xl font-semibold whitespace-nowrap text-white">Check Character Calculator</span>
        </div>
      </div>
    </nav>
    <div class="flex">
      <div class="w-full max-w-screen-xl mx-auto p-4">
        <p class="font-semibold">
          If you have a location you do not know the character for, you can type it below and this tool will calculate the
          the check character for you.
        </p>

        <hr class="my-5">

        <div class="md:max-w-3xl md:mx-auto">
          <Sticker />
        </div>

        <hr class="my-5">

        <div class="p-4 text-sm text-blue-800 rounded-lg bg-blue-50" role="alert">
          If you experience any issues using this tool please let me know by
          <a class="font-semibold hover:underline" href="mailto:mail@dylanwilson.dev">emailing me</a>.
        </div>
      </div>
    </div>

    <div class="flex flex-1 grow bg-gray-900 w-full z-20 top-0 start-0 border-t border-gray-600">
      <div class="w-full max-w-screen-xl mx-auto p-4 text-white">
        <p>
          <strong>Copyright &copy; 2024 Dylan Wilson.</strong> This program is free software: you can redistribute it
          and/or modify it under the terms of the GNU General Public License as published by the Free Software
          Foundation, either version 3 of the License, or (at your option) any later version. See the source (and full
          license) on <a class="font-semibold text-blue-500 hover:underline"
                         href="https://gitlab.dylanw.dev/dylan/check-character-calculator">my GitLab</a>.
        </p>
      </div>
    </div>
  </div>
</template>

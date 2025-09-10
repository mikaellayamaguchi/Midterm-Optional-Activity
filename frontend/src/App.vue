<template>
  <div class="app max-w-md mx-auto mt-10">
    <h1 class="text-3xl font-bold mb-6 text-center">Group</h1>
    
    <div class="space-y-4">
      <div 
        v-for="item in items" 
        :key="item.id" 
        class="p-5 border rounded-xl shadow-md hover:shadow-lg transition-shadow bg-white"
      >
        <p class="text-lg font-medium text-gray-800">{{ item.name }}</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"

const items = ref([])

onMounted(async () => {
  try {
    const res = await fetch("http://localhost:4000/api/items")
    const data = await res.json()
    items.value = data
  } catch (err) {
    console.error("Fetch error:", err)
  }
})
</script>

<style>
body {
  background-color: #f9fafb;
  font-family: Arial, sans-serif;
  color: black;
}
</style>

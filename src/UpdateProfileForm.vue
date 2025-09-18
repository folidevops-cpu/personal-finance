<template>
    <div class="max-w-3xl mx-auto mt-10">
    <form class="flex-1 p-8 bg-white rounded-lg shadow-md space-y-6">
      <h2 class="text-2xl font-bold mb-6 text-center">Update Profile</h2>
      <div>
        <label class="block text-gray-700 mb-2" for="first_name">First Name</label>
        <input v-model="form.first_name" id="first_name" type="text" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="last_name">Last Name</label>
        <input v-model="form.last_name" id="last_name" type="text" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="email">Email</label>
        <input v-model="form.email" id="email" type="email" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <div>
        <label class="block text-gray-700 mb-2" for="phone">Phone Number</label>
        <input v-model="form.phone" id="phone" type="tel" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" />
      </div>
      <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition" @click.prevent="updateProfile">
        Update Profile
      </button>
    </form>
    </div>


 
</template>

<script setup lang="ts">
import { reactive, onMounted, ref } from 'vue';

const form = reactive({
  first_name: '',
  last_name: '',
  email: '',
  phone: '',
});

const profileData = ref({});
const noProfile = ref(false);

async function loadProfile() {
  try {
    const response = await fetch('http://localhost:3001/api/profile');
    if (response.ok) {
      const data = await response.json();
      form.first_name = data.first_name || '';
      form.last_name = data.last_name || '';
      form.email = data.email || '';
      form.phone = data.phone || '';
      profileData.value = data;
      noProfile.value = false;
    } else if (response.status === 404) {
      noProfile.value = true;
      form.first_name = '';
      form.last_name = '';
      form.email = '';
      form.phone = '';
      profileData.value = {};
    }
  } catch (error) {
    noProfile.value = true;
    profileData.value = {};
  }
}

onMounted(() => {
  loadProfile();
});

async function updateProfile() {
  try {
    const response = await fetch('http://localhost:3001/api/profile', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (response.ok) {
      alert('Profile updated!');
      await loadProfile();
    }
  } catch (error) {
    alert('Error connecting to server.');
  }
}
</script>

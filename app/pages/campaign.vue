<script lang="ts" setup>
const campaingName = ref("");
const createCampaign = async () => {
  await fetch("/api/campaign", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: campaingName.value }),
  });
};
let feed = ref([]);

const { pending, error } = await useLazyAsyncData(
  async () => {
    const getFeed = await fetch(`/api/campaign`, {
      headers: { "Content-Type": "application/json" },
    }).then((res) => res.json());

    feed.value = getFeed;
  },
  { server: false }
);
</script>

<template>
  <UContainer>
    <UInput v-model="campaingName" />
    <UButton @click="createCampaign">Создать компанию</UButton>
    {{ feed }}
  </UContainer>
</template>

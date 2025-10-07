<script lang="ts" setup>
const inPopup = ref(false);

usePrismaClient
</script>

<template>
  <UPage>
    <UPageHeader title="Welcome to the playground" />
    <UPageBody>
      <AuthState>
        <template #default="{ session }">
          <strong>User session:</strong>
          <pre class="border border-default p-2 bg-muted rounded-md">{{
            session || "null"
          }}</pre>
        </template>
        <template #placeholder> ... </template>
      </AuthState>
      <ProseH2 class="flex items-center gap-2 justify-between">
        <span>Login With</span>
        <USwitch
          v-model="inPopup"
          name="open-in-popup"
          label="Open in popup"
          size="sm"
        />
      </ProseH2>
    </UPageBody>
    <UPageBody>
      <AuthorizationPlayground />
    </UPageBody>
  </UPage>
</template>

<template>
  <!-- A first-time hint: it waits where the thing happens, says it once and never comes back. -->
  <aside v-if="!settings.tips.includes(id)" class="tip" role="note">
    <p>{{ t(`tips.${id}`) }}</p>
    <div>
      <q-btn v-if="action" flat no-caps class="go" :label="action" @click="emit('act'); settings.tipSeen(id)" />
      <q-btn flat no-caps class="go" :label="t('tips.ok')" @click="settings.tipSeen(id)" />
    </div>
  </aside>
</template>

<script setup>
import { useI18n } from 'vue-i18n'
import { useSettingsStore } from '@/stores/settings'

defineProps({ id: { type: String, required: true }, action: { type: String, default: '' } })
const emit = defineEmits(['act'])
const { t } = useI18n()
const settings = useSettingsStore()
</script>

<style scoped lang="scss">
.tip { margin: 1.25rem 0; padding: 14px 16px 6px; background: var(--surface); border-top: 6px solid var(--taxi); font: 500 1.0625rem/1.4 var(--ui); div { display: flex; flex-wrap: wrap; gap: 0 18px; } }
.go { min-height: 44px; padding: 4px 0; font-weight: 700; color: var(--mark); text-decoration: underline; text-underline-offset: 4px; }
</style>

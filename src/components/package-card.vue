<script setup lang="ts">
// One catering package card. Used on the catering page (Step 2 list) and in
// the booking form, so both always show the same price, badge and contents.
import type { CateringPackage } from "@/components/catering-options";

defineProps<{ pkg: CateringPackage; selected?: boolean }>();

const formatRM = (n: number) => `RM${n.toLocaleString("en-MY")}`;
</script>

<template>
  <div class="h-full rounded-2xl bg-creamwhitebq text-darkorangebq overflow-hidden flex flex-col text-left">
    <div class="flex items-center justify-between gap-2 px-4 py-2 bg-dullorangebq text-creamwhitebq">
      <span class="font-bold text-lg">{{ formatRM(pkg.price) }}</span>
      <span
        v-if="pkg.recommended"
        class="whitespace-nowrap text-[10px] font-bold uppercase tracking-wide bg-creamwhitebq text-orangebq rounded-full px-2 py-0.5"
      >★ Recommended</span>
    </div>
    <div class="p-4 flex flex-col gap-2 text-sm flex-1">
      <p class="header-font font-bold text-xl leading-tight">{{ pkg.name }}</p>
      <ul class="list-disc pl-5 space-y-0.5">
        <li v-for="item in pkg.serves" :key="item">{{ item }}</li>
      </ul>
      <p v-if="selected" class="font-bold mt-auto pt-1">✓ Selected</p>
    </div>
  </div>
</template>

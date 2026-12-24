<script setup lang="ts">
// Catering booking form. Questions follow Binq's Microsoft Form (Dec 2026),
// with the old "Number of Bowls" question replaced by the package picker.
import { computed, reactive, ref, watch } from "vue";
import {
  CATERING_EMAIL,
  EVENT_TYPES,
  EXTRA_FLAVOUR_PRICE,
  EXTRA_HOUR_PRICE,
  EXTRA_TOPPING_PRICE,
  FLAVOURS,
  MAX_FLAVOURS,
  MAX_TOPPINGS,
  PACKAGE_INCLUDES,
  PACKAGES,
  PAX_RANGES,
  STANDARD_SERVING_HOURS,
  SURCHARGE_FLAVOURS,
  TOPPINGS,
  CATERING_ENQUIRY_URL,
  type PaxRange,
} from "@/components/catering-options";

const blankForm = () => ({
  name: "",
  phone: "",
  email: "",
  businessAddress: "",
  venue: "",
  eventDate: "",
  startTime: "",
  endTime: "",
  eventType: "",
  paxRange: "" as PaxRange | "",
  packageName: "",
  flavours: [] as string[],
  toppings: [] as string[],
  heardFrom: "",
  notes: "",
  // Hidden "honeypot" field — real people never see or fill it; spam bots do.
  botcheck: "",
});
const form = reactive(blankForm());

// Only show the packages that match the chosen guest range.
const visiblePackages = computed(() => PACKAGES.filter((p) => p.pax === form.paxRange));
const needsPackage = computed(() => visiblePackages.value.length > 0);
watch(() => form.paxRange, () => (form.packageName = ""));

const formatRM = (n: number) => `RM${n.toLocaleString("en-MY")}`;

type Status = "idle" | "sending" | "sent";
const status = ref<Status>("idle");
// True when the enquiry went out by the customer's email app instead of HelloPagi.
const sentByEmail = ref(false);
const triedSubmit = ref(false);

// Don't allow booking a date in the past.
const today = new Date().toISOString().slice(0, 10);

const missing = computed(() => {
  const m: string[] = [];
  if (!form.name.trim()) m.push("name");
  if (!form.phone.trim()) m.push("contact number");
  if (form.email && !/\S+@\S+\.\S+/.test(form.email)) m.push("a valid email");
  if (!form.venue.trim()) m.push("event location");
  if (!form.eventDate) m.push("event date");
  if (!form.startTime) m.push("start time");
  if (!form.endTime) m.push("end time");
  if (!form.paxRange) m.push("number of guests");
  if (needsPackage.value && !form.packageName) m.push("a package");
  if (!form.flavours.length) m.push("a bingsu flavour");
  if (!form.toppings.length) m.push("toppings");
  return m;
});

// Tap-to-select chips with a maximum (used for flavours and toppings).
function toggle(list: string[], item: string, max: number) {
  const i = list.indexOf(item);
  if (i >= 0) list.splice(i, 1);
  else if (list.length < max) list.push(item);
}

function packageSummary() {
  const p = PACKAGES.find((x) => x.name === form.packageName);
  if (p) return `${p.name} (${formatRM(p.price)})`;
  return form.paxRange === "200+" ? "Custom quote (200+ guests)" : "-";
}

// Human-readable summary, used for both the email body and the mailto fallback.
function summary() {
  return [
    `Name: ${form.name}`,
    `Contact number: ${form.phone}`,
    `Email: ${form.email || "-"}`,
    `Business address (invoicing): ${form.businessAddress || "-"}`,
    `Event location: ${form.venue}`,
    `Event date: ${form.eventDate}`,
    `Start time: ${form.startTime}`,
    `End time: ${form.endTime}`,
    `Event type: ${form.eventType || "-"}`,
    `Guests: ${PAX_RANGES.find((r) => r.id === form.paxRange)?.label ?? "-"}`,
    `Package: ${packageSummary()}`,
    `Flavour(s): ${form.flavours.map((f) => (SURCHARGE_FLAVOURS.includes(f) ? `${f} (extra charge)` : f)).join(", ")}` +
      (form.flavours.length > 1 ? ` (extra flavour +${formatRM(EXTRA_FLAVOUR_PRICE)})` : ""),
    `Toppings: ${form.toppings.join(", ")}`,
    `How they heard of us: ${form.heardFrom || "-"}`,
    `Notes: ${form.notes || "-"}`,
  ].join("\n");
}

async function submit() {
  triedSubmit.value = true;
  if (missing.value.length) return;
  if (form.botcheck) return; // silently drop bots

  if (!CATERING_ENQUIRY_URL) {
    openEmail();
    return;
  }

  // Send to HelloPagi, which files the booking and alerts the Telegram group.
  status.value = "sending";
  try {
    const res = await fetch(CATERING_ENQUIRY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.name,
        phone: form.phone,
        email: form.email,
        business_address: form.businessAddress,
        venue: form.venue,
        event_date: form.eventDate,
        start_time: form.startTime,
        end_time: form.endTime,
        event_type: form.eventType,
        guests: form.paxRange,
        package: packageSummary(),
        flavours: form.flavours,
        toppings: form.toppings,
        heard_from: form.heardFrom,
        notes: form.notes,
        botcheck: form.botcheck,
      }),
    });
    if (!res.ok) throw new Error(`HelloPagi answered ${res.status}`);
    sentByEmail.value = false;
    status.value = "sent";
  } catch {
    // HelloPagi unreachable or refused it: fall back to email so nothing is lost.
    openEmail();
  }
}

// Open the customer's email app with the enquiry filled in.
function openEmail() {
  const subject = `Catering enquiry — ${form.eventDate} (${form.name})`;
  window.location.href =
    `mailto:${CATERING_EMAIL}?subject=${encodeURIComponent(subject)}` +
    `&body=${encodeURIComponent(summary())}`;
  sentByEmail.value = true;
  status.value = "sent";
}

// Thank-you screen buttons: start over with a blank form, or go back with
// the last enquiry's details still filled in (e.g. if the email app didn't open).
function newEnquiry() {
  Object.assign(form, blankForm());
  triedSubmit.value = false;
  status.value = "idle";
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
}
function editEnquiry() {
  status.value = "idle";
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth" });
}

const inputClass =
  "w-full bg-creamwhitebq text-darkorangebq placeholder:text-darkorangebq/50 rounded-xl px-4 py-3 border-2 border-transparent focus:border-creamyellowbq focus:outline-none";
const labelClass = "block font-semibold mb-2";
const hintClass = "block text-sm font-normal opacity-80";
const chipClass = (on: boolean) =>
  on
    ? "bg-creamwhitebq text-darkorangebq border-creamwhitebq"
    : "border-creamwhitebq/60 hover:border-creamwhitebq";
</script>

<template>
  <div class="bg-darkorangebq rounded-3xl p-6 sm:p-10 body-font">
    <!-- Success state -->
    <div v-if="status === 'sent'" class="text-center py-16">
      <p class="header-font font-extrabold text-4xl sm:text-5xl pb-4">Thank you! 🍧</p>
      <p class="text-lg max-w-xl mx-auto">
        <template v-if="!sentByEmail">
          We've received your catering enquiry and will get back to you within
          2 working days.
        </template>
        <template v-else>
          Your email app should have opened with your enquiry filled in —
          just hit send. If it didn't, email us at
          <a :href="`mailto:${CATERING_EMAIL}`" class="underline font-semibold">{{ CATERING_EMAIL }}</a>.
        </template>
      </p>
      <div class="flex flex-col items-center gap-4 pt-8">
        <button
          type="button"
          @click="newEnquiry"
          class="bg-creamwhitebq text-darkorangebq font-semibold rounded-full px-8 py-3 hover:opacity-90 transition-opacity"
        >
          Submit Another Enquiry →
        </button>
        <button type="button" @click="editEnquiry" class="text-sm underline opacity-90 hover:opacity-100">
          ← Edit my last enquiry
        </button>
      </div>
    </div>

    <form v-else novalidate @submit.prevent="submit" class="space-y-8">
      <!-- Honeypot (hidden from humans) -->
      <input v-model="form.botcheck" type="checkbox" class="hidden" tabindex="-1" autocomplete="off" />

      <!-- 1. About you -->
      <fieldset class="min-w-0">
        <legend class="header-font font-semibold text-2xl xl:text-3xl pb-4">1. About you</legend>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label for="cf-name" :class="labelClass">Name *</label>
            <input id="cf-name" v-model="form.name" type="text" autocomplete="name" :class="inputClass" placeholder="Your full name" />
          </div>
          <div>
            <label for="cf-phone" :class="labelClass">Contact number *</label>
            <input id="cf-phone" v-model="form.phone" type="tel" autocomplete="tel" :class="inputClass" placeholder="e.g. 012-345 6789" />
          </div>
          <div>
            <label for="cf-email" :class="labelClass">Email <span class="font-normal opacity-80">(optional)</span></label>
            <input id="cf-email" v-model="form.email" type="email" autocomplete="email" :class="inputClass" placeholder="you@example.com" />
          </div>
          <div>
            <label for="cf-address" :class="labelClass">
              Business address <span class="font-normal opacity-80">(if required for invoicing)</span>
            </label>
            <input id="cf-address" v-model="form.businessAddress" type="text" autocomplete="street-address" :class="inputClass" placeholder="Optional" />
          </div>
        </div>
      </fieldset>

      <!-- 2. Your event -->
      <fieldset class="min-w-0">
        <legend class="header-font font-semibold text-2xl xl:text-3xl pb-4">2. Your event</legend>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div class="sm:col-span-2">
            <label for="cf-venue" :class="labelClass">Event location *</label>
            <input id="cf-venue" v-model="form.venue" type="text" :class="inputClass" placeholder="Venue name and area, e.g. Glasshouse, Seputeh" />
          </div>
          <div>
            <label for="cf-date" :class="labelClass">Event date *</label>
            <input id="cf-date" v-model="form.eventDate" type="date" :min="today" :class="inputClass" />
          </div>
          <div>
            <label for="cf-type" :class="labelClass">Event type <span class="font-normal opacity-80">(optional)</span></label>
            <select id="cf-type" v-model="form.eventType" :class="inputClass">
              <option value="">Select one</option>
              <option v-for="t in EVENT_TYPES" :key="t" :value="t">{{ t }}</option>
            </select>
          </div>
          <div>
            <label for="cf-start" :class="labelClass">Start time *</label>
            <input id="cf-start" v-model="form.startTime" type="time" :class="inputClass" />
          </div>
          <div>
            <label for="cf-end" :class="labelClass">End time *</label>
            <input id="cf-end" v-model="form.endTime" type="time" :class="inputClass" />
          </div>
          <p class="sm:col-span-2 text-sm opacity-80 -mt-2">
            Standard serving time is {{ STANDARD_SERVING_HOURS }} hours. Additional serving hours:
            {{ formatRM(EXTRA_HOUR_PRICE) }} per hour.
          </p>
        </div>
      </fieldset>

      <!-- 3. Package, flavour & toppings -->
      <fieldset class="min-w-0">
        <legend class="header-font font-semibold text-2xl xl:text-3xl pb-4">3. Choose your package</legend>

        <p :class="labelClass">How many guests? *</p>
        <div class="flex flex-wrap gap-3 pb-6">
          <label
            v-for="r in PAX_RANGES"
            :key="r.id"
            class="cursor-pointer rounded-full px-5 py-2 border-2 font-semibold transition-colors"
            :class="chipClass(form.paxRange === r.id)"
          >
            <input v-model="form.paxRange" type="radio" name="paxRange" :value="r.id" class="sr-only" />
            {{ r.label }}
          </label>
        </div>

        <!-- Packages appear only after a guest range is picked -->
        <p v-if="!form.paxRange" class="pb-6 text-sm opacity-80">
          Choose the number of guests above to see the packages for your event.
        </p>
        <div v-else-if="needsPackage" class="pb-6">
          <p :class="labelClass">Pick a package *</p>
          <p class="text-sm opacity-90 pb-3">
            Every package includes: {{ PACKAGE_INCLUDES.join(", ") }}.
            <span class="font-semibold">{{ visiblePackages[0].mobileCart ? "Mobile cart included (first come, first served)." : "Mobile cart not included." }}</span>
          </p>
          <div class="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4 sm:gap-4">
            <button
              v-for="p in visiblePackages"
              :key="p.name"
              type="button"
              @click="form.packageName = p.name"
              :aria-pressed="form.packageName === p.name"
              class="text-left rounded-2xl bg-creamwhitebq text-darkorangebq overflow-hidden border-4 transition-colors flex flex-col"
              :class="form.packageName === p.name ? 'border-creamyellowbq shadow-xl' : 'border-transparent opacity-90 hover:opacity-100'"
            >
              <div class="flex items-center justify-between gap-2 px-4 py-2 bg-dullorangebq text-creamwhitebq">
                <span class="font-bold text-lg">{{ formatRM(p.price) }}</span>
                <span v-if="p.recommended" class="whitespace-nowrap text-[10px] font-bold uppercase tracking-wide bg-creamwhitebq text-orangebq rounded-full px-2 py-0.5">★ Recommended</span>
              </div>
              <div class="p-4 flex flex-col gap-2 text-sm flex-1">
                <p class="header-font font-bold text-xl leading-tight">{{ p.name }}</p>
                <ul class="list-disc pl-5 space-y-0.5">
                  <li v-for="item in p.serves" :key="item">{{ item }}</li>
                </ul>
                <p v-if="form.packageName === p.name" class="font-bold mt-auto pt-1">✓ Selected</p>
              </div>
            </button>
          </div>
        </div>
        <p v-else-if="form.paxRange === '200+'" class="pb-6 opacity-90">
          For more than 200 guests we'll put together a custom package — fill in
          the rest of the form and we'll send you a quote.
        </p>

        <p :class="labelClass">
          Bingsu flavour *
          <span :class="hintClass">
            Choose 1 — or 2 for an additional {{ formatRM(EXTRA_FLAVOUR_PRICE) }}
            ({{ form.flavours.length }}/{{ MAX_FLAVOURS }} selected)
          </span>
        </p>
        <div class="flex flex-wrap gap-2 pb-6">
          <button
            v-for="f in FLAVOURS"
            :key="f"
            type="button"
            @click="toggle(form.flavours, f, MAX_FLAVOURS)"
            :aria-pressed="form.flavours.includes(f)"
            :disabled="!form.flavours.includes(f) && form.flavours.length >= MAX_FLAVOURS"
            class="rounded-full px-4 py-1.5 text-sm border-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            :class="chipClass(form.flavours.includes(f))"
          >
            {{ f }}<span v-if="SURCHARGE_FLAVOURS.includes(f)"> *</span>
          </button>
        </div>
        <p class="text-sm opacity-80 -mt-4 pb-6">* Extra charge applies.</p>

        <p :class="labelClass">
          Toppings *
          <span :class="hintClass">
            Choose up to {{ MAX_TOPPINGS }} ({{ form.toppings.length }}/{{ MAX_TOPPINGS }} selected).
            Extra toppings are {{ formatRM(EXTRA_TOPPING_PRICE) }} each — mention them in the notes below.
          </span>
        </p>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="t in TOPPINGS"
            :key="t"
            type="button"
            @click="toggle(form.toppings, t, MAX_TOPPINGS)"
            :aria-pressed="form.toppings.includes(t)"
            :disabled="!form.toppings.includes(t) && form.toppings.length >= MAX_TOPPINGS"
            class="rounded-full px-4 py-1.5 text-sm border-2 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            :class="chipClass(form.toppings.includes(t))"
          >
            {{ t }}
          </button>
        </div>
      </fieldset>

      <!-- 4. Anything else -->
      <fieldset class="min-w-0">
        <legend class="header-font font-semibold text-2xl xl:text-3xl pb-4">4. Anything else?</legend>
        <div class="grid grid-cols-1 gap-5">
          <div>
            <label for="cf-heard" :class="labelClass">How did you hear about us? <span class="font-normal opacity-80">(optional)</span></label>
            <input id="cf-heard" v-model="form.heardFrom" type="text" :class="inputClass" placeholder="Instagram, a friend, an event…" />
          </div>
          <div>
            <label for="cf-notes" :class="labelClass">Notes <span class="font-normal opacity-80">(optional)</span></label>
            <textarea id="cf-notes" v-model="form.notes" rows="4" :class="inputClass" placeholder="Extra toppings, extended serving hours, dietary needs, anything else…"></textarea>
          </div>
        </div>
      </fieldset>

      <div>
        <p v-if="triedSubmit && missing.length" class="pb-4 font-semibold">
          Please fill in: {{ missing.join(", ") }}.
        </p>
        <button
          type="submit"
          :disabled="status === 'sending'"
          class="bg-creamwhitebq text-darkorangebq font-semibold px-10 py-4 rounded-full hover:bg-creamyellowbq transition-colors duration-200 disabled:opacity-60"
        >
          {{ status === "sending" ? "Sending…" : "Send Catering Enquiry →" }}
        </button>
      </div>
    </form>
  </div>
</template>

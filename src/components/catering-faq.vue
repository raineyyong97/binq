<script setup lang="ts">
// Catering FAQ — content from Rainey's "Frequently Asked Questions – Binq
// Catering" sheet (Dec 2026), reviewed against the packages and add-on
// prices in catering-options.ts. Edit the questions and answers below.
//
// Each answer is a list of blocks: { p: "paragraph" } or { list: [...] }.
// whatsapp: true adds a tap-to-chat WhatsApp link under the answer;
// book: true adds a link that scrolls to the booking form.
import {
  CATERING_WHATSAPP,
  CATERING_WHATSAPP_URL,
  EXTRA_FLAVOUR_PRICE,
  EXTRA_HOUR_PRICE,
  EXTRA_TOPPING_PRICE,
} from "@/components/catering-options";

type Block = { p: string } | { list: string[] };
interface Faq {
  q: string;
  a: Block[];
  whatsapp?: boolean;
  book?: boolean;
}

const FAQ_GROUPS: { title: string; items: Faq[] }[] = [
  {
    title: "Event Menu",
    items: [
      {
        q: "What desserts are available for catering?",
        a: [
          { p: "Our catering menu features:" },
          { list: ["Korean Shaved Ice (Bingsu)", "Mini Croffles", "Mini Dubai Chewy Cookies"] },
          { p: "Every package includes 1 bingsu flavour and 3 bingsu toppings of your choice. See Steps 3 and 4 above for the flavours and toppings available." },
          { p: "Prefer to have only Mini Croffles or Mini Dubai Chewy Cookies at your event? No problem! WhatsApp us and we'll arrange it." },
        ],
        whatsapp: true,
      },
      {
        q: "What if my guests have food allergies or dietary restrictions?",
        a: [
          { p: "Please let us know before confirming your booking. You can mention it in the Notes box of the booking form." },
          { p: "Our team will be happy to share information about the ingredients used in our products." },
        ],
      },
    ],
  },
  {
    title: "Packages & Pricing",
    items: [
      {
        q: "What is included in every catering package?",
        a: [
          {
            list: [
              "A live bingsu station",
              "2 service crew members (a 3rd crew member is available on request)",
              "3 hours of serving time, during which our team prepares and serves freshly made bingsu",
              "Free transportation to selected areas within Klang Valley (share your event location with us and we'll check whether it's covered)",
            ],
          },
          { p: "Mobile cart availability depends on your package and event date (see below)." },
        ],
      },
      {
        q: "Is the mobile cart included?",
        a: [
          { list: [
            "50 – 100 pax packages: the mobile cart is not included.",
            "100 – 200 pax packages: the mobile cart is included, subject to availability on a first-come, first-served basis.",
          ] },
        ],
      },
      {
        q: "Can I customise my catering package?",
        a: [
          { p: "The packages listed on this page are fixed." },
          { p: "If you have special requests or need a customised arrangement, contact our team and we'll discuss your requirements." },
        ],
        whatsapp: true,
      },
      {
        q: "Which catering package should I choose?",
        a: [
          { p: "Not sure which package is right for your event? Share a little more about your event with us and we'll be happy to recommend a suitable package." },
        ],
        whatsapp: true,
      },
      {
        q: "Can you cater for more than 200 guests?",
        a: [
          { p: "Absolutely! For events with more than 200 guests, choose \"More than 200 guests\" in the booking form or contact us for a customised catering package." },
        ],
        whatsapp: true,
      },
    ],
  },
  {
    title: "Transportation & Add-ons",
    items: [
      {
        q: "Which areas do you cater to?",
        a: [
          { p: "Binq Dessert Catering is currently available for events within Kuala Lumpur and Selangor." },
          { p: "Transportation is free to selected areas within Klang Valley. A flat surcharge of RM200 applies to locations outside our free coverage but within our service areas." },
          { p: "To check whether your event location is covered, WhatsApp us." },
        ],
        whatsapp: true,
      },
      {
        q: "Are there any additional charges or add-ons?",
        a: [
          { p: "Every package includes 1 bingsu flavour and 3 bingsu toppings of your choice. To customise your experience further, these add-ons are available:" },
          {
            list: [
              "Transportation outside our free coverage areas: RM200 (flat rate)",
              `Additional service time: RM${EXTRA_HOUR_PRICE} per hour`,
              `Additional bingsu flavour: RM${EXTRA_FLAVOUR_PRICE}`,
              `Additional toppings: RM${EXTRA_TOPPING_PRICE} per topping`,
              "Tiramisu flavour: extra charge applies (ask us for the price)",
            ],
          },
        ],
      },
    ],
  },
  {
    title: "Booking & Payment",
    items: [
      {
        q: "How do I book?",
        a: [
          { p: "Fill in the booking form above to secure your preferred event date. Our team will get in touch to confirm availability and send you a quotation based on your event requirements." },
        ],
        book: true,
      },
      {
        q: "What are the payment terms?",
        a: [
          {
            list: [
              "A 50% deposit of the total quoted amount is required upon booking confirmation to secure your event date.",
              "The remaining 50% balance must be paid at least 5 days before the event date.",
              "Please send us your payment receipt once payment has been made.",
            ],
          },
        ],
      },
      {
        q: "What are your booking terms?",
        a: [
          {
            list: [
              "All orders must be finalised, with full payment settled, at least 5 days before the event date.",
              "You are responsible for the full confirmed order quantity, regardless of the number of servings consumed. No refunds will be given for unconsumed servings.",
            ],
          },
        ],
      },
      {
        q: "What is your cancellation policy?",
        a: [{ p: "If you cancel after your booking is confirmed, the deposit paid is non-refundable." }],
      },
    ],
  },
];

function scrollToBooking() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}
</script>

<template>
  <section id="faq" class="pt-24 max-w-4xl mx-auto body-font scroll-mt-24">
    <h2 class="header-font font-extrabold text-4xl sm:text-6xl pb-4 text-center">
      Frequently Asked Questions
    </h2>
    <p class="text-lg text-center opacity-90 pb-10 max-w-2xl mx-auto">
      Planning a celebration, corporate event or any special occasion? Here's
      everything you need to know before booking with us.
    </p>

    <div v-for="group in FAQ_GROUPS" :key="group.title" class="pb-10">
      <h3 class="header-font font-semibold text-2xl xl:text-3xl pb-4">{{ group.title }}</h3>
      <div class="space-y-3">
        <details
          v-for="item in group.items"
          :key="item.q"
          class="group bg-darkorangebq rounded-2xl"
        >
          <summary class="flex items-center justify-between gap-4 cursor-pointer list-none px-6 py-5 font-semibold text-lg">
            <span>{{ item.q }}</span>
            <span class="shrink-0 text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden="true">+</span>
          </summary>
          <div class="px-6 pb-6 space-y-3 leading-relaxed opacity-95">
            <template v-for="(block, i) in item.a" :key="i">
              <p v-if="'p' in block">{{ block.p }}</p>
              <ul v-else class="list-disc pl-6 space-y-1">
                <li v-for="li in block.list" :key="li">{{ li }}</li>
              </ul>
            </template>
            <a
              v-if="item.whatsapp"
              :href="CATERING_WHATSAPP_URL"
              target="_blank"
              rel="noopener"
              class="inline-block font-semibold underline"
            >WhatsApp us at {{ CATERING_WHATSAPP }} →</a>
            <a
              v-if="item.book"
              href="#book"
              @click.prevent="scrollToBooking"
              class="inline-block font-semibold underline"
            >Go to the booking form →</a>
          </div>
        </details>
      </div>
    </div>
  </section>
</template>

<style scoped>
/* Hide Safari's default disclosure triangle (we show our own +). */
summary::-webkit-details-marker {
  display: none;
}
</style>

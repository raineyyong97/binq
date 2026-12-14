<script setup lang="ts">
import { computed } from "vue";
import { getImageUrl } from "@/util/image";
import CateringBookingForm from "@/components/catering-booking-form.vue";
import {
  CATERING_VIDEO_MP4,
  CATERING_VIDEO_YOUTUBE_URL,
  FLAVOURS,
  TOPPINGS,
} from "@/components/catering-options";

// Turns any normal YouTube link (youtu.be/ID, youtube.com/watch?v=ID,
// youtube.com/shorts/ID) into the embeddable form.
const youtubeEmbedUrl = computed(() => {
  const m = CATERING_VIDEO_YOUTUBE_URL.match(
    /(?:youtu\.be\/|v=|\/shorts\/|\/embed\/)([\w-]{11})/
  );
  return m ? `https://www.youtube-nocookie.com/embed/${m[1]}?rel=0` : "";
});

// "Register" button: scroll straight to the booking form. Done in code rather
// than relying on the #book link alone, which didn't respond on iPhone Safari.
function scrollToBooking() {
  document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

const GALLERY = [
  { imageName: "catering-1", alt: "The Binq team at a catered Chinese New Year event" },
  { imageName: "catering-2", alt: "Guests posing in festive attire at a Binq-catered celebration" },
  { imageName: "catering-3", alt: "The Binq Korean shaved ice cart set up at an event venue" },
  { imageName: "catering-4", alt: "The Binq catering cart serving guests at a corporate event" },
];
</script>

<template>
  <div class="bg-orangebq py-32 px-12 sm:px-14 md:px-20 text-creamwhitebq">
    <div class="flex flex-col lg:flex-row lg:justify-between mb-20">
      <div class="w-full lg:w-[45%] flex flex-col">
        <h1
          class="header-font font-extrabold text-5xl sm:text-7xl xl:text-8xl xxl:text-10xl pb-4"
        >
          We Do Catering Too!
        </h1>
        <p class="body-font text-xl xl:text-2xl tracking-wide pb-6">
          Live bingsu station for weddings, corporate events, and
          celebrations — starting from <span class="font-bold">RM2,000</span>.
        </p>
        <a
          href="#book"
          @click.prevent="scrollToBooking"
          class="inline-block self-start bg-creamwhitebq text-darkorangebq font-semibold body-font px-8 py-4 rounded-full hover:bg-creamyellowbq transition-colors duration-200"
        >
          Register for Our Catering →
        </a>

        <div class="grid grid-cols-2 gap-4 mt-12 flex-1">
          <picture v-for="photo in GALLERY.slice(2)" :key="photo.imageName" class="block h-full min-h-[140px]">
            <img
              :src="getImageUrl(photo.imageName, 'catering')"
              :alt="photo.alt"
              class="w-full h-full object-cover rounded-2xl"
            />
          </picture>
        </div>
      </div>

      <div class="w-full lg:w-[48%] mt-16 lg:mt-0">
        <div class="grid grid-cols-1 gap-4 h-full">
          <picture v-for="photo in GALLERY.slice(0, 2)" :key="photo.imageName" class="block">
            <img
              :src="getImageUrl(photo.imageName, 'catering')"
              :alt="photo.alt"
              class="w-full h-[260px] sm:h-[340px] object-cover rounded-2xl"
            />
          </picture>
        </div>
      </div>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-8 body-font">
      <div class="bg-darkorangebq rounded-2xl p-8">
        <p class="font-semibold text-2xl xl:text-3xl pb-4 header-font">
          Step 1 — Choose Your Number of Pax
        </p>
        <p class="font-semibold pb-2">50 – 100 pax</p>
        <p class="font-semibold pb-2">100 – 200 pax</p>
        <p class="font-semibold pb-2">More than 200 pax</p>
      </div>

      <div class="bg-darkorangebq rounded-2xl p-8">
        <p class="font-semibold text-2xl xl:text-3xl pb-4 header-font">
          Step 2 — Choose 1 Flavour
        </p>
        <p class="leading-relaxed">{{ FLAVOURS.join(" · ") }}</p>
        <p class="text-sm opacity-80 pt-3">Add a 2nd flavour for RM250. Tiramisu has an extra charge.</p>
      </div>

      <div class="bg-darkorangebq rounded-2xl p-8">
        <p class="font-semibold text-2xl xl:text-3xl pb-4 header-font">
          Step 3 — Choose 3 Toppings
        </p>
        <p class="leading-relaxed">{{ TOPPINGS.join(" · ") }}</p>
        <p class="text-sm opacity-80 pt-3">Extra toppings RM100 each.</p>
      </div>
    </div>

    <p class="body-font text-lg xl:text-xl tracking-wide pt-12 text-center opacity-90">
      Perfect for corporate events, weddings, and celebrations. Reach out for
      add-on flavours or extended serving hours.
    </p>

    <!-- How our catering works (video). Hidden until a video is set in catering-options.ts -->
    <section v-if="youtubeEmbedUrl || CATERING_VIDEO_MP4" class="pt-24 max-w-4xl mx-auto">
      <h2 class="header-font font-extrabold text-4xl sm:text-6xl pb-6 text-center">
        See How It Works
      </h2>
      <div class="aspect-video rounded-2xl overflow-hidden bg-darkorangebq">
        <iframe
          v-if="youtubeEmbedUrl"
          :src="youtubeEmbedUrl"
          title="How Binq catering works"
          class="w-full h-full"
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen
        ></iframe>
        <video v-else :src="CATERING_VIDEO_MP4" controls playsinline preload="metadata" class="w-full h-full object-cover"></video>
      </div>
    </section>

    <!-- Booking form -->
    <section id="book" class="pt-24 max-w-5xl mx-auto scroll-mt-24">
      <h2 class="header-font font-extrabold text-4xl sm:text-6xl pb-3 text-center">
        Book Your Event
      </h2>
      <p class="body-font text-lg text-center pb-10 opacity-90">
        Tell us about your event and we'll get back to you with a quote.
      </p>
      <CateringBookingForm />
    </section>
  </div>
</template>

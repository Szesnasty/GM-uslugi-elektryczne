<template>
  <div class="flex min-h-screen flex-col bg-graphite-900">
    <a
      href="#tresc"
      class="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-amp-500 focus:px-4 focus:py-2.5 focus:font-display focus:font-semibold focus:text-graphite-950"
    >
      Przejdź do treści
    </a>

    <AppHeader />

    <main id="tresc" class="flex-1">
      <slot />
    </main>

    <AppFooter />
    <CallBar />
  </div>
</template>

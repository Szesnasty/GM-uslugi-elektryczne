<script setup lang="ts">
const { firmaLd, faqLd } = useDaneStrukturalne()

useMeta({
  tytul: 'Elektryk Białystok — instalacje elektryczne, pomiary, awarie',
  opis:
    'GM Usługi Elektryczne Grzegorz Markiewicz — instalacje elektryczne w domach, '
    + 'modernizacje starych instalacji, pomiary z protokołem, instalacje odgromowe i awarie. '
    + 'Białystok, Juchnowiec Kościelny i powiat białostocki. Bezpłatna wycena.',
  sciezka: '/',
})

useJsonLd(firmaLd, faqLd)
</script>

<template>
  <SectionHero />
  <SectionAtuty />
  <SectionUslugi />
  <SectionOMnie />
  <SectionProces />
  <SectionRealizacje />
  <SectionObszar />
  <SectionOpinie />
  <SectionFaq />
  <SectionKontakt />
</template>

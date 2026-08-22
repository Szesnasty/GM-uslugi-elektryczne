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
  <!-- Jeden element w korzeniu: <Transition> przy przejściach między stronami
       nie potrafi animować fragmentu z wieloma węzłami — nawigacja kliencka
       kończyła się wtedy pustą stroną. -->
  <div>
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
  </div>
</template>

<template>
  <!-- The whole story in one picture: a ship riding high, its red waterline in the air, and two men who see it. -->
  <svg class="cover" :viewBox="$q.screen.lt.sm ? '262 -330 560 1130' : '0 0 1200 800'" :preserveAspectRatio="$q.screen.lt.sm ? 'xMidYMax slice' : 'xMaxYMax slice'" aria-hidden="true">
    <rect y="-600" width="1200" height="1400" fill="var(--sky-1)" />
    <path d="M0 330 L1200 250 V800 H0Z" fill="var(--sky-2)" opacity=".35" />

    <!-- far Manhattan -->
    <path fill="var(--city-1)" d="M0 610V500h34v-40h30v60h26V430h22v-26h18v26h20v110h30v-60h40v-34h26v90h28V400h16v-34h14v-30h10v-46h4v46h10v30h14v34h16v140h30v-90h36v50h30V470h34v70h30v-46h44v66h36v-36h50v86z" />
    <path fill="var(--city-2)" d="M0 640v-70h50v-34h40v50h44v-70h36v80h44v-40h54v-50h30v74h50v-34h40v50h60v-64h34v54h50v-28h46v44h60v38z" />
    <g fill="var(--lamp)" opacity=".75">
      <rect v-for="(w, i) in windows" :key="i" :x="w[0]" :y="w[1]" width="4" height="6" />
    </g>

    <!-- harbour -->
    <rect y="636" width="1200" height="164" fill="var(--sea)" />
    <g stroke="var(--city-1)" stroke-width="2" opacity=".6">
      <path d="M40 662h120M210 676h70M330 658h90M470 680h110M90 700h60" />
    </g>

    <!-- the Meridian Star: hull, rail on its posts, anchor hanging from the hawsehole, mooring rope to the bollard -->
    <g transform="translate(34 0)">
      <path d="M612 214L1200 120V676H742C706 560 654 380 612 214Z" fill="var(--hull)" />
      <path d="M612 214L742 676H796C760 540 706 350 668 205Z" fill="var(--hull-lit)" opacity=".75" />
      <path d="M690 494H1200V640H732Z" fill="var(--lipstick)" /><path d="M690 494L732 640H782L744 494Z" fill="#8e2438" /><path d="M690 494H1200" stroke="var(--hull-lit)" stroke-width="3" />
      <g fill="none" stroke="var(--hull-lit)" stroke-width="4"><path d="M616 178L1200 85M616 195L1200 102" /><path v-for="i in 12" :key="i" :d="`M${566 + i * 50} ${230 - i * 8}V${186 - i * 8}`" /></g>
      <g fill="var(--hull-lit)"><circle cx="850" cy="300" r="9" /><circle cx="920" cy="290" r="9" /><circle cx="990" cy="280" r="9" /></g>
      <circle cx="744" cy="312" r="11" fill="var(--hull-lit)" /><circle cx="744" cy="312" r="5" fill="var(--hull)" />
      <g fill="none" stroke="var(--hull-lit)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M744 312V384M732 338H756M718 362Q722 384 744 386Q766 384 770 362" /><path d="M712 372L718 360L727 369M776 372L770 360L761 369" stroke-width="5" /></g>
    </g>
    <g v-if="$q.screen.gt.xs"><circle cx="694" cy="296" r="7" fill="var(--hull)" /><path fill="none" stroke="var(--hull)" stroke-width="5" d="M694 296C610 500 480 640 370 700" /></g>

    <!-- the lamp: base, post, arm, shade and bulb are one piece, and the light starts at the bulb -->
    <path fill="var(--lamp)" opacity=".2" d="M524 430H572L850 800H330Z" /><path fill="var(--lamp)" opacity=".28" d="M534 430H562L700 800H430Z" />
    <path fill="var(--figure)" d="M0 716H1200V800H0Z" opacity=".55" />
    <path d="M588 744V432Q588 392 562 392Q548 392 548 412" fill="none" stroke="var(--figure)" stroke-width="13" /><path d="M570 748L578 716H598L606 748Z" fill="var(--figure)" />
    <path d="M538 402H558L580 432H516Z" fill="var(--figure)" /><path d="M526 431H570Q566 443 548 443T526 431Z" fill="var(--lamp)" />

    <!-- the man, and the light of the lamp along his side -->
    <path fill="var(--figure)" opacity=".5" d="M462 752L300 800H424L534 752Z" />
    <g transform="translate(440 521) scale(1.12)">
      <PaperFigure who="man" fill="var(--figure)" />
      <path d="M69 25Q78 26 85 30M71 63C80 65 86 68 89.500 77C94 90 97 102 97 112C96 120 91 127 84 132L87.500 169" fill="none" stroke="var(--lamp)" stroke-width="2.600" stroke-linejoin="round" />
    </g>
    <!-- his partner, reading from a notebook he holds in his hand -->
    <path fill="var(--figure)" opacity=".45" d="M632 752L700 800H806L704 752Z" />
    <g transform="translate(722 529) scale(-1.08 1.08)">
      <PaperFigure who="reach" fill="var(--figure)" />
      <path d="M96 74L116 80L109 104L89 98Z" fill="#c9d6d3" /><path d="M99 82L111 85.500M97 88L109 91.500" stroke="var(--figure)" stroke-width="1.600" />
      <path d="M80 76L88 112L101 101" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M69 25Q78 26 85 30M71 63Q82 66 87 74M93 116Q97 113 105 107M84 130L87.500 169" fill="none" stroke="var(--lamp)" stroke-width="2.600" stroke-linecap="round" />
    </g>

    <!-- the bollard that holds the rope -->
    <path d="M352 746V704H342V692H398V704H388V746Z" fill="var(--figure)" />
  </svg>
</template>

<script setup>
import { PaperFigure } from './figures.js'

/** Lit windows of the near row of houses, away from the words. */
const windows = [[20, 600], [62, 622], [150, 612], [236, 596], [286, 566], [300, 610], [392, 606], [404, 612], [440, 612], [470, 616], [520, 612], [560, 590], [630, 618]]
</script>

<style scoped>
.cover { width: 100%; height: 100%; display: block; }
</style>

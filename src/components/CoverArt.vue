<template>
  <!-- The whole story in one picture: a ship riding high, its red waterline in the air, and two men who see it. -->
  <svg class="cover" :viewBox="$q.screen.lt.sm ? '262 -330 560 1130' : '0 0 1200 800'" :preserveAspectRatio="$q.screen.lt.sm ? 'xMidYMax slice' : 'xMaxYMax slice'" aria-hidden="true">
    <rect y="-600" width="1200" height="1400" fill="var(--sky-1)" />
    <path d="M0 330 L1200 250 V800 H0Z" fill="var(--sky-2)" />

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

    <!-- the Meridian Star -->
    <g transform="translate(34 0)">
    <path fill="var(--hull)" d="M612 214 L1200 120 V676 H742 C706 560 654 380 612 214Z" />
    <path fill="var(--hull-lit)" d="M612 214 L742 676 H796 C760 540 706 350 668 205Z" opacity=".75" />
    <path fill="var(--lipstick)" d="M690 494 L1200 494 V640 H732Z" />
    <path fill="#8e2438" d="M690 494 L732 640 H782 L744 494Z" />
    <path stroke="var(--hull-lit)" stroke-width="3" d="M690 494H1200" />
    <g fill="var(--hull-lit)"><circle cx="830" cy="300" r="9" /><circle cx="900" cy="290" r="9" /><circle cx="970" cy="280" r="9" /></g>
    <path fill="none" stroke="var(--hull-lit)" stroke-width="5" d="M716 330 q22 6 20 40 m-14 -8 q14 22 30 0" />
    <path fill="none" stroke="var(--hull-lit)" stroke-width="4" d="M660 212V178H1200" opacity=".7" />
    </g>
    <path v-if="$q.screen.gt.xs" fill="none" stroke="var(--hull)" stroke-width="5" d="M640 262 C560 470 470 640 404 712" />

    <!-- lamp and light -->
    <path fill="var(--lamp)" opacity=".2" d="M548 424 L330 800 H850Z" />
    <path fill="var(--lamp)" opacity=".28" d="M548 424 L430 800 H700Z" />
    <path fill="var(--figure)" d="M0 716H1200V800H0Z" opacity=".55" />
    <path fill="var(--figure)" d="M596 740V416q0-22-22-22h-30v10h26q16 0 16 16V740z" />
    <path fill="var(--figure)" d="M526 406h44l10 20h-64z" />
    <ellipse cx="548" cy="428" rx="26" ry="6" fill="var(--lamp)" />

    <!-- the man -->
    <path fill="var(--figure)" opacity=".5" d="M478 752 L300 800 H410 L506 752Z" />
    <g fill="var(--figure)">
      <path d="M452 560q22-14 46-12q28 0 44 14q6 60 4 96l8 44h-22l2 52h-24l-10-46l-12 46h-24l4-54l-18-2q-8-70 2-138z" />
      <path d="M454 566q-20 30-18 82l10 22q10-4 12-10l2-60z" />
      <path d="M480 552q-4-22 0-32h34q6 12 0 32q-16 10-34 0z" />
      <path d="M458 522q14-10 24-12q2-26 16-26q6 4 12 0q14 0 14 26q14 4 22 12q-40 10-88 0z" />
      <path d="M474 548l24 14l24-14l8 22l-32 6l-30-6z" />
    </g>
    <path stroke="var(--lamp)" stroke-width="3" fill="none" opacity=".9" d="M524 512q12 3 20 9M542 566q5 50 4 92l7 42" />
    <!-- his partner, leaning on the lamp post -->
    <path fill="var(--figure)" opacity=".45" d="M652 750 L790 800 H700 L632 752Z" />
    <g fill="var(--figure)">
      <path d="M622 578q18-13 38-12q23 0 36 13q8 34 6 74l-9 3l-1 18l-10 78h-20l-3-62l-9-22l-10 30l-14 54l-19-1l9-72l2-34q-4-36 4-67z" />
      <path d="M622 580q-9 24-6 44l24 14l5-13l-13-11l6-24z" />
      <path d="M646 560q-4-20 0-28h28q6 12 1 28q-14 9-29 0z" />
      <path d="M628 531q12-8 20-10q1-22 13-22q5 3 10 0q12 1 13 23q11 4 17 11q-34 7-73-2z" />
      <path d="M602 742h32v8h-36zM662 744h32v8h-32z" />
    </g>
    <path d="M628 606l22-8l6 22l-22 8z" fill="var(--hull-lit)" />
    <path stroke="var(--lamp)" stroke-width="3" fill="none" opacity=".9" d="M650 519q-10 3-19 9M628 580q-7 20-6 40" />
    <rect x="352" y="704" width="36" height="40" fill="var(--figure)" /><rect x="342" y="696" width="56" height="12" fill="var(--figure)" />
  </svg>
</template>

<script setup>
const windows = [[74, 470], [112, 450], [120, 480], [170, 560], [232, 480], [262, 520], [330, 430], [342, 470], [330, 500], [420, 520], [480, 500], [20, 600],
  [66, 556], [150, 540], [152, 570], [286, 540], [300, 566], [392, 570], [520, 580], [604, 560], [560, 590], [440, 590]]
  .filter(([x, y]) => x > 380 || y < 440 || y > 595) // keep the lights out from behind the words
</script>

<style scoped>
.cover { width: 100%; height: 100%; display: block; }
</style>

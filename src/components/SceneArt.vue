<template>
  <!-- The same flat inks as the cover, so every picture follows the night and morning themes by itself. -->
  <svg class="art" viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <g id="art-man">
        <path d="M4 66q22-14 46-12q28 0 44 14q6 60 4 96l8 44h-22l2 52h-24l-10-46l-12 46h-24l4-54l-18-2q-8-70 2-138z" />
        <path d="M32 58q-4-22 0-32h34q6 12 0 32q-16 10-34 0zM10 28q14-10 24-12q2-26 16-26q6 4 12 0q14 0 14 26q14 4 22 12q-40 10-88 0z" />
      </g>
      <g id="art-woman">
        <path d="M38 40q12-8 24 0q14 8 14 40l-4 30q14 40 22 140H6q8-100 22-140l-4-30q0-32 14-40z" />
        <path d="M36 14q0-18 14-18t14 18q0 20-14 24q-14-4-14-24z" />
      </g>
    </defs>
    <rect width="800" height="340" fill="var(--sky-1)" />

    <template v-if="id === 'morgue'">
      <rect width="800" height="250" fill="var(--sky-2)" />
      <g v-for="r in 3" :key="r"><g v-for="c in 6" :key="c">
        <rect :x="250 + c * 82" :y="r * 76 - 62" width="76" height="70" fill="var(--city-1)" /><rect :x="274 + c * 82" :y="r * 76 - 22" width="28" height="5" fill="var(--hull)" />
      </g></g>
      <rect y="250" width="800" height="90" fill="var(--city-2)" />
      <path d="M330 0V34" stroke="var(--figure)" stroke-width="4" /><path d="M296 52q34-34 68 0z" fill="var(--figure)" />
      <path d="M300 52h60L520 340H140z" fill="var(--lamp)" opacity=".22" />
      <path d="M210 226q60-26 130-20q60-22 96 6l38 6v14H204z" fill="#e9efe9" /><path d="M204 232h274v10H204z" fill="var(--figure)" /><path d="M226 242v70M456 242v70" stroke="var(--figure)" stroke-width="7" />
      <path d="M470 206q14-14 18 4l-2 20h-16z" fill="#d9b595" /><path d="M484 222l22 14l-8 16l-20-14z" fill="var(--taxi)" />
      <use href="#art-man" transform="translate(86 92) scale(.95)" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'club'">
      <rect width="800" height="340" fill="var(--hull)" />
      <path d="M560 0L410 300h240z" fill="var(--lamp)" opacity=".28" /><path d="M560 0L460 300h140z" fill="var(--lamp)" opacity=".28" />
      <rect y="286" width="800" height="54" fill="var(--figure)" /><path d="M330 286h420v14H330z" fill="var(--lipstick)" />
      <use href="#art-woman" transform="translate(482 62) scale(.92)" fill="#1f5946" /><path d="M516 62q12-16 26 0q6 16-2 26l-22 0q-8-12-2-26z" fill="#b4482c" /><path d="M520 74q8-6 16 2l-2 16q-6 6-12 0z" fill="#f0cfb4" />
      <path d="M472 286V112l22-8" stroke="#c9d6d3" stroke-width="4" fill="none" /><circle cx="496" cy="102" r="8" fill="#c9d6d3" />
      <path d="M640 206q60-34 110 0v80H640z" fill="var(--hull-lit)" /><path d="M640 224h110v8H640z" fill="#e9efe9" />
      <g fill="var(--figure)"><path d="M40 340v-60q24-26 48 0v60zM50 262a14 16 0 1 1 28 0a14 16 0 1 1-28 0zM150 340v-44q24-26 48 0v44zM160 278a14 16 0 1 1 28 0a14 16 0 1 1-28 0zM290 340v-50q24-26 48 0v50z" /><path d="M296 262q18-8 36 0q-2-20-8-20q-10-4-20 0q-6 0-8 20zM300 262h28v16q-14 14-28 0z" /></g>
      <g fill="var(--lamp)"><path d="M108 300h28l-6-14h-16zM232 312h28l-6-14h-16z" /></g><path d="M20 60q90-40 180 0t180-10M60 120q70-30 150 0t160-6" stroke="var(--hull-lit)" stroke-width="10" fill="none" opacity=".35" stroke-linecap="round" />
    </template>

    <template v-else-if="id === 'penn'">
      <rect width="800" height="340" fill="var(--sky-2)" />
      <g fill="none" stroke="var(--city-2)" stroke-width="8"><path v-for="i in 4" :key="i" :d="`M${i * 200 - 200} 210V120a100 100 0 0 1 200 0V210`" /></g>
      <g stroke="var(--city-2)" stroke-width="2" opacity=".8"><path v-for="i in 32" :key="i" :d="`M${i * 25} 0V${40 + 60 * Math.abs(Math.sin(i * Math.PI / 8))}`" /></g>
      <g fill="var(--lamp)" opacity=".2"><path d="M80 20h50L330 340H200zM280 20h50L560 340H430zM480 20h50L790 340H660z" /></g>
      <rect y="262" width="800" height="78" fill="var(--city-1)" />
      <circle cx="400" cy="70" r="32" fill="var(--figure)" /><circle cx="400" cy="70" r="25" fill="#e9efe9" /><path d="M400 70V52M400 70l13 7" stroke="var(--figure)" stroke-width="4" />
      <g v-for="r in 3" :key="'r' + r"><rect v-for="c in 6" :key="c" :x="520 + c * 40" :y="110 + r * 48" width="36" height="44" :fill="r === 2 && c === 3 ? 'var(--taxi)' : 'var(--hull)'" /></g>
      <g fill="var(--figure)"><path v-for="(x, i) in [40, 92, 150, 236, 300, 352]" :key="x" :d="`M${x} ${300 + (i % 3) * 6}v-52q14-18 28 0v52zM${x + 5} ${236 + (i % 3) * 6}a9 10 0 1 1 18 0a9 10 0 1 1-18 0z`" opacity=".7" /></g>
      <use href="#art-man" transform="translate(572 126) scale(.8)" fill="var(--figure)" />
      <path d="M440 330v-68q12-14 24 0v68zM441 250q11-14 22 0zM436 252h32v4h-32z" fill="var(--city-2)" />
    </template>

    <template v-else-if="id === 'tower'">
      <rect width="800" height="340" fill="var(--hull)" /><rect x="60" y="24" width="680" height="232" fill="var(--sky-2)" />
      <path fill="var(--city-1)" d="M60 256v-70h40v-40h34v60h36v-90h20v-24h12v24h20v110h34v-60h40v-36h26v80h40v-100h12v-30h8v-36h4v36h8v30h12v120h40v-76h34v40h40v-70h30v60h46v-40h36v72h24v40z" />
      <path fill="var(--city-2)" d="M60 256v-30h70v-26h40v30h80v-44h40v34h90v-20h50v30h80v-50h30v40h70v-24h40v30h90v30z" />
      <g fill="var(--lamp)"><rect v-for="i in 46" :key="i" :x="70 + (i * 149) % 660" :y="150 + (i * 53) % 98" width="4" height="6" :opacity="i % 3 ? .9 : .4" /></g>
      <path d="M286 24V256M514 24V256M60 140H740" stroke="var(--hull)" stroke-width="9" />
      <rect y="256" width="800" height="84" fill="var(--figure)" /><path d="M0 286h800" stroke="var(--lipstick)" stroke-width="16" />
      <use href="#art-man" transform="translate(338 70) scale(.86)" fill="var(--figure)" /><path d="M338 60h84v44h-84z" fill="none" />
      <path d="M428 156h16l-3 20h-10z" fill="var(--taxi)" />
      <path d="M690 316v-60q0-10 8-10t8 8" fill="none" stroke="#c9d6d3" stroke-width="5" /><path d="M676 288h40l-6 46h-28z" fill="var(--hull-lit)" />
      <path d="M96 300q50-60 110 0v30H96z" fill="var(--hull-lit)" />
    </template>

    <template v-else-if="id === 'bridge'">
      <path d="M0 190h800v150H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M0 190v-60h40v-30h30v50h40v-70h24v-20h10v20h20v90h40v-40h40v60zM560 190v-50h40v-36h30v50h40v-80h30v60h40v-30h60v86z" />
      <g fill="var(--lamp)" opacity=".8"><rect v-for="i in 20" :key="i" :x="i < 11 ? i * 22 : 330 + i * 23" :y="120 + (i * 31) % 62" width="4" height="6" /></g>
      <path fill="var(--hull)" d="M280 0h240v340H452V130q0-54-26-70q-26 16-26 70h0q0-54-26-70q-26 16-26 70v210h-68z" transform="translate(0 -20)" /><path fill="var(--hull)" d="M390 40h20v300h-20z" />
      <g stroke="var(--hull-lit)" stroke-width="2.500" fill="none"><path v-for="i in 9" :key="i" :d="`M300 ${10 + i * 6}L${-60 + i * 34} 300M500 ${10 + i * 6}L${860 - i * 34} 300`" /></g>
      <path d="M0 40Q180 60 300 0M800 40Q620 60 500 0" stroke="var(--hull-lit)" stroke-width="8" fill="none" />
      <path d="M340 340L388 232h24l48 108z" fill="var(--city-2)" /><path d="M0 300L800 300V340H0z" fill="var(--figure)" />
      <path d="M560 210v96M552 210h16l4-14h-24z" stroke="var(--figure)" stroke-width="5" fill="var(--lamp)" /><path d="M548 206L470 340H650z" fill="var(--lamp)" opacity=".22" />
      <use href="#art-woman" transform="translate(556 180) scale(.52)" fill="var(--figure)" /><use href="#art-man" transform="translate(182 160) scale(.62)" fill="var(--figure)" />
      <path d="M0 226q200-26 420 4t380-10v46q-220 26-420 0t-380 10z" fill="var(--sky-2)" opacity=".5" />
    </template>

    <template v-else-if="id === 'pier'">
      <path d="M0 240h800v100H0z" fill="var(--sea)" /><path d="M0 96L560 60q-16 120-60 200H0z" fill="var(--hull)" /><!-- no red band: tonight she sits deep -->
      <path d="M60 96V20h60v70M150 88V40h120v40" fill="var(--hull-lit)" /><g fill="var(--lamp)"><circle v-for="i in 5" :key="i" :cx="150 + i * 22" cy="60" r="4" /></g>
      <path d="M700 340V30L440 8M700 60L540 18M700 30l40 60" stroke="var(--figure)" stroke-width="9" fill="none" /><path d="M452 10v84" stroke="var(--figure)" stroke-width="3" /><path d="M400 118l52-26 52 26" stroke="var(--figure)" stroke-width="3" fill="none" />
      <rect x="386" y="118" width="132" height="34" fill="#a98758" /><path d="M452 122v26M439 135h26" stroke="var(--lipstick)" stroke-width="8" />
      <rect y="284" width="800" height="56" fill="var(--figure)" /><path d="M0 284h800v7H0z" fill="#e9efe9" opacity=".7" />
      <path d="M786 70L520 340H800z" fill="var(--lamp)" opacity=".24" />
      <use href="#art-man" transform="translate(566 146) scale(.6)" fill="var(--figure)" />
      <g fill="#fff"><circle v-for="i in 60" :key="i" :cx="(i * 137) % 800" :cy="(i * 71) % 330" :r="1 + i % 3" opacity=".7" /></g>
    </template>

    <template v-else-if="id === 'airport'">
      <path d="M0 226h800v114H0z" fill="#dfe8e8" opacity=".85" /><path d="M0 226h800v12H0z" fill="var(--city-1)" />
      <path d="M150 150q-20-34 60-40h420q60 2 70-52l34-8q0 80-26 104q-40 18-120 18H230q-64 0-80-22z" fill="var(--hull-lit)" /><path d="M150 152q260 18 556 0q-30 20-114 20H230q-64 0-80-20z" fill="var(--hull)" />
      <path d="M300 160L470 214h60L420 156z" fill="var(--hull)" /><g fill="var(--figure)"><path d="M322 164h50v18h-50zM384 182h50v18h-50z" /></g><g stroke="#e9efe9" stroke-width="3" opacity=".6"><path d="M320 140v68M382 158v68" /></g>
      <g fill="var(--lamp)"><rect v-for="i in 12" :key="i" :x="206 + i * 32" y="124" width="12" height="12" rx="4" /></g><path d="M230 170v44M560 170v44" stroke="var(--figure)" stroke-width="6" /><circle cx="230" cy="218" r="11" fill="var(--figure)" /><circle cx="560" cy="218" r="11" fill="var(--figure)" />
      <path d="M640 118h34v46l84 108h-34L640 170z" fill="var(--city-2)" /><path d="M640 118h34v46" fill="var(--lamp)" />
      <use href="#art-woman" transform="translate(452 144) scale(.68)" fill="var(--figure)" /><path d="M468 210h34v16h-34z" fill="#a8552f" /><use href="#art-man" transform="translate(132 142) scale(.7)" fill="var(--figure)" />
      <g fill="var(--lamp)"><circle v-for="i in 9" :key="i" :cx="i * 92 - 40" cy="246" r="4" /></g><g fill="#fff"><circle v-for="i in 70" :key="i" :cx="(i * 151) % 800" :cy="(i * 67) % 330" :r="1 + i % 3" opacity=".75" /></g>
    </template>

    <template v-else-if="id === 'cemetery'">
      <path d="M0 150h800v90H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M480 150v-30h24v-34h16v-20h6v20h14v50h30v-40h24v54h26v-34h20v34h40v-22h30v22z" /><path d="M120 158l70 0-10 14h-50zM140 158v-16h16v16z" fill="var(--hull)" />
      <path d="M0 236Q300 150 800 262V340H0z" fill="var(--park)" /><path d="M0 290Q360 220 800 312V340H0z" fill="var(--city-2)" />
      <path d="M690 262V120M690 190l-50-46M690 160l44-40M690 140l-24-50" stroke="var(--figure)" stroke-width="10" fill="none" /><path d="M690 150l-70-10M700 130l60 6" stroke="var(--figure)" stroke-width="4" />
      <g fill="var(--hull-lit)"><path v-for="(p, i) in [[90, 214], [190, 200], [560, 214], [620, 236], [250, 230]]" :key="i" :d="`M${p[0]} ${p[1] + 44}v-34q14-18 28 0v34z`" /></g>
      <path d="M370 296v-74q34-40 68 0v74z" fill="#dfe6e3" /><path d="M384 236h40M384 248h40M390 260h28" stroke="var(--hull-lit)" stroke-width="3" />
      <g fill="#7d5aa6"><circle v-for="i in 11" :key="i" :cx="382 + (i * 17) % 46" :cy="284 + (i * 7) % 14" r="6" /></g><path d="M388 292h36l-10 18h-16z" fill="#e9efe9" />
      <use href="#art-man" transform="translate(262 128) scale(.72)" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'island'">
      <path d="M0 214h800v126H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M600 214v-60h20v-40h18v-30h8v-30h4v30h8v30h20v70h24v-50h24v60h26v-34h20v54z" />
      <path d="M96 214v-70h90V94h208v50h90v70z" fill="var(--lipstick)" /><path d="M96 144h90v8H96zM394 144h90v8h-90zM186 94h208v9H186z" fill="#e9dcc8" />
      <g fill="#e9dcc8"><path d="M176 94V50h22v44zM230 94V50h18v44zM332 94V50h18v44zM382 94V50h22v44z" /></g><g fill="var(--hull-lit)"><path d="M172 50q15-34 30 0zM226 50q13-30 26 0zM328 50q13-30 26 0zM378 50q15-34 30 0z" /></g>
      <g fill="var(--lamp)"><path v-for="i in 3" :key="i" :d="`M${160 + i * 50} 190v-46q20-28 40 0v46z`" /><rect v-for="i in 3" :key="'a' + i" :x="84 + i * 26" y="166" width="12" height="24" /><rect v-for="i in 3" :key="'b' + i" :x="382 + i * 26" y="166" width="12" height="24" /></g>
      <path d="M60 214h460v12H60z" fill="var(--figure)" /><path d="M560 262h170l-24 34H584zM610 262v-30h66v30zM640 232v-26h14v26z" fill="var(--hull)" /><path d="M556 262h176v6H556z" fill="var(--lamp)" />
      <g fill="none" stroke="#e9efe9" stroke-width="3.500" stroke-linecap="round"><path v-for="(p, i) in [[540, 60], [590, 40], [500, 110], [70, 60], [130, 30], [660, 180]]" :key="i" :d="`M${p[0]} ${p[1]}q8-10 14 0q6-10 14 0`" /></g>
      <path d="M40 300h160M300 320h120M600 318h140" stroke="var(--city-1)" stroke-width="3" />
    </template>

    <template v-else-if="id === 'clock'">
      <rect width="800" height="340" fill="var(--sky-2)" /><g fill="var(--lamp)" opacity=".85"><path v-for="i in 3" :key="i" :d="`M${i * 220 - 110} 170V70q50-70 100 0V170z`" /></g>
      <g stroke="var(--sky-2)" stroke-width="4"><path v-for="i in 3" :key="i" :d="`M${i * 220 - 60} 20V170M${i * 220 - 110} 100h100M${i * 220 - 110} 136h100`" /></g>
      <g fill="var(--lamp)" opacity=".2"><path d="M110 170h100L420 340H280zM330 170h100L640 340H500zM550 170h100L800 300v40H720z" /></g>
      <g fill="#e9efe9"><circle v-for="i in 26" :key="i" :cx="(i * 97) % 800" :cy="(i * 29) % 60" :r="1 + i % 2" /></g><path d="M20 30L90 14L160 40L250 20M560 18L640 40L720 12" stroke="#e9efe9" stroke-width="1" fill="none" opacity=".6" />
      <rect y="272" width="800" height="68" fill="var(--city-1)" /><path d="M330 272h140v-44H330zM344 228h112v-12H344z" fill="var(--figure)" /><path d="M394 216v-26h12v26z" fill="var(--taxi)" />
      <circle cx="400" cy="158" r="36" fill="var(--taxi)" /><circle cx="400" cy="158" r="28" fill="#eef2ee" /><path d="M400 158l-10-19M400 158v-24" stroke="var(--figure)" stroke-width="4" stroke-linecap="round" /><ellipse cx="358" cy="158" rx="7" ry="30" fill="var(--taxi)" /><ellipse cx="442" cy="158" rx="7" ry="30" fill="var(--taxi)" />
      <use href="#art-man" transform="translate(528 118) scale(.78)" fill="var(--figure)" /><path d="M520 320V214q0-9 8-9t8 7" fill="none" stroke="var(--figure)" stroke-width="5" />
      <path d="M640 326v-58q18-24 36 0v58z" fill="#3b5f8c" /><circle cx="658" cy="246" r="12" fill="#f0cfb4" /><path d="M643 242q14-20 32-2z" fill="var(--lipstick)" /><rect x="682" y="296" width="40" height="28" fill="#a98758" />
      <use href="#art-man" transform="translate(168 110) scale(.82)" fill="var(--figure)" />
    </template>
  </svg>
</template>

<script setup>
defineProps({ id: { type: String, required: true } })
</script>

<style scoped>
.art { display: block; width: 100%; height: 100%; }
</style>

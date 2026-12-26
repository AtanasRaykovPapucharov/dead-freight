<template>
  <!-- The second album of pictures, drawn on the same 800 by 340 sheet as SceneArt.vue and by the same house rule: nothing floats. -->
  <g>
    <template v-if="id === 'office'">
      <rect width="800" height="340" fill="var(--city-2)" /><rect y="276" width="800" height="64" fill="var(--figure)" />
      <path d="M56 26H300V200H56z" fill="var(--sky-1)" /><path d="M56 200V130H96V96H140V146H170V200zM214 200V120H246V84H300V200z" fill="var(--city-1)" /><path d="M196 66H262V200H196z" fill="var(--hull)" /><path d="M212 74H246V166H212z" fill="var(--lipstick)" /><g fill="#f6d5d9"><path v-for="i in 5" :key="i" :d="`M223 ${66 + i * 16}h12v9h-12z`" /></g>
      <path d="M178 26V200M56 112H300M50 20H306V206H50z" stroke="var(--figure)" stroke-width="8" fill="none" /><g stroke="var(--figure)" stroke-width="2.500"><path v-for="i in 6" :key="i" :d="`M56 ${24 + i * 8}H300`" /></g><path d="M44 200H312V210H44z" fill="var(--figure)" />
      <path d="M560 150H624V312H560z" fill="var(--hull-lit)" /><path d="M560 204H624M560 258H624" stroke="var(--figure)" stroke-width="4" /><g fill="var(--figure)"><path v-for="i in 3" :key="i" :d="`M582 ${118 + i * 54}h20v6h-20z`" /></g><path d="M572 150v-14h40v14z" fill="#c9d6d3" />
      <path d="M652 62H768V312H652z" fill="var(--figure)" /><path d="M662 72H758V312H662z" fill="var(--lamp)" /><path d="M662 312H758L800 340H600z" fill="var(--lamp)" opacity=".25" />
      <PaperFigure who="woman" fill="var(--figure)" transform="translate(660 108) scale(.99)" /><path d="M690 154q3-12 11-9q8 6 17 0q9-2 11 9q0 10-10 11h-20q-9 0-9-11z" fill="#a8552f" />
      <path d="M344 158q0-16 16-16h64q16 0 16 16v96H344z" fill="var(--hull)" /><PaperFigure who="man" fill="var(--figure)" transform="translate(338 100) scale(1.04)" />
      <path d="M250 232H536V246H250z" fill="var(--hull-lit)" /><path d="M262 246H524V314H262z" fill="var(--hull)" /><path d="M276 256H340V304H276zM446 256H510V304H446z" fill="var(--hull-lit)" opacity=".6" />
      <path d="M464 196H512L534 232H442z" fill="var(--lamp)" opacity=".3" /><path d="M488 232V180" stroke="var(--figure)" stroke-width="6" /><path d="M470 233q2-8 18-8t18 8z" fill="var(--figure)" /><path d="M464 196l10-24h28l10 24z" fill="#1f5946" /><path d="M478 196h20q-2 7-10 7t-10-7z" fill="var(--lamp)" />
      <path d="M274 232q0-12 10-14h28q10 2 10 14z" fill="var(--figure)" /><path d="M270 214q0-10 12-10h32q12 0 12 10h-12q0-4-4-4h-24q-4 0-4 4z" fill="var(--figure)" /><path d="M292 208h12v12h-12z" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'newsroom'">
      <rect width="800" height="340" fill="var(--city-2)" /><rect y="280" width="800" height="60" fill="var(--figure)" />
      <path d="M40 40H560V180H40z" fill="var(--sky-1)" /><path fill="var(--city-1)" d="M40 180V130H90V100H130V146H180V84H200V62H222V84H244V150H300V116H350V146H400V92H440V140H500V110H560V180z" /><path d="M40 40H560V180H40zM144 40V180M248 40V180M352 40V180M456 40V180M40 110H560" stroke="var(--figure)" stroke-width="7" fill="none" />
      <path d="M652 62H768V312H652z" fill="var(--figure)" /><path d="M662 72H758V312H662z" fill="var(--lamp)" /><path d="M662 312H758L800 340H600z" fill="var(--lamp)" opacity=".25" /><PaperFigure who="woman" fill="var(--figure)" transform="translate(660 108) scale(.99)" /><path d="M690 154q3-12 11-9q8 6 17 0q9-2 11 9q0 10-10 11h-20q-9 0-9-11z" fill="#a8552f" />
      <circle cx="606" cy="92" r="25" fill="var(--figure)" /><circle cx="606" cy="92" r="19" fill="#e9efe9" /><path d="M606 92l-8-10M606 92l5-14" stroke="var(--figure)" stroke-width="3.500" stroke-linecap="round" />
      <g v-for="x in [150, 350, 550]" :key="x"><path :d="`M${x} 0V30`" stroke="var(--figure)" stroke-width="4" /><path :d="`M${x - 30} 48q6-20 30-20t30 20z`" fill="var(--figure)" /><path :d="`M${x - 10} 48h20q-2 7-10 7t-10-7z`" fill="var(--lamp)" /><path :d="`M${x - 26} 48h52l52 190H${x - 78}z`" fill="var(--lamp)" opacity=".14" /></g>
      <path d="M288 160q0-14 14-14h52q14 0 14 14v90H288z" fill="var(--hull)" /><PaperFigure who="man" fill="var(--figure)" transform="translate(276 108) scale(1.02)" />
      <g v-for="x in [40, 230, 430]" :key="'d' + x">
        <path :d="`M${x} 234h176v12H${x}z`" fill="var(--hull-lit)" /><path :d="`M${x + 10} 246h50v66H${x + 10}zM${x + 116} 246h50v66h-50z`" fill="var(--hull)" /><path :d="`M${x + 60} 246h56v10h-56z`" fill="var(--hull)" />
        <path :d="`M${x + 108} 234l6-20h34l6 20z`" fill="var(--figure)" /><path :d="`M${x + 104} 208h54v8h-54z`" fill="var(--figure)" /><path :d="`M${x + 116} 208v-22h30v22z`" fill="#e9efe9" /><path :d="`M${x + 122} 193h18M${x + 122} 199h12`" stroke="var(--figure)" stroke-width="1.500" />
        <path :d="`M${x + 14} 234v-6h40v-5h-36v-5h40v16z`" fill="#c9d6d3" />
      </g>
    </template>

    <template v-else-if="id === 'dock'">
      <path d="M0 232h800v108H0z" fill="var(--sea)" /><path d="M0 206q180-26 380 0t420-8v46q-220 22-420 0t-380 0z" fill="var(--sky-2)" opacity=".6" />
      <path d="M40 44V-6H112V38z" fill="var(--hull-lit)" /><path d="M136 36V6H280V22z" fill="var(--hull-lit)" /><g fill="var(--lamp)"><circle v-for="i in 5" :key="i" :cx="136 + i * 24" cy="18" r="4.500" /></g>
      <path d="M0 40L500 6Q486 130 446 250H0z" fill="var(--hull)" /><path d="M0 158H478Q466 200 448 246H0z" fill="var(--lipstick)" /><path d="M0 158H478" stroke="var(--hull-lit)" stroke-width="3" /><g stroke="#e9efe9" stroke-width="2.500"><path v-for="i in 7" :key="i" :d="`M420 ${156 + i * 11}h${i % 2 ? 14 : 9}`" /></g>
      <path d="M0 40L500 6l-1 8L0 49z" fill="var(--hull-lit)" /><circle cx="452" cy="92" r="6" fill="var(--hull-lit)" /><path d="M452 92Q470 220 504 280" stroke="var(--hull-lit)" stroke-width="4" fill="none" />
      <circle cx="598" cy="236" r="74" fill="var(--lamp)" opacity=".16" /><rect y="284" width="800" height="56" fill="var(--city-2)" /><path d="M0 284H800" stroke="var(--hull-lit)" stroke-width="4" /><path d="M492 284v-14h-6v-8h34v8h-6v14z" fill="var(--figure)" />
      <path d="M690 170H800V286H690z" fill="var(--hull)" /><path d="M676 172L746 128L816 172z" fill="var(--figure)" /><path d="M762 146V108H778V152z" fill="var(--figure)" /><path d="M708 196H748V232H708z" fill="var(--lamp)" /><path d="M728 196V232M708 214H748" stroke="var(--figure)" stroke-width="4" /><path d="M764 196H792V286H764z" fill="var(--hull-lit)" /><circle cx="770" cy="242" r="3" fill="var(--figure)" />
      <path d="M578 250H618L614 306H582z" fill="var(--hull-lit)" /><path d="M578 264h40M581 288h34" stroke="var(--figure)" stroke-width="3" /><path d="M580 252Q574 232 588 220Q586 232 594 234Q592 212 604 202Q602 222 612 230Q622 240 616 252z" fill="var(--taxi)" /><path d="M590 252Q588 240 597 234Q607 242 605 252z" fill="var(--lipstick)" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(516 172) scale(.66)" />
      <g transform="translate(622 172) scale(.66)"><PaperFigure who="reach" fill="var(--figure)" /><path d="M84 78L112 104L108 72" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" /><path d="M108 78V34Q108 14 126 16Q138 20 132 34" fill="none" stroke="#c9d6d3" stroke-width="6" stroke-linecap="round" /></g>
    </template>

    <template v-else-if="id === 'hold'">
      <rect width="800" height="340" fill="var(--hull)" /><g fill="none" stroke="var(--city-1)" stroke-width="12"><path v-for="i in 9" :key="i" :d="`M${i * 100 - 100} 0V292`" /></g><path d="M0 70H800M0 180H800" stroke="var(--city-1)" stroke-width="6" />
      <path d="M0 0H800V22H0z" fill="var(--figure)" /><path d="M336 0H476V22H336z" fill="var(--sky-2)" /><path d="M336 22H476L560 300H252z" fill="#dfe6e3" opacity=".12" />
      <path d="M0 292H800V340H0z" fill="var(--city-2)" />
      <path d="M380 6V300M432 6V300" stroke="var(--hull-lit)" stroke-width="7" /><g stroke="var(--hull-lit)" stroke-width="6"><path v-for="i in 13" :key="i" :d="`M380 ${12 + i * 21}H432`" /></g><path d="M396 236q10-8 20 0q4 10-8 12t-12-12z" fill="#8e2438" />
      <g v-for="(c, i) in CRATES" :key="i"><path :d="`M${c[0]} ${c[1]}h84v66h-84z`" fill="#a98758" /><path :d="`M${c[0]} ${c[1] + 12}h84M${c[0]} ${c[1] + 54}h84M${c[0] + 1.5} ${c[1] + 1.5}h81v63h-81z`" stroke="var(--figure)" stroke-width="3" fill="none" opacity=".6" /><path :d="`M${c[0] + 42} ${c[1] + 20}v26M${c[0] + 29} ${c[1] + 33}h26`" stroke="var(--lipstick)" stroke-width="8" /></g>
      <path d="M262 246h84v60h-84z" fill="#a98758" /><path d="M262 258h84M262 294h84M263.500 247.500h81v57h-81z" stroke="var(--figure)" stroke-width="3" fill="none" opacity=".6" /><path d="M262 248q18-22 40-20t44 20z" fill="var(--taxi)" /><path d="M330 248q18 6 20 58h34q-4-18-22-24q-8-26-16-34z" fill="var(--taxi)" /><path d="M250 306l8-66l8 2l-8 64z" fill="#a98758" />
      <circle cx="240" cy="172" r="86" fill="var(--lamp)" opacity=".2" /><PaperFigure who="reach" fill="var(--figure)" transform="translate(116 100) scale(1.02)" /><path d="M200 182L228 210L240 186" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" /><path d="M240 186V166" stroke="#e9dcc8" stroke-width="3" /><path d="M234 164q-2-12 6-20q8 8 6 20q-6 6-12 0z" fill="var(--taxi)" />
    </template>

    <template v-else-if="id === 'diner'">
      <rect width="800" height="340" fill="var(--sky-1)" /><path d="M20 40H780V292H20z" fill="var(--city-2)" /><path d="M10 28H790V46H10z" fill="var(--figure)" />
      <path d="M560 28V12M700 28V12" stroke="var(--figure)" stroke-width="6" /><path d="M540 0H720V20H540z" fill="var(--figure)" /><path d="M554 10H706" stroke="var(--lipstick)" stroke-width="7" stroke-linecap="round" />
      <path d="M52 74H560V246H52z" fill="var(--lamp)" opacity=".82" />
      <path d="M52 100H560V108H52z" fill="var(--hull-lit)" opacity=".55" /><g fill="var(--hull-lit)" opacity=".7"><path v-for="i in 9" :key="i" :d="`M${330 + i * 24} 100v-12h10v12z`" /></g>
      <g v-for="x in [150, 306, 462]" :key="x"><path :d="`M${x} 74V100`" stroke="var(--figure)" stroke-width="4" /><path :d="`M${x - 22} 114q4-16 22-16t22 16z`" fill="var(--lipstick)" /><path :d="`M${x - 8} 114h16q-2 6-8 6t-8-6z`" fill="#fff6d8" /></g>
      <PaperFigure who="woman" fill="var(--hull)" transform="translate(462 132) scale(.78)" /><path d="M482 134h38v9h-38z" fill="#e9efe9" /><path d="M428 204H560V246H428z" fill="var(--hull-lit)" /><path d="M424 198H560V208H424z" fill="#c9d6d3" />
      <path d="M84 170q0-10 10-10h14v86H84zM344 160h14q10 0 10 10v76H344z" fill="var(--lipstick)" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(98 128) scale(.96)" /><PaperFigure who="man" fill="var(--figure)" transform="translate(354 128) scale(-.96 .96)" />
      <path d="M160 222H292V232H160z" fill="#e9efe9" /><path d="M221 232h10v14h-10z" fill="var(--figure)" /><g fill="#fff"><path d="M176 208h18l-3 14h-12zM258 208h18l-3 14h-12z" /><path d="M194 211q8 0 6 5t-8 3M258 211q-8 0-6 5t8 3" fill="none" stroke="#fff" stroke-width="2.500" /></g><path d="M210 222l4-9q14-6 28 0l3 9z" fill="#a8552f" /><path d="M204 222h44v3h-44z" fill="#fff" />
      <path d="M44 66H568V254H44zM416 74V246" stroke="var(--figure)" stroke-width="10" fill="none" /><path d="M20 254H568V292H20z" fill="var(--hull)" />
      <path d="M604 74H716V292H604z" fill="var(--figure)" /><path d="M614 84H706V200H614z" fill="var(--lamp)" opacity=".82" /><path d="M614 210H706V292H614z" fill="var(--hull-lit)" /><path d="M690 196v28" stroke="#c9d6d3" stroke-width="5" stroke-linecap="round" />
      <path d="M0 292H800V340H0z" fill="var(--figure)" /><path d="M52 300H560L620 340H-20zM614 300H706L740 340H610z" fill="var(--lamp)" opacity=".22" />
    </template>

    <template v-else-if="id === 'warehouse'">
      <rect width="800" height="340" fill="var(--city-2)" /><g stroke="var(--city-1)" stroke-width="3" opacity=".7"><path v-for="i in 15" :key="i" :d="`M${i * 54} 40V280`" /></g>
      <path d="M0 24H800" stroke="var(--figure)" stroke-width="22" /><path d="M120 24V288M680 24V288" stroke="var(--figure)" stroke-width="18" /><path d="M120 90L186 30M680 90L614 30" stroke="var(--figure)" stroke-width="10" /><path d="M0 280H800V340H0z" fill="var(--hull-lit)" />
      <path d="M592 74H664V130H592z" fill="var(--sky-2)" /><path d="M628 74V130M592 102H664" stroke="var(--figure)" stroke-width="5" /><path d="M592 74H664V130H592z" stroke="var(--figure)" stroke-width="6" fill="none" />
      <path d="M398 30L420 92" stroke="var(--figure)" stroke-width="4" /><path d="M406 96l25-9l3 9l-25 9z" fill="var(--figure)" /><circle cx="423" cy="106" r="9" fill="var(--lamp)" /><path d="M412 100L434 94L560 312H250z" fill="var(--lamp)" opacity=".22" />
      <path d="M506 30V70" stroke="#c9d6d3" stroke-width="4" stroke-dasharray="7 3" /><path d="M506 68v14q0 16-14 16t-12-14" fill="none" stroke="#c9d6d3" stroke-width="6" stroke-linecap="round" />
      <g v-for="(c, i) in [[138, 214], [138, 148], [214, 214]]" :key="i"><path :d="`M${c[0]} ${c[1]}h72v66h-72z`" fill="#a98758" /><path :d="`M${c[0]} ${c[1] + 12}h72M${c[0]} ${c[1] + 54}h72M${c[0] + 1.5} ${c[1] + 1.5}h69v63h-69z`" stroke="var(--figure)" stroke-width="3" fill="none" opacity=".6" /></g>
      <path d="M360 176H444V302M360 176V302" stroke="#a98758" stroke-width="9" fill="none" /><path d="M356 268H448V280H356z" fill="#a98758" /><PaperFigure who="sitter" fill="var(--figure)" transform="translate(350 96) scale(1.02)" />
      <path d="M362 224q40 12 82 0M360 240q42 12 84 0" stroke="#e9dcc8" stroke-width="4" fill="none" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(628 84) scale(-1.12 1.12)" /><path d="M536 154q22 16 46 0l4 12q-10 8-18 8l4 36h-18l-1-36q-14-2-20-8z" fill="#e9efe9" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(690 118) scale(.94)" />
    </template>

    <template v-else-if="id === 'carousel'">
      <rect width="800" height="340" fill="var(--hull)" /><path d="M0 0H92V300H0z" fill="var(--sky-2)" /><path d="M0 206H92V300H0z" fill="var(--sea)" /><path d="M92 0V300" stroke="var(--figure)" stroke-width="12" /><path d="M0 206H92L300 340H0z" fill="#dfe6e3" opacity=".08" /><path d="M0 296H800V340H0z" fill="var(--city-2)" />
      <path d="M470-4L820 74H150z" fill="var(--lipstick)" /><g fill="#e9dcc8"><path d="M470-4L290 74H200zM470-4L470 74H380zM470-4L650 74H560zM470-4L820 74H740z" /></g>
      <path d="M150 74H820V96H150z" fill="#e9dcc8" /><g fill="var(--taxi)"><circle v-for="i in 16" :key="i" :cx="136 + i * 42" cy="85" r="5" /></g><g fill="var(--lipstick)"><path v-for="i in 16" :key="i" :d="`M${115 + i * 42} 96h42q-4 16-21 16t-21-16z`" /></g>
      <path d="M436 96H516V286H436z" fill="var(--hull-lit)" /><path d="M448 112H504V200H448z" fill="var(--sky-2)" opacity=".7" /><path d="M160 284H810L800 304H172z" fill="var(--hull-lit)" /><path d="M160 284H810" stroke="var(--taxi)" stroke-width="5" />
      <g v-for="(p, i) in HORSES" :key="i"><path :d="`M${p[0] + 48} 96V286`" stroke="var(--taxi)" stroke-width="6" /><g :transform="`translate(${p[0]} ${p[1]}) scale(1.25)`"><path :d="HORSE" :fill="p[2]" stroke="var(--hull)" stroke-width="1.500" /><path d="M32 25q10 8 24 2l-2 10q-10 4-20 0z" fill="var(--lipstick)" /><path d="M83 14h4" stroke="var(--hull)" stroke-width="3" stroke-linecap="round" /></g><path :d="`M${p[0] + 48} 96V${p[1] + 32}`" stroke="var(--taxi)" stroke-width="6" /></g>
      <PaperFigure who="man" fill="var(--figure)" transform="translate(76 104) scale(1.02)" />
    </template>

    <template v-else-if="id === 'press'">
      <rect width="800" height="340" fill="var(--city-2)" /><path d="M0 0H800V18H0z" fill="var(--figure)" /><path d="M0 290H800V340H0z" fill="var(--figure)" />
      <g v-for="x in [40, 260, 480]" :key="x">
        <path :d="`M${x} 56h20v234h-20zM${x + 150} 56h20v234h-20zM${x} 56h170v16H${x}z`" fill="var(--hull)" /><path :d="`M${x - 8} 278h186v14H${x - 8}z`" fill="var(--hull)" />
        <circle :cx="x + 60" cy="112" r="28" fill="var(--hull-lit)" /><circle :cx="x + 114" cy="112" r="22" fill="var(--hull-lit)" /><circle :cx="x + 60" cy="174" r="24" fill="var(--hull-lit)" /><circle :cx="x + 114" cy="166" r="28" fill="var(--hull-lit)" /><circle :cx="x + 85" cy="232" r="32" fill="#e9efe9" /><path :d="`M${x + 20} 112h130M${x + 20} 170h130M${x + 20} 232h130`" stroke="var(--figure)" stroke-width="7" />
        <g fill="var(--figure)"><circle :cx="x + 60" cy="112" r="6" /><circle :cx="x + 114" cy="112" r="6" /><circle :cx="x + 60" cy="172" r="6" /><circle :cx="x + 114" cy="168" r="6" /><circle :cx="x + 85" cy="232" r="7" /></g>
      </g>
      <g fill="none" stroke="#e9efe9" stroke-width="6" stroke-linejoin="round"><path v-for="x in [40, 260, 480]" :key="'w' + x" :d="`M${x + 87} 210V88H694`" /><path d="M694 85V194" /></g><path d="M668 190h52v10h-52zM664 254h60v36h-60z" fill="var(--hull)" /><path d="M676 196V254M712 196V254" stroke="var(--hull)" stroke-width="7" /><path d="M668 246h52v8h-52zM670 238h48v8h-48zM668 230h52v8h-52zM670 222h48v8h-48z" fill="#e9efe9" />
      <g v-for="x in [235, 455, 740]" :key="'l' + x"><path :d="`M${x} 18v18`" stroke="var(--figure)" stroke-width="4" /><path :d="`M${x - 20} 52q4-16 20-16t20 16z`" fill="var(--figure)" /><path :d="`M${x - 8} 52h16q-2 7-8 7t-8-7z`" fill="var(--lamp)" /><path :d="`M${x - 18} 52h36l70 272H${x - 88}z`" fill="var(--lamp)" opacity=".13" /></g>
      <path d="M430 166H456" stroke="var(--figure)" stroke-width="9" stroke-linecap="round" /><path d="M452 162q0-9 8-9t8 8" fill="none" stroke="#c9d6d3" stroke-width="4" stroke-linecap="round" /><path d="M452 164V232" stroke="#c9d6d3" stroke-width="4" /><path d="M446 178h12l-5 50h-2z" fill="var(--figure)" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(180 118) scale(.96)" /><PaperFigure who="woman" fill="var(--figure)" transform="translate(338 124) scale(.94)" /><PaperFigure who="man" fill="var(--figure)" transform="translate(590 114) scale(-.98 .98)" />
    </template>

    <template v-else-if="id === 'court'">
      <rect width="800" height="340" fill="var(--sky-2)" /><g fill="var(--city-1)"><path v-for="i in 5" :key="i" :d="`M${i * 180 - 160} 0h42v270h-42zM${i * 180 - 168} 0h58v16h-58zM${i * 180 - 168} 250h58v20h-58z`" /></g>
      <path d="M400 0V34" stroke="var(--figure)" stroke-width="4" /><path d="M340 50Q344 34 400 34T460 50z" fill="var(--figure)" /><g fill="var(--lamp)"><circle v-for="i in 5" :key="i" :cx="328 + i * 24" cy="54" r="8" /></g><path d="M336 54H464L620 270H180z" fill="var(--lamp)" opacity=".12" />
      <path d="M0 262H800V340H0z" fill="var(--city-2)" />
      <path d="M332 96H468V256H332z" fill="#6f4a34" /><path d="M326 88H474V100H326z" fill="#8a5f43" />
      <g transform="translate(348 88) scale(1)"><path d="M8 150Q6 82 34 72H70Q98 82 96 150z" fill="var(--figure)" /><path d="M42 48H61V76Q52 84 42 76z" fill="#e9cbb4" /><path d="M37 24H67V44Q66 60 52 60T37 44z" fill="#e9cbb4" /><path d="M34 44Q28 10 52 10T70 44L64 28Q52 32 42 28z" fill="#b9bfbf" /><path d="M40 74l12 10l12-10l4 6l-16 16l-16-16z" fill="#e9efe9" /></g>
      <path d="M268 170H532V186H268z" fill="#8a5f43" /><path d="M282 186H518V304H282z" fill="#6f4a34" /><path d="M298 200H384V290H298zM416 200H502V290H416z" fill="#8a5f43" /><path d="M462 170l4-14h22l4 14zM452 150l22-8l3 8l-22 8z" fill="var(--figure)" /><path d="M474 146l30 10" stroke="var(--figure)" stroke-width="4" stroke-linecap="round" />
      <path d="M560 206H668V282H560z" fill="#6f4a34" /><path d="M552 198H676V210H552z" fill="#8a5f43" />
      <g stroke="var(--taxi)" stroke-width="5"><path d="M236 282V84M700 282V84" /></g><g fill="var(--taxi)"><circle cx="236" cy="80" r="7" /><circle cx="700" cy="80" r="7" /><path d="M222 282h28v-7h-28zM686 282h28v-7h-28z" /></g><path d="M236 92Q214 110 206 176Q222 184 236 176z" fill="var(--lipstick)" /><path d="M700 92Q722 110 730 176Q714 184 700 176z" fill="#3b5f8c" />
      <PaperFigure who="woman" fill="var(--figure)" transform="translate(564 118) scale(.94)" /><path d="M560 214H668V304H560z" fill="#6f4a34" /><path d="M574 226H654V290H574z" fill="#8a5f43" /><path d="M552 206H676V216H552z" fill="#8a5f43" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(74 106) scale(1.02)" />
      <path d="M0 306H800V340H0z" fill="var(--figure)" /><path d="M0 300H800V310H0z" fill="var(--hull-lit)" /><g fill="var(--figure)"><path v-for="i in 7" :key="i" :d="`M${i * 116 - 78} 304v-10q2-14 16-17v-8a14 16 0 1 1 20 0v8q14 3 16 17v10z`" /></g>
    </template>

    <template v-else-if="id === 'un'">
      <rect width="800" height="340" fill="var(--sky-2)" /><path d="M250 0H550V214H250z" fill="var(--taxi)" opacity=".8" /><g stroke="var(--city-2)" stroke-width="2" opacity=".5"><path v-for="i in 14" :key="i" :d="`M${250 + i * 20} 0V214`" /></g>
      <circle cx="400" cy="74" r="46" fill="var(--hull)" /><g fill="none" stroke="var(--taxi)" stroke-width="3"><circle cx="400" cy="74" r="36" /><ellipse cx="400" cy="74" rx="16" ry="36" /><path d="M364 74H436M369 56H431M369 92H431" /></g>
      <path d="M0 0H250V120H0z" fill="var(--city-1)" /><path d="M36 26H214V104H36z" fill="var(--lamp)" opacity=".85" /><PaperFigure who="woman" fill="var(--figure)" transform="translate(84 34) scale(.92)" /><path d="M112 47q-10-16 18-18t20 18" fill="none" stroke="var(--lipstick)" stroke-width="4" /><path d="M106 44h9v13h-9zM146 44h9v13h-9z" fill="var(--lipstick)" /><path d="M190 104V76L166 66" stroke="var(--figure)" stroke-width="4" fill="none" /><ellipse cx="163" cy="65" rx="8" ry="5" transform="rotate(22 163 65)" fill="var(--figure)" />
      <path d="M30 20H220V110H30z" stroke="var(--figure)" stroke-width="9" fill="none" /><path d="M0 104H250V226H0z" fill="var(--city-1)" /><path d="M0 120H250" stroke="var(--city-2)" stroke-width="5" /><path d="M550 0H800V226H550z" fill="var(--city-1)" />
      <path d="M250 206H550V232H250z" fill="var(--hull-lit)" /><PaperFigure who="host" fill="var(--figure)" transform="translate(356 92) scale(.84)" /><path d="M425 152L448 168L462 146" fill="none" stroke="var(--figure)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" />
      <path d="M352 170H448L438 236H362z" fill="var(--hull)" /><path d="M344 162H456V174H344z" fill="var(--hull-lit)" /><path d="M386 162V144M414 162V144" stroke="var(--figure)" stroke-width="3" /><path d="M382 138h8v8h-8zM410 138h8v8h-8z" fill="var(--figure)" />
      <path d="M0 226H800V340H0z" fill="var(--city-2)" />
      <g v-for="r in 3" :key="r"><g fill="var(--figure)"><path v-for="i in 9" :key="i" :d="`M${i * 96 - 96 + r * 28} ${236 + r * 32}v-14q2-12 14-15v-7a13 15 0 1 1 18 0v7q12 3 14 15v14z`" /></g><path :d="`M0 ${232 + r * 32}H800V${246 + r * 32}H0z`" :fill="r % 2 ? 'var(--hull-lit)' : 'var(--hull)'" /></g>
    </template>

    <template v-else-if="id === 'radio'">
      <rect width="800" height="340" fill="var(--city-2)" /><g fill="var(--city-1)"><g v-for="r in 4" :key="r"><path v-for="i in 12" :key="i" :d="`M${i * 68 - 62} ${r * 54 - 46}h56v42h-56z`" /></g></g><path d="M0 268H800V340H0z" fill="var(--figure)" />
      <path d="M60 46H330V190H60z" fill="var(--lamp)" opacity=".7" /><PaperFigure who="man" fill="var(--hull)" transform="translate(130 74) scale(.86)" /><path d="M60 160H330V190H60z" fill="var(--hull)" /><g fill="var(--taxi)"><circle v-for="i in 9" :key="i" :cx="68 + i * 26" cy="174" r="5" /></g><path d="M54 196H336V268H54z" fill="var(--city-1)" /><path d="M54 268H336V340H54z" fill="var(--figure)" /><path d="M54 40H336V196H54z" stroke="var(--figure)" stroke-width="11" fill="none" />
      <path d="M640 78H740V312H640z" fill="var(--hull)" /><path d="M640 78H740V312H640z" stroke="var(--figure)" stroke-width="8" fill="none" /><path d="M660 98H720V160H660z" fill="var(--hull-lit)" /><circle cx="728" cy="204" r="5" fill="var(--taxi)" /><path d="M646 40H734V66H646z" fill="var(--figure)" /><path d="M652 46H728V60H652z" fill="var(--lipstick)" /><path d="M680 66h20v12h-20z" fill="var(--figure)" /><path d="M652 60H728L800 200H590z" fill="var(--lipstick)" opacity=".16" />
      <circle cx="560" cy="80" r="26" fill="var(--figure)" /><circle cx="560" cy="80" r="20" fill="#e9efe9" /><path d="M560 80l-11 8M560 80v13" stroke="var(--figure)" stroke-width="3.500" stroke-linecap="round" />
      <PaperFigure who="host" fill="var(--figure)" transform="translate(338 108) scale(1.04)" /><PaperFigure who="man" fill="var(--figure)" transform="translate(608 108) scale(-1.04 1.04)" />
      <path d="M432 194L460 226" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" />
      <path d="M472 236V186" stroke="#c9d6d3" stroke-width="5" /><path d="M456 238h32v-6h-32z" fill="#c9d6d3" /><rect x="460" y="142" width="24" height="46" rx="11" fill="#e9efe9" /><path d="M460 156h24M460 164h24M460 172h24" stroke="var(--figure)" stroke-width="2" />
      <path d="M322 236H624V252H322z" fill="var(--hull-lit)" /><path d="M336 252H354V322H336zM592 252H610V322H592z" fill="var(--hull-lit)" /><path d="M396 236l4-5h34l-3 5zM520 236l3-5h34l4 5z" fill="#e9efe9" /><path d="M472 252Q474 300 420 322" fill="none" stroke="var(--hull-lit)" stroke-width="4" />
    </template>

    <template v-else-if="id === 'harlem'">
      <rect width="800" height="340" fill="var(--city-1)" /><path d="M0 278H800V340H0z" fill="var(--city-2)" /><path d="M0 268H800V280H0z" fill="var(--hull)" />
      <path d="M300 36H476V206H300z" fill="var(--sky-1)" /><path d="M300 206V120H346V90H392V136H430V104H476V206z" fill="var(--city-2)" /><g fill="var(--lamp)"><path d="M312 132h8v11h-8zM358 104h8v11h-8zM374 124h8v11h-8zM442 118h8v11h-8zM456 146h8v11h-8z" /></g><path d="M388 36V206M300 120H476M294 30H482V212H294z" stroke="var(--figure)" stroke-width="8" fill="none" /><path d="M284 206H492V218H284z" fill="var(--figure)" /><path d="M280 26H496" stroke="var(--taxi)" stroke-width="5" /><path d="M286 28H330Q326 130 296 200H286zM446 28H490V200H480Q450 130 446 28z" fill="var(--lipstick)" opacity=".85" />
      <g transform="translate(94 -26)"><path d="M96 60H180V124H96zM104 134H176V184H104z" fill="#e9efe9" /><path d="M110 96h50l-8 14h-34zM128 96V80h14v16M120 162h40l-6 11h-28zM132 162V150h12v12" fill="var(--hull-lit)" /><path d="M118 101q8 7 16 0" stroke="#e9efe9" stroke-width="2" fill="none" /><g fill="var(--lipstick)"><circle cx="138" cy="63" r="3" /><circle cx="140" cy="137" r="3" /></g></g>
      <path d="M690 176H790V300H690z" fill="#dfe6e3" /><path d="M700 220H780V280H700z" fill="var(--hull-lit)" /><path d="M684 168H796V180H684z" fill="var(--figure)" /><g fill="var(--figure)"><circle cx="712" cy="200" r="5" /><circle cx="740" cy="200" r="5" /><circle cx="768" cy="200" r="5" /></g><path d="M716 168q-6-28 24-28t24 28zM764 158l18-12l3 5l-18 14z" fill="#a8552f" /><path d="M724 142q0-16 16-16t16 16" stroke="var(--figure)" stroke-width="4" fill="none" /><path d="M740 180V0H756V180z" fill="none" />
      <path d="M548 0V56" stroke="var(--figure)" stroke-width="4" /><path d="M512 78q6-24 36-24t36 24z" fill="#1f5946" /><path d="M538 78h20q-2 8-10 8t-10-8z" fill="var(--lamp)" /><path d="M514 78H582L690 312H404z" fill="var(--lamp)" opacity=".2" />
      <path d="M452 236H640V248H452z" fill="#8a5f43" /><path d="M464 248H476V318H464zM616 248H628V318H616z" fill="#8a5f43" /><path d="M520 208h34v28h-34z" fill="var(--lipstick)" /><path d="M516 202h42v8h-42z" fill="#c9d6d3" /><path d="M526 218h22v8h-22z" fill="#e9dcc8" /><path d="M580 224h20l-3 12h-14zM600 227q7 0 5 5t-7 2" fill="#e9efe9" stroke="#e9efe9" stroke-width="2" />
      <path d="M196 160V318M196 228H264V318M252 228V318" stroke="#8a5f43" stroke-width="9" fill="none" /><path d="M192 222H268V234H192z" fill="#8a5f43" />
      <g v-if="ruby" transform="translate(356 108) scale(1.02)"><path d="M50 0C63 0 71 9 69 24C69 38 63 43 50 43S31 38 31 24C29 9 37 0 50 0Z" fill="#b4482c" /><path d="M42 30H58V50H42z" fill="#f0cfb4" /><path d="M41 14Q50 5 59 14L58 25Q56 36 50 36T42 25z" fill="#f0cfb4" /><path d="M46 29h8l-4 3z" fill="var(--lipstick)" /><path d="M30 60L20 96L26 118M70 60L80 96L74 118" stroke="#f0cfb4" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M42 47Q28 50 25 62L32 84L36 96Q28 130 26 176H74Q72 130 64 96L68 84L75 62Q72 50 58 47Q50 56 42 47z" fill="#3f6f86" /><path d="M38 174L41 199L33 206H49V174zM51 174V206H67L59 199L62 174z" fill="var(--figure)" /></g>
      <PaperFigure who="man" fill="var(--figure)" transform="translate(66 102) scale(1.04)" />
    </template>

    <template v-else-if="id === 'bank'">
      <rect width="800" height="340" fill="var(--sky-2)" /><path d="M0 270H800V340H0z" fill="var(--city-1)" /><g stroke="var(--city-2)" stroke-width="2" opacity=".6"><path v-for="i in 9" :key="i" :d="`M${i * 100 - 100} 270L${i * 160 - 400} 340`" /></g>
      <path d="M0 0H800V34H0z" fill="var(--city-2)" /><path d="M0 34H800V42H0z" fill="var(--taxi)" opacity=".8" />
      <g transform="translate(60 8) scale(.8)"><path d="M344 30V56M456 30V56" stroke="var(--figure)" stroke-width="4" /><path d="M318 52H482V166H318z" fill="var(--taxi)" /><path d="M328 62H472V156H328z" fill="var(--hull)" /><path d="M360 156Q362 118 388 112V100Q378 92 380 78Q384 66 400 66T420 78Q422 92 412 100V112Q438 118 440 156z" fill="#c9d6d3" /><path d="M388 112L400 126L412 112L416 120L400 138L384 120z" fill="var(--figure)" /></g>
      <g v-for="i in 4" :key="i"><path :d="`M${i * 220 - 212} 42h84v16h-84zM${i * 220 - 204} 58h68v196h-68zM${i * 220 - 216} 254h92v18h-92z`" fill="#dfe6e3" /><path :d="`M${i * 220 - 190} 58V254M${i * 220 - 170} 58V254M${i * 220 - 150} 58V254`" stroke="#a9babb" stroke-width="4" /></g>
      <path d="M96 200H228V276H96zM316 200H448V276H316zM536 200H668V276H536z" fill="var(--hull)" /><path d="M90 192H234V204H90zM310 192H454V204H310zM530 192H674V204H530z" fill="var(--hull-lit)" />
      <g v-for="x in [104, 324, 544]" :key="x"><g stroke="var(--taxi)" stroke-width="3"><path v-for="i in 9" :key="i" :d="`M${x + i * 12} 128V192`" /></g><path :d="`M${x + 4} 126h112M${x + 4} 192V126M${x + 116} 192V126`" stroke="var(--taxi)" stroke-width="6" fill="none" /></g>
      <path d="M604 192V170" stroke="var(--figure)" stroke-width="4" /><path d="M590 174l6-14h16l6 14z" fill="#1f5946" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(206 112) scale(1)" /><PaperFigure who="woman" fill="var(--city-2)" transform="translate(460 134) scale(.84)" /><PaperFigure who="man" fill="var(--city-2)" transform="translate(690 128) scale(.86)" />
    </template>

    <template v-else-if="id === 'mansion'">
      <rect width="800" height="340" fill="var(--city-1)" /><path d="M0 200H800V280H0z" fill="var(--city-2)" /><path d="M0 194H800V204H0z" fill="var(--hull)" /><path d="M0 278H800V340H0z" fill="var(--hull)" /><path d="M140 300H660L720 334H80z" fill="var(--lipstick)" opacity=".85" />
      <path d="M50 30H200V250H50z" fill="var(--sky-1)" /><path d="M50 250V190Q90 160 130 186Q160 158 200 184V250z" fill="var(--park)" /><path d="M125 30V250M50 100H200M50 175H200M44 24H206V256H44z" stroke="#e9efe9" stroke-width="7" fill="none" /><path d="M30 18H220" stroke="var(--taxi)" stroke-width="6" /><path d="M34 20H74Q72 160 50 278H34zM216 20H176Q178 160 200 278H216z" fill="#1f5946" />
      <path d="M400 0V30" stroke="var(--taxi)" stroke-width="4" /><path d="M346 58Q350 80 400 80T454 58M400 30V80" stroke="var(--taxi)" stroke-width="5" fill="none" /><g fill="#e9efe9"><path v-for="x in [346, 400, 454]" :key="x" :d="`M${x - 4} ${x === 400 ? 40 : 38}h8v20h-8z`" /></g><g fill="var(--lamp)"><path v-for="x in [346, 400, 454]" :key="x" :d="`M${x} 24q7 9 0 16q-7-7 0-16z`" /></g>
      <path d="M520 128H700V280H520z" fill="#dfe6e3" /><path d="M504 114H716V132H504z" fill="#eef2ee" /><path d="M556 168H664V280H556z" fill="var(--figure)" /><path d="M572 278Q562 246 584 226Q584 246 596 250Q592 214 616 196Q614 228 628 236Q636 226 634 216Q654 240 646 278z" fill="var(--taxi)" /><path d="M594 278Q590 258 608 246Q624 260 618 278z" fill="var(--lipstick)" /><path d="M564 270H656V280H564z" fill="#6f4a34" /><path d="M500 280H720V292H500z" fill="#c4cfcc" />
      <path d="M566 24H654V104H566z" fill="var(--taxi)" /><path d="M574 32H646V96H574z" fill="var(--sea)" /><path d="M584 80H636L630 90H590zM608 80V46M608 50L628 76H608zM604 56V76H588z" fill="#e9efe9" stroke="#e9efe9" stroke-width="2" /><path d="M610 104V114" stroke="var(--taxi)" stroke-width="4" />
      <path d="M528 114V96h14v18zM676 114V96h14v18z" fill="#7d5aa6" /><g fill="#b89ad0"><circle cx="530" cy="92" r="6" /><circle cx="540" cy="92" r="6" /><circle cx="535" cy="85" r="6" /><circle cx="678" cy="92" r="6" /><circle cx="688" cy="92" r="6" /><circle cx="683" cy="85" r="6" /></g>
      <PaperFigure who="woman" fill="var(--figure)" transform="translate(414 100) scale(1.02)" /><path d="M489 206L510 214L520 190" stroke="var(--figure)" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round" /><path d="M514 170h14l-4 14h-6zM519 184h4v9h-4z" fill="#e9efe9" />
      <PaperFigure who="man" fill="var(--figure)" transform="translate(226 104) scale(1.04)" />
    </template>

    <template v-else-if="id === 'loft'">
      <rect width="800" height="340" fill="var(--city-1)" /><path d="M0 0H800V60L0 190z" fill="var(--sky-1)" /><path d="M0 190L800 60" stroke="var(--figure)" stroke-width="12" /><g stroke="var(--figure)" stroke-width="6"><path v-for="i in 7" :key="i" :d="`M${i * 114 - 60} 0V${190 - (i * 114 - 60) * .1625}`" /></g><path d="M0 84L800-30" stroke="var(--figure)" stroke-width="5" /><path d="M0 280H800V340H0z" fill="var(--city-2)" />
      <path d="M0 206Q400 190 800 110" stroke="var(--hull)" stroke-width="3" fill="none" />
      <g v-for="(p, i) in SHEETS" :key="i"><path :d="`M${p[0]} ${p[1]}h40v40h-40z`" fill="#e9efe9" /><path :d="`M${p[0] + 7} ${p[1] + 13}h26M${p[0] + 7} ${p[1] + 21}h20M${p[0] + 7} ${p[1] + 29}h14`" stroke="var(--hull-lit)" stroke-width="2" /><circle :cx="p[0] + 31" :cy="p[1] + 31" r="4" fill="var(--lipstick)" /><path :d="`M${p[0] + 17} ${p[1] - 6}h6v12h-6z`" fill="#a8552f" /></g>
      <path d="M640 126H752V312H640z" fill="var(--figure)" /><path d="M652 138H740V312H652z" fill="var(--lamp)" opacity=".8" /><PaperFigure who="man" fill="var(--figure)" transform="translate(648 134) scale(.86)" />
      <path d="M452 206V318M452 262H506V318" stroke="#8a5f43" stroke-width="8" fill="none" /><path d="M448 256H510V266H448z" fill="#8a5f43" /><path d="M536 232V318M536 274H580V318" stroke="#8a5f43" stroke-width="7" fill="none" /><path d="M532 262H584V276H532z" fill="var(--lipstick)" /><path d="M532 268H584V278H532z" fill="#8a5f43" />
      <path d="M210 240H436V254H210z" fill="#8a5f43" /><path d="M224 254H238V318H224zM408 254H422V318H408z" fill="#8a5f43" />
      <path d="M392 240h34l-6-7h-22zM408 234L396 190L364 176" fill="none" stroke="var(--figure)" stroke-width="5" stroke-linejoin="round" /><path d="M392 240h34l-6-8h-22z" fill="var(--figure)" /><path d="M352 188l10-20l22 10l-8 22z" fill="var(--figure)" /><path d="M352 188l24 12L390 240H300z" fill="var(--lamp)" opacity=".5" />
      <path d="M296 240l4-5h54l5 5z" fill="#e9efe9" /><path d="M236 240v-20h20v20z" fill="#7d5aa6" /><path d="M250 222L268 190" stroke="var(--figure)" stroke-width="3" stroke-linecap="round" /><circle cx="318" cy="222" r="10" fill="#dfe6e3" opacity=".6" /><circle cx="318" cy="222" r="10" fill="none" stroke="var(--figure)" stroke-width="3" /><path d="M311 229L300 237" stroke="var(--figure)" stroke-width="4" stroke-linecap="round" />
      <path d="M160 268H206L200 318H166z" fill="var(--hull-lit)" /><g fill="#e9efe9"><path d="M166 270l4-14l14 2l2 12zM184 270l2-18l14 6l-2 12z" /></g>
      <PaperFigure who="man" fill="var(--figure)" transform="translate(48 108) scale(1.02)" />
    </template>

    <template v-else-if="id === 'dawn'">
      <rect width="800" height="340" fill="var(--sky-2)" /><circle cx="404" cy="196" r="62" fill="var(--taxi)" opacity=".85" /><path d="M342 266V150H372V120H392V150H416V176H466V266z" fill="var(--city-2)" />
      <path d="M0 0H250V276H0z" fill="var(--city-2)" /><path d="M250 40H342V270H250z" fill="var(--hull)" /><path d="M466 60H560V270H466z" fill="var(--hull)" /><path d="M560 0H800V276H560z" fill="var(--city-2)" />
      <g fill="var(--hull)"><g v-for="r in 3" :key="r"><path v-for="x in [28, 88, 206, 582, 642, 702, 752]" :key="x" :d="`M${x} ${r * 62 - 42}h26v40h-26z`" /></g></g><path d="M206 82h26v40h-26zM642 144h26v40h-26z" fill="var(--lamp)" /><g fill="var(--lamp)"><path d="M270 66h12v18h-12zM308 128h12v18h-12zM488 92h12v18h-12zM526 160h12v18h-12z" /></g>
      <g fill="#e9efe9"><path v-for="(w, i) in SILLS" :key="i" :d="`M${w[0]} ${w[1]}h34v5h-34z`" /></g>
      <path d="M130 116H196V276H130z" fill="var(--hull)" /><path d="M138 126H188V276H138z" fill="#6f4a34" /><circle cx="180" cy="204" r="4" fill="var(--taxi)" /><path d="M120 108H206V120H120z" fill="var(--figure)" /><path d="M120 104H206V110H120z" fill="#e9efe9" />
      <path d="M0 270H800V340H0z" fill="#e9efe9" /><path d="M110 268H218V284H110zM98 284H230V302H98zM86 302H242V322H86z" fill="var(--hull-lit)" /><path d="M110 264H218V270H110zM98 281H110V286H98zM218 281H230V286H218zM86 299H98V304H86zM230 299H242V304H230z" fill="#fff" />
      <path d="M340 340L388 272M470 340L420 272" stroke="#a9babb" stroke-width="7" /><path d="M362 288q0-34 8-34h66q8 0 8 34v16h-82z" fill="var(--lipstick)" /><path d="M372 262h62v18h-62z" fill="var(--lamp)" /><path d="M403 262V280" stroke="var(--figure)" stroke-width="4" /><path d="M358 252h90v5h-90z" fill="#e9efe9" /><g fill="var(--lamp)"><circle cx="372" cy="294" r="5" /><circle cx="434" cy="294" r="5" /></g><path d="M368 304h14v10h-14zM424 304h14v10h-14z" fill="var(--figure)" />
      <g transform="translate(112 106)"><PaperFigure who="sitter" fill="var(--figure)" transform="scale(.94)" /></g>
      <path d="M560 318V96" stroke="var(--figure)" stroke-width="8" /><path d="M548 318h24l-6-26h-12z" fill="var(--figure)" /><path d="M560 100Q560 82 540 82H524" stroke="var(--figure)" stroke-width="7" fill="none" /><path d="M508 96l8-16h18l8 16z" fill="var(--figure)" />
      <g transform="translate(642 164) scale(1.4)"><PaperFigure who="child" fill="var(--figure)" /><path d="M14 95H25V112H8L14 106zM27 95H38V106L43 112H27z" fill="var(--figure)" /><path d="M15 20h21v9q0 11-10.500 11T15 29z" fill="#e9cbb4" /><path d="M10 21Q10 7 26 7T42 20L48 23Q30 18 10 21z" fill="#6f4a34" /><path d="M9 54L-4 34" stroke="var(--figure)" stroke-width="8" stroke-linecap="round" /><path d="M-18 14H8V34H-18z" fill="#fff" /><path d="M-14 19H4M-14 24H4M-14 29H-4" stroke="var(--figure)" stroke-width="1.800" /></g>
      <path d="M716 296H764V322H716z" fill="#c9d6d3" /><path d="M716 303H764M716 309H764M716 315H764" stroke="var(--hull-lit)" stroke-width="1.500" /><path d="M738 296H743V322H738z" fill="var(--figure)" />
    </template>
  </g>
</template>

<script setup>
import { computed } from 'vue'
import { useGameStore } from '@/stores/game'
import { PaperFigure } from './figures.js'

defineProps({ id: { type: String, required: true } })
const game = useGameStore()
// In the second case the room on 135th Street may be empty.
const ruby = computed(() => !game.s?.past?.flags.includes('ruby_dead'))

const CRATES = [[516, 226], [602, 226], [688, 226], [516, 160], [602, 160], [559, 94]]
const HORSE = 'M12 32C4 28 0 40 2 58C8 52 10 46 13 42C16 44 17 46 17 48L13 58L20 72L27 72L23 59L30 48H54L64 56L60 72H67L73 56L66 46C72 40 74 32 77 25L85 27C90 28 95 23 93 19L83 8L82 2L77 6C70 6 65 14 58 26C44 30 26 24 12 32Z'
const HORSES = [[200, 160, '#e9efe9'], [318, 184, '#a8552f'], [546, 164, '#c9d6d3'], [672, 184, '#e9dcc8']]
const SHEETS = [212, 268, 446, 506, 566].map((x) => [x, Math.round(lineY(x + 20)) + 2])
/** Height of the washing line in the loft at a given x (a quadratic curve from 0,206 over 400,190 to 800,110). */
function lineY (x) {
  const u = x / 800
  return (1 - u) ** 2 * 206 + 2 * u * (1 - u) * 190 + u * u * 110
}
const SILLS = [28, 88, 206, 582, 642, 702, 752].flatMap((x) => [1, 2, 3].map((r) => [x - 4, r * 62 - 4])).filter(([x, y]) => !(x === 88 - 4 && y > 100))
</script>

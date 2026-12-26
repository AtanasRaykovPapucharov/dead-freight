<template>
  <!-- The same flat inks as the cover, so every picture follows the night and morning themes by itself.
       House rule: nothing floats. Heads have necks, lamps have posts, light has a source, feet have a floor. -->
  <svg class="art" viewBox="0 0 800 340" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="800" height="340" fill="var(--sky-1)" />

    <template v-if="id === 'morgue'">
      <rect width="800" height="256" fill="var(--sky-2)" />
      <rect x="318" y="10" width="482" height="246" fill="var(--city-2)" />
      <g v-for="r in 3" :key="r"><g v-for="c in 6" :key="c">
        <rect :x="244 + c * 80" :y="r * 79 - 63" width="74" height="73" fill="var(--city-1)" /><rect :x="267 + c * 80" :y="r * 79 - 24" width="28" height="6" fill="var(--hull)" />
      </g></g>
      <rect y="256" width="800" height="84" fill="var(--city-2)" />
      <path d="M340 0V34" stroke="var(--figure)" stroke-width="5" /><path d="M300 58q8-30 40-30t40 30z" fill="var(--figure)" /><path d="M326 58h28q-2 9-14 9t-14-9z" fill="var(--lamp)" />
      <path d="M302 58h76L540 340H150z" fill="var(--lamp)" opacity=".22" />
      <g fill="none" stroke="var(--figure)" stroke-width="7"><path d="M232 240V310M470 240V310M232 288H470" /></g><g fill="var(--figure)"><circle cx="232" cy="314" r="8" /><circle cx="470" cy="314" r="8" /></g>
      <path d="M462 236V214q2-16 12-17q9 1 7 14l-3 25z" fill="#d9b595" /><path d="M476 199q16 2 18 17" stroke="var(--figure)" stroke-width="2" fill="none" /><path d="M487 214l15 4l-5 24l-15-4z" fill="var(--taxi)" />
      <path d="M212 238q-2-30 20-32q18 0 26 14q30-14 78-8q50 4 80-6q38-8 50 8q6 10 4 24z" fill="#e9efe9" /><path d="M204 236h276v10H204z" fill="var(--figure)" />
      <PaperFigure who="man" transform="translate(74 104) scale(1.04)" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'club'">
      <rect width="800" height="340" fill="var(--city-2)" />
      <g stroke="var(--hull)" stroke-width="5" opacity=".55"><path v-for="i in 20" :key="i" :d="`M${i * 40} 0V286`" /></g>
      <path d="M0 12H800" stroke="var(--figure)" stroke-width="7" /><path d="M556 12v12" stroke="var(--figure)" stroke-width="7" /><path d="M538 22h36l8 26h-52z" fill="var(--figure)" />
      <path d="M532 48h48L690 288H422z" fill="var(--lamp)" opacity=".3" /><path d="M544 48h24L634 288H478z" fill="var(--lamp)" opacity=".28" />
      <rect y="300" width="800" height="40" fill="var(--figure)" /><path d="M330 286H800v18H330z" fill="var(--lipstick)" />

      <g fill="var(--figure)">
        <path d="M640 216L748 142q26 22 20 74z" /><path d="M632 212h136q14 12 0 32H632z" /><path d="M644 240h10l-2 46h-6zM746 240h10l-2 46h-6zM698 240h6v40h-12v-5h6z" />
      </g><path d="M618 222h20v10h-20z" fill="#e9efe9" /><path d="M618 232h20v10h-20z" fill="var(--figure)" />

      <g transform="translate(507 84)">
        <path d="M50-3C66-3 73 9 70 26C69 38 62 44 50 44S31 38 30 26C27 9 34-3 50-3Z" fill="#b4482c" />
        <g fill="none" stroke="#f0cfb4" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"><path d="M31 58L10 82L-7 66" /><path d="M69 58L80 88L72 112" /></g>
        <path d="M44 30H56V45Q70 48 74 60L66 68H34L26 60Q30 48 44 45Z" fill="#f0cfb4" /><path d="M40 13Q50 3 60 13L59 25Q57 36 50 36T41 25Z" fill="#f0cfb4" /><path d="M46 29h8l-4 3z" fill="var(--lipstick)" />
        <path d="M31 57Q50 68 69 57L63 92Q80 140 88 202H12Q20 140 37 92Z" fill="#1f5946" />
      </g>
      <path d="M500 284V124L516 116" stroke="#c9d6d3" stroke-width="4" fill="none" stroke-linejoin="round" /><path d="M482 287h36l-6-6h-24z" fill="#c9d6d3" /><ellipse cx="521" cy="113" rx="9" ry="6" transform="rotate(-24 521 113)" fill="#e9efe9" />

      <g v-for="x in [120, 288]" :key="x">
        <path :d="`M${x - 44} 296h88l-10 44h-68z`" fill="var(--hull-lit)" /><ellipse :cx="x" cy="296" rx="46" ry="7" fill="#c9d6d3" />
        <path :d="`M${x} 294v-22`" stroke="var(--figure)" stroke-width="4" /><path :d="`M${x - 11} 274l5-18h12l5 18z`" fill="var(--lamp)" /><path :d="`M${x - 9} 295h18l-3-4h-12z`" fill="var(--figure)" />
      </g>
      <PaperFigure who="man" transform="translate(6 214) scale(.92)" fill="var(--figure)" /><PaperFigure who="woman" transform="translate(150 222) scale(.92)" fill="var(--figure)" /><PaperFigure who="man" transform="translate(322 226) scale(.92)" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'penn'">
      <rect width="800" height="340" fill="var(--sky-2)" />
      <g v-for="i in 4" :key="i">
        <path :d="`M${i * 200 - 176} 156V112a76 76 0 0 1 152 0V156z`" fill="var(--lamp)" opacity=".5" />
        <path :d="`M${i * 200 - 176} 156H${i * 200 - 24}L${i * 200 + 56} 340H${i * 200 - 96}z`" fill="var(--lamp)" opacity=".12" />
        <path :d="`M${i * 200 - 176} 158V112a76 76 0 0 1 152 0V158zM${i * 200 - 100} 36V158M${i * 200 - 138} 46V158M${i * 200 - 62} 46V158M${i * 200 - 176} 112H${i * 200 - 24}`" fill="none" stroke="var(--city-2)" stroke-width="5" />
      </g>
      <g fill="var(--city-2)"><path v-for="i in 5" :key="i" :d="`M${i * 200 - 212} 0h24v266h-24z`" /></g>
      <rect y="262" width="800" height="78" fill="var(--city-1)" />
      <path d="M400 0V40" stroke="var(--figure)" stroke-width="7" /><circle cx="400" cy="72" r="34" fill="var(--figure)" /><circle cx="400" cy="72" r="26" fill="#e9efe9" /><path d="M400 72V54M400 72l13 7" stroke="var(--figure)" stroke-width="4" stroke-linecap="round" />

      <g fill="var(--city-2)">
        <PaperFigure who="man" transform="translate(30 184) scale(.5)" /><PaperFigure who="woman" transform="translate(84 188) scale(.48)" /><PaperFigure who="man" transform="translate(206 176) scale(.46)" /><PaperFigure who="woman" transform="translate(306 184) scale(.5)" /><PaperFigure who="man" transform="translate(358 190) scale(.5)" />
      </g>
      <path d="M592 100h208v212H592z" fill="var(--figure)" />
      <g v-for="r in 4" :key="r"><g v-for="c in 5" :key="c">
        <rect :x="558 + c * 40" :y="60 + r * 48" width="36" height="44" :fill="r === 2 && c === 2 ? 'var(--taxi)' : 'var(--hull-lit)'" /><circle :cx="586 + c * 40" :cy="83 + r * 48" r="3" fill="var(--figure)" />
      </g></g>
      <PaperFigure who="reach" transform="translate(500 118) scale(.98)" fill="var(--figure)" /><path d="M583 196L616 212L638 190" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" />
    </template>

    <template v-else-if="id === 'tower'">
      <rect width="800" height="340" fill="var(--hull)" /><rect x="60" y="24" width="680" height="232" fill="var(--sky-1)" />
      <path fill="var(--city-1)" d="M60 256v-70h40v-40h34v60h36v-90h20v-24h12v24h20v110h34v-60h40v-36h26v80h40v-100h12v-30h8v-36h4v36h8v30h12v120h40v-76h34v40h40v-70h30v60h46v-40h36v72h48v44z" />
      <path fill="var(--city-2)" d="M60 256v-30h70v-26h40v30h80v-44h40v34h90v-20h50v30h80v-50h30v40h70v-24h40v30h90v30z" />
      <g fill="var(--lamp)"><rect v-for="(w, i) in TOWER_LIGHTS" :key="i" :x="w[0]" :y="w[1]" width="4" height="6" /></g>
      <path d="M286 24V256M514 24V256M60 140H740M60 24H740V256H60z" stroke="var(--figure)" stroke-width="9" fill="none" />
      <rect y="256" width="800" height="84" fill="var(--figure)" /><path d="M150 292H650L700 330H100z" fill="var(--lipstick)" />

      <g fill="var(--hull-lit)"><path d="M104 200q0-18 18-18h34q18 0 18 18v62h-70z" /><path d="M92 246q0-14 13-14t13 14v14h66v-14q0-14 13-14t13 14v52H92z" /><path d="M100 296h10v14h-10zM192 296h10v14h-10z" /></g>
      <path d="M118 258h66v12h-66z" fill="var(--city-1)" />

      <g fill="none" stroke="#c9d6d3" stroke-width="5" stroke-linecap="round"><path d="M676 250V214q0-10 9-10t9 9" /></g><path d="M669 250l7-26l7 26z" fill="#c9d6d3" />
      <path d="M654 246h46l-6 66h-34z" fill="var(--hull-lit)" /><path d="M652 244h50v8h-50z" fill="var(--city-1)" />

      <PaperFigure who="host" transform="translate(346 100) scale(1.02)" fill="var(--figure)" />
      <path d="M432 184L462 212L478 184" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" /><path d="M469 160h20l-4 24h-12z" fill="#e9efe9" opacity=".55" /><path d="M471 170h16l-2 14h-12z" fill="var(--taxi)" /><path d="M470 184q8-8 16 0" stroke="var(--figure)" stroke-width="6" fill="none" stroke-linecap="round" />
    </template>

    <template v-else-if="id === 'bridge'">
      <path d="M0 200h800v140H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M0 200v-70h40v-30h30v50h40v-70h24v-20h10v20h20v90h40v-40h40v70zM560 200v-60h40v-36h30v50h40v-80h30v60h40v-30h60v96z" />
      <g fill="var(--lamp)" opacity=".8"><rect v-for="(w, i) in BRIDGE_LIGHTS" :key="i" :x="w[0]" :y="w[1]" width="4" height="6" /></g>
      <path d="M0 74Q180 70 306 8M800 74Q620 70 494 8" stroke="var(--hull-lit)" stroke-width="8" fill="none" />
      <g stroke="var(--hull-lit)" stroke-width="2.500" fill="none"><path v-for="i in 8" :key="i" :d="`M304 ${14 + i * 8}L${-70 + i * 40} 292M496 ${14 + i * 8}L${870 - i * 40} 292`" /></g>
      <path fill="var(--hull)" fill-rule="evenodd" d="M292 0H508V14H500V300H300V14H292zM326 300V122Q328 72 356 48Q384 72 386 122V300zM414 300V122Q416 72 444 48Q472 72 474 122V300z" />
      <path d="M0 214q200-20 420 4t380-10v44q-220 24-420 0t-380 10z" fill="var(--sky-2)" opacity=".5" />
      <path d="M0 270H800M0 284H800" stroke="var(--figure)" stroke-width="4" /><g stroke="var(--figure)" stroke-width="4"><path v-for="i in 20" :key="i" :d="`M${i * 40} 268V300`" /></g><rect y="296" width="800" height="44" fill="var(--figure)" />
      <path d="M566 186h20L668 316H484z" fill="var(--lamp)" opacity=".24" /><path d="M576 300V190" stroke="var(--figure)" stroke-width="7" /><path d="M566 300h20l-4-10h-12z" fill="var(--figure)" /><path d="M564 166h24l-4 24h-16z" fill="var(--lamp)" /><path d="M558 168l18-14l18 14z" fill="var(--figure)" /><path d="M566 188h20v6h-20zM574 164h4v24h-4z" fill="var(--figure)" />
      <PaperFigure who="woman" transform="translate(604 176) scale(.64)" fill="var(--figure)" /><PaperFigure who="man" transform="translate(170 166) scale(.7)" fill="var(--figure)" />
      <path d="M0 304H800" stroke="var(--hull-lit)" stroke-width="3" opacity=".7" />
    </template>

    <template v-else-if="id === 'pier'">
      <path d="M0 232h800v108H0z" fill="var(--sea)" />
      <path d="M40 104V44h64v56zM128 98V58h150v32z" fill="var(--hull-lit)" /><path d="M58 46V12h30v34z" fill="var(--hull)" /><path d="M58 20h30v9H58z" fill="var(--lipstick)" /><g fill="var(--lamp)"><circle v-for="i in 5" :key="i" :cx="128 + i * 25" cy="74" r="4.500" /></g>
      <path d="M0 98L560 66Q544 190 500 284H0z" fill="var(--hull)" /><!-- no red band: tonight she sits deep -->
      <path d="M0 98L560 66l-1 8L0 107z" fill="var(--hull-lit)" /><circle cx="512" cy="176" r="6" fill="var(--hull-lit)" />
      <path d="M512 176Q536 236 548 280" stroke="var(--hull-lit)" stroke-width="4" fill="none" />
      <g stroke="var(--figure)" fill="none" stroke-linejoin="round"><path d="M676 288V10M704 288V10M676 60L704 100L676 140L704 180L676 220L704 260" stroke-width="7" /><path d="M690 84L452 44M690 100L560 62" stroke-width="9" /><path d="M690 10L454 44M690 10L744 92M690 92H748" stroke-width="5" /></g>
      <path d="M730 84h34v34h-34z" fill="var(--figure)" />
      <path d="M456 44V96" stroke="var(--figure)" stroke-width="4" /><path d="M400 124L456 92L512 124" stroke="var(--figure)" stroke-width="4" fill="none" /><rect x="394" y="122" width="124" height="38" fill="#a98758" /><path d="M394 130h124M394 152h124" stroke="var(--figure)" stroke-width="2" opacity=".5" /><path d="M456 127v28M442 141h28" stroke="var(--lipstick)" stroke-width="8" />
      <rect y="284" width="800" height="56" fill="var(--figure)" /><path d="M0 284h800v8H0z" fill="#e9efe9" opacity=".75" /><path d="M536 284v-14h-6v-8h34v8h-6v14z" fill="var(--figure)" />
      <path d="M753 138L560 340H776z" fill="var(--lamp)" opacity=".2" /><path d="M786 288V128H768" stroke="var(--figure)" stroke-width="7" fill="none" /><path d="M750 126l24-8l8 22l-26 12z" fill="var(--figure)" /><path d="M750 128l7 22l10-5z" fill="var(--lamp)" />
      <PaperFigure who="man" transform="translate(588 170) scale(.66)" fill="var(--figure)" />
      <g fill="#fff"><circle v-for="i in 60" :key="i" :cx="(i * 137) % 800" :cy="(i * 71) % 330" :r="1 + i % 3" opacity=".7" /></g>
    </template>

    <template v-else-if="id === 'airport'">
      <path d="M0 212h800v128H0z" fill="#dfe8e8" opacity=".85" /><path d="M0 212v-12h90v-14h40v14h560v-22h20v-26h30v26h20v22h40v12z" fill="var(--city-1)" />
      <ellipse cx="420" cy="254" rx="300" ry="9" fill="var(--city-2)" opacity=".45" />
      <path d="M680 116L786 104L790 116L700 136z" fill="var(--hull)" />
      <path d="M116 148C120 124 156 106 210 104H590C650 104 682 98 698 88L724 22H764L750 112C744 138 690 164 600 168H206C152 168 114 164 116 148Z" fill="var(--hull-lit)" /><path d="M116 150C190 162 640 160 748 118C738 144 690 164 600 168H206C152 168 114 164 116 150Z" fill="var(--hull)" /><path d="M134 128q8-10 28-14v14z" fill="var(--lamp)" />
      <g fill="var(--lamp)"><rect v-for="i in 11" :key="i" :x="176 + i * 32" y="120" width="13" height="13" rx="4" /></g>
      <g stroke="var(--figure)" stroke-width="8"><path d="M186 160V238M356 200V238M470 160V232" /></g><g fill="var(--figure)"><circle cx="186" cy="242" r="12" /><circle cx="356" cy="240" r="14" /><circle cx="470" cy="236" r="12" /></g>
      <path d="M330 146H486L410 214H318z" fill="var(--figure)" />
      <g fill="var(--hull)"><path d="M300 156q4-10 18-10h70v24h-70q-14 0-18-14zM264 194q4-12 20-12h86v26h-86q-16 0-20-14z" /></g>
      <g fill="#e9efe9" opacity=".8"><ellipse cx="299" cy="157" rx="4" ry="30" /><ellipse cx="263" cy="195" rx="4" ry="35" /></g><g fill="var(--figure)"><circle cx="299" cy="157" r="6" /><circle cx="263" cy="195" r="7" /></g>
      <path d="M560 116h30v46h-30z" fill="var(--lamp)" /><path d="M556 160h38L684 268H636z" fill="var(--city-2)" /><g stroke="var(--hull-lit)" stroke-width="3"><path v-for="i in 9" :key="i" :d="`M${557 + i * 8.6} ${160 + i * 11}h40`" /></g><path d="M592 162V134L682 242V268" stroke="var(--figure)" stroke-width="5" fill="none" stroke-linejoin="round" /><circle cx="652" cy="268" r="8" fill="var(--figure)" /><path d="M612 230V266h40" stroke="var(--figure)" stroke-width="5" fill="none" /><circle cx="612" cy="268" r="8" fill="var(--figure)" />
      <PaperFigure who="woman" transform="translate(480 136) scale(.78)" fill="var(--figure)" /><path d="M500 214q0-8 8-8h22q8 0 8 8v8q0 8-8 8h-22q-8 0-8-8z" fill="#a8552f" />
      <PaperFigure who="man" transform="translate(40 128) scale(.84)" fill="var(--figure)" />
      <g fill="#fff"><circle v-for="i in 70" :key="i" :cx="(i * 151) % 800" :cy="(i * 67) % 330" :r="1 + i % 3" opacity=".75" /></g>
    </template>

    <template v-else-if="id === 'cemetery'">
      <path d="M0 150h800v110H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M440 152v-22h40v-14h24v-34h16v-20h6v20h14v44h30v-30h24v44h26v-24h20v24h40v-12h30v24z" />
      <path d="M96 170h110l-12 20H108z" fill="var(--hull)" /><path d="M126 170v-14h44v14zM144 156v-14h12v14z" fill="var(--hull)" /><path d="M96 170h110l-1 4H98z" fill="var(--hull-lit)" />
      <path d="M0 240Q300 160 800 258V340H0z" fill="var(--park)" />
      <g fill="var(--hull-lit)"><path v-for="(p, i) in STONES" :key="i" :d="`M${p[0]} ${p[1]}v-34q14-18 28 0v34z`" /></g>
      <path d="M0 292Q360 236 800 306V340H0z" fill="var(--city-2)" />
      <g fill="none" stroke="var(--figure)" stroke-linecap="round"><path d="M690 306C692 260 698 210 694 142" stroke-width="16" /><path d="M695 216C676 194 654 184 636 150M695 180C716 160 738 150 750 118M694 144C692 116 682 96 668 72M694 144C700 116 712 100 718 74" stroke-width="9" /><path d="M664 188C650 184 634 186 618 180M733 146C746 146 760 142 772 134M685 108C676 106 664 108 652 102M706 110C718 108 726 102 734 92M646 166C644 154 640 142 630 132" stroke-width="5" /></g><path d="M676 312q8-14 12-34h12q4 22 14 34z" fill="var(--figure)" />
      <path d="M362 304h92v12h-92z" fill="#c4cfcc" /><path d="M370 306v-78q38-42 76 0v78z" fill="#dfe6e3" /><path d="M386 240h44M386 254h44M394 268h28" stroke="var(--hull-lit)" stroke-width="3" />
      <g stroke="#3f7a55" stroke-width="3" fill="none" stroke-linecap="round"><path d="M414 318L396 296M414 318L406 290M414 318L416 288M414 318L427 291M414 318L436 298" /></g><path d="M406 306h16l-5 8l5 8h-16l5-8z" fill="#e9efe9" /><g fill="#7d5aa6"><circle cx="396" cy="295" r="7" /><circle cx="406" cy="288" r="7" /><circle cx="417" cy="286" r="7" /><circle cx="428" cy="290" r="7" /><circle cx="437" cy="297" r="7" /></g>
      <PaperFigure who="man" transform="translate(246 134) scale(.86)" fill="var(--figure)" />
    </template>

    <template v-else-if="id === 'island'">
      <path d="M0 214h800v126H0z" fill="var(--sea)" /><path fill="var(--city-1)" d="M590 216v-62h30v-40h18v-30h8v-30h4v30h8v30h20v70h24v-50h24v60h26v-34h20v56z" />
      <g fill="#e9dcc8"><path d="M190 100V52h24v48zM240 100V60h18v40zM322 100V60h18v40zM366 100V52h24v48z" /></g><g fill="var(--hull-lit)"><path d="M186 54q16-34 32 0zM236 62q13-28 26 0zM318 62q13-28 26 0zM362 54q16-34 32 0z" /></g><g stroke="var(--hull-lit)" stroke-width="3"><path d="M202 42V22M249 52V36M331 52V36M378 42V22" /></g>
      <path d="M96 216v-72h90V96h208v48h90v72z" fill="var(--lipstick)" /><path d="M92 140h98v10H92zM390 140h98v10h-98zM182 92h216v11H182zM92 206h396v10H92z" fill="#e9dcc8" />
      <g fill="var(--lamp)"><path v-for="i in 3" :key="i" :d="`M${160 + i * 50} 206v-60q20-28 40 0v60z`" /><rect v-for="i in 3" :key="'a' + i" :x="84 + i * 26" y="164" width="12" height="26" /><rect v-for="i in 3" :key="'b' + i" :x="382 + i * 26" y="164" width="12" height="26" /></g>
      <path d="M60 214h460l-8 16H68z" fill="var(--figure)" />
      <path d="M548 264h184l-26 34H576z" fill="var(--hull)" /><path d="M584 264v-28h116v28zM622 238v-22h36v22zM634 218v-30h16v30z" fill="var(--hull)" /><path d="M544 260h192v7H544z" fill="var(--lamp)" /><g fill="var(--lamp)"><rect v-for="i in 5" :key="i" :x="578 + i * 20" y="244" width="10" height="9" /></g><path d="M634 194h16v7h-16z" fill="var(--lipstick)" />
      <g fill="none" stroke="#e9efe9" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"><path v-for="(p, i) in GULLS" :key="i" :d="`M${p[0]} ${p[1]}q8-10 14 0q6-10 14 0`" /></g>
      <path d="M40 300h160M300 322h120M560 300h170M470 246h50" stroke="var(--city-1)" stroke-width="3" />
    </template>

    <template v-else-if="id === 'clock'">
      <rect width="800" height="340" fill="var(--sky-2)" /><g fill="var(--lamp)" opacity=".85"><path v-for="i in 3" :key="i" :d="`M${i * 220 - 90} 176V84q50-60 100 0V176z`" /></g>
      <g stroke="var(--city-2)" stroke-width="5" fill="none"><path v-for="i in 3" :key="i" :d="`M${i * 220 - 40} 54V176M${i * 220 - 90} 108h100M${i * 220 - 90} 142h100M${i * 220 - 90} 176V84q50-60 100 0V176z`" /></g>
      <g fill="var(--lamp)" opacity=".18"><path v-for="i in 3" :key="i" :d="`M${i * 220 - 90} 178h100L${i * 220 + 130} 340H${i * 220 - 10}z`" /></g>
      <g v-for="(c, i) in SKY" :key="i"><polyline :points="c.map((p) => p.join()).join(' ')" stroke="#e9efe9" stroke-width="1.500" fill="none" opacity=".6" /><circle v-for="p in c" :key="p[0]" :cx="p[0]" :cy="p[1]" r="3" fill="#e9efe9" /></g>
      <rect y="272" width="800" height="68" fill="var(--city-1)" />
      <path d="M322 296V232H338V214H462V232H478V296z" fill="var(--figure)" /><path d="M346 238h108v30H346z" fill="var(--lamp)" opacity=".8" /><path d="M382 238V268M418 238V268" stroke="var(--figure)" stroke-width="4" />
      <path d="M390 216l4-24h12l4 24zM394 118q-2-14 6-22q8 8 6 22z" fill="var(--taxi)" /><ellipse cx="400" cy="156" rx="52" ry="40" fill="var(--taxi)" /><ellipse cx="357" cy="156" rx="6" ry="25" fill="#eef2ee" /><ellipse cx="443" cy="156" rx="6" ry="25" fill="#eef2ee" /><circle cx="400" cy="156" r="31" fill="#eef2ee" /><path d="M400 156l-10-19M400 156v-24" stroke="var(--figure)" stroke-width="4" stroke-linecap="round" />
      <PaperFigure who="man" transform="translate(150 132) scale(.92)" fill="var(--figure)" />
      <g transform="translate(626 134) scale(-.9 .9)"><PaperFigure who="reach" fill="var(--figure)" /><path d="M84 78L104 116L122 130" fill="none" stroke="var(--figure)" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" /><path d="M122 206V132q0-11 9-11t9 10" fill="none" stroke="var(--figure)" stroke-width="5" stroke-linecap="round" /><path d="M116 146h12l-6 56z" fill="var(--figure)" /></g>
      <g transform="translate(640 208) scale(1.04)">
        <path d="M11 36Q8 12 25 12T39 36L34 42H16Z" fill="#4a2c1c" /><PaperFigure who="child" fill="#3b5f8c" /><path d="M14 96h10v16H9l5-7zM27 96h10v9l5 7H27z" fill="var(--figure)" /><path d="M20 32h11v14q-5 4-11 0z" fill="#f0cfb4" /><path d="M15 20h21l-1 9q-2 9-9.500 9T16 29z" fill="#f0cfb4" /><path d="M9 21Q8 6 26 6T42 19Q26 14 9 21ZM25 7V2" fill="var(--lipstick)" stroke="var(--lipstick)" stroke-width="2" />
        <path d="M42 80h8v7h-8z" fill="#f0cfb4" /><path d="M42 92v-6h10v6" fill="none" stroke="var(--figure)" stroke-width="3" /><path d="M32 91h34v21H32z" fill="#a98758" /><path d="M38 91v21M60 91v21" stroke="var(--figure)" stroke-width="2" opacity=".5" />
      </g>
    </template>

    <SceneArtMore v-else :id="id" />
  </svg>
</template>

<script setup>
import { PaperFigure } from './figures.js'
import SceneArtMore from './SceneArtMore.vue'

defineProps({ id: { type: String, required: true } })

// Lit windows, each of them inside a building.
const TOWER_LIGHTS = [[72, 200], [84, 214], [108, 160], [120, 176], [144, 214], [178, 130], [180, 156], [196, 172], [210, 148], [258, 196], [268, 214], [308, 160], [366, 150], [388, 214], [402, 208], [420, 216], [446, 196], [466, 214], [488, 208], [536, 196], [548, 212], [590, 214], [612, 208], [628, 160], [718, 226]]
const BRIDGE_LIGHTS = [[14, 144], [26, 164], [52, 114], [58, 140], [84, 162], [120, 96], [126, 128], [146, 108], [152, 150], [184, 182], [216, 146], [228, 170], [576, 156], [588, 176], [612, 118], [620, 150], [648, 172], [680, 92], [688, 128], [712, 148], [750, 122], [780, 118], [768, 160]]
const STONES = [[84, 266], [176, 252], [520, 256], [574, 262], [776, 296]]
const GULLS = [[540, 70], [590, 36], [500, 120], [66, 66], [130, 34], [720, 120]]
const SKY = [[[24, 40], [90, 20], [150, 46], [206, 24]], [[330, 30], [372, 16], [430, 34], [474, 18]], [[596, 26], [650, 44], [712, 18], [770, 40]]]
</script>

<style scoped>
.art { display: block; width: 100%; height: 100%; }
</style>

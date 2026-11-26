// Drawings, one per card id. viewBox is 0 0 200 150.
// Fill classes: a red, b brass, c steel, d dark, e white, f blue, g yellow, i green, j bulb red, o orange, h none.
// Line classes: p red line, q blue line, v white line, z hose, y ladder rail. Text: t ink, tw white, tr red.
const P = {

/* ---------- sprinkler ---------- */
pendent: `<rect class="c" x="50" y="8" width="100" height="22" rx="3"/><rect class="b" x="86" y="30" width="28" height="20"/><path class="h" d="M86 50C66 62 68 102 95 112M114 50c20 12 18 52-9 62"/><rect class="j" x="95" y="52" width="10" height="54" rx="5"/><rect class="b" x="91" y="106" width="18" height="12"/><path class="b" d="M58 120h84l-7 10H65z"/><path class="q" d="M52 138l-10 8M148 138l10 8M100 136v10"/>`,

upright: `<rect class="c" x="50" y="120" width="100" height="22" rx="3"/><rect class="b" x="86" y="100" width="28" height="20"/><path class="h" d="M86 100C66 88 68 48 95 38M114 100c20-12 18-52-9-62"/><rect class="j" x="95" y="44" width="10" height="54" rx="5"/><rect class="b" x="91" y="30" width="18" height="12"/><path class="b" d="M56 30q44-26 88 0z"/><path class="q" d="M44 36l-12 12M156 36l12 12"/>`,

sidewall: `<rect class="c" x="16" y="8" width="16" height="134"/><rect class="c" x="32" y="62" width="30" height="26"/><rect class="b" x="62" y="64" width="22" height="22"/><path class="h" d="M84 64c12-18 50-16 62 4M84 86c12 18 50 16 62-4"/><rect class="j" x="88" y="70" width="54" height="10" rx="5"/><rect class="b" x="142" y="66" width="10" height="18"/><rect class="b" x="154" y="54" width="7" height="42"/><path class="b" d="M161 54h24v7h-24z"/><path class="q" d="M170 76l16 4M168 90l14 12M166 104l8 16"/>`,

concealed: `<rect class="c" x="10" y="50" width="180" height="12"/><path class="h" stroke-dasharray="5 5" d="M82 50V18h36v32"/><rect class="j" x="96" y="24" width="8" height="22" rx="4"/><path class="e" d="M56 62h88v7H56z"/><ellipse class="e" cx="100" cy="112" rx="44" ry="20"/><ellipse class="h" cx="100" cy="112" rx="34" ry="14"/>`,

escutcheon: `<rect class="c" x="10" y="24" width="180" height="12"/><path class="g" d="M50 36h100l-16 18H66z"/><rect class="b" x="90" y="54" width="20" height="12"/><path class="h" d="M90 66c-12 8-10 34 6 42M110 66c12 8 10 34-6 42"/><rect class="j" x="97" y="68" width="6" height="36" rx="3"/><path class="b" d="M70 112h60l-5 8H75z"/><path class="p" d="M184 82l-34-34M150 48l4 14M150 48l14 4"/>`,

bulb: `<rect class="e" x="44" y="14" width="30" height="122" rx="15"/><rect class="j" x="50" y="22" width="18" height="106" rx="9"/><circle class="e" cx="59" cy="42" r="6"/><rect class="b" x="100" y="52" width="58" height="20" rx="3"/><rect class="c" x="128" y="72" width="58" height="20" rx="3"/><circle class="e" cx="111" cy="62" r="4"/><circle class="e" cx="175" cy="82" r="4"/><path class="p" stroke-dasharray="4 5" d="M128 72h30"/>`,

riser: `<rect class="c" x="10" y="136" width="180" height="8"/><rect class="a" x="84" y="6" width="26" height="130"/><rect class="a" x="76" y="96" width="42" height="20" rx="3"/><rect class="c" x="94" y="84" width="6" height="12"/><rect class="a" x="80" y="78" width="34" height="7" rx="3"/><path class="h" d="M110 66h14M110 34h14"/><circle class="e" cx="138" cy="66" r="14"/><circle class="e" cx="138" cy="34" r="14"/><path class="p" d="M138 66l7-7M138 34l-7-6"/><rect class="a" x="48" y="42" width="36" height="24" rx="3"/><rect class="c" x="110" y="118" width="46" height="10"/><rect class="c" x="146" y="118" width="10" height="18"/>`,

osy: `<rect class="c" x="12" y="100" width="176" height="26"/><rect class="a" x="62" y="92" width="76" height="42" rx="4"/><rect class="a" x="52" y="88" width="10" height="50"/><rect class="a" x="138" y="88" width="10" height="50"/><path class="a" d="M78 92l8-22h28l8 22z"/><path class="h" d="M84 70V34h32v36"/><rect class="c" x="96" y="8" width="8" height="62"/><path class="h" d="M96 14h8M96 20h8M96 26h8M96 44h8M96 50h8M96 56h8M96 62h8"/><rect class="a" x="58" y="30" width="84" height="9" rx="4"/>`,

butterfly: `<rect class="c" x="12" y="92" width="176" height="32"/><rect class="a" x="84" y="84" width="32" height="48" rx="4"/><rect class="a" x="93" y="62" width="14" height="22"/><rect class="a" x="72" y="34" width="56" height="28" rx="4"/><rect class="g" x="86" y="16" width="28" height="18"/><path class="h" d="M92 25h16"/><rect class="c" x="128" y="45" width="22" height="6"/><ellipse class="e" cx="158" cy="48" rx="8" ry="24"/>`,

check: `<rect class="c" x="8" y="62" width="50" height="30"/><rect class="c" x="142" y="62" width="50" height="30"/><path class="a" d="M54 54h22q24-26 48 0h22v46H54z"/><rect class="e" x="70" y="60" width="60" height="34" rx="4"/><path class="d" d="M84 62l8-2 20 30-8 3z"/><circle class="d" cx="86" cy="62" r="4"/><path class="p" d="M66 126h66M132 126l-11-8M132 126l-11 8"/>`,

gauge: `<rect class="b" x="91" y="118" width="18" height="26"/><circle class="b" cx="100" cy="66" r="58"/><circle class="e" cx="100" cy="66" r="48"/><path class="h" d="M73 93l-5 5M62 66h-7M73 39l-5-5M100 28v-7M127 39l5-5M138 66h7M127 93l5 5"/><path class="p" d="M100 66l24-24"/><circle class="d" cx="100" cy="66" r="5"/><text class="t" x="100" y="100" text-anchor="middle" font-size="15">PSI</text>`,

maindrain: `<rect class="a" x="26" y="6" width="26" height="138"/><rect class="c" x="52" y="60" width="50" height="16"/><rect class="b" x="102" y="52" width="32" height="32" rx="5"/><rect class="c" x="115" y="32" width="6" height="20"/><rect class="a" x="96" y="24" width="44" height="9" rx="4"/><path class="c" d="M134 60h32v58h-16V76h-16z"/><path class="f" d="M150 118h16l6 26h-28z"/>`,

itv: `<rect class="c" x="8" y="56" width="150" height="16"/><rect class="b" x="40" y="50" width="32" height="28" rx="4"/><path class="a" d="M52 50V36h50v9H62v5z"/><rect class="e" x="94" y="46" width="28" height="36" rx="4"/><path class="f" d="M100 60h16v16h-16z"/><path class="c" d="M158 52h14v24h-14z"/><path class="q" d="M178 58l14-8M178 64h16M178 70l14 8"/><text class="t" x="108" y="112" text-anchor="middle" font-size="15">TEST</text>`,

flowswitch: `<rect class="c" x="8" y="84" width="184" height="42"/><rect class="e" x="58" y="89" width="84" height="32"/><path class="h" d="M100 78v12"/><ellipse class="g" cx="100" cy="105" rx="8" ry="14"/><rect class="d" x="80" y="76" width="40" height="8"/><rect class="a" x="70" y="30" width="60" height="46" rx="5"/><path class="h" d="M130 46q26 0 30-34"/><path class="q" d="M18 105h30M48 105l-9-6M48 105l-9 6"/>`,

tamper: `<rect class="c" x="14" y="112" width="130" height="24"/><rect class="a" x="50" y="104" width="58" height="38" rx="4"/><path class="h" d="M64 104V52h30v52"/><rect class="c" x="75" y="12" width="8" height="92"/><rect class="a" x="44" y="36" width="70" height="9" rx="4"/><rect class="g" x="114" y="60" width="48" height="36" rx="5"/><path class="d" d="M114 76H83v6h31z"/><path class="h" d="M162 72q22 0 26-44"/>`,

fdc: `<rect class="a" x="46" y="8" width="108" height="30" rx="4"/><text class="tw" x="100" y="30" text-anchor="middle" font-size="20">FDC</text><rect class="b" x="30" y="52" width="140" height="78" rx="10"/><circle class="b" cx="68" cy="91" r="27"/><circle class="d" cx="68" cy="91" r="15"/><circle class="b" cx="132" cy="91" r="27"/><circle class="d" cx="132" cy="91" r="15"/><path class="b" d="M62 60h12v6H62zM126 60h12v6h-12z"/>`,

piv: `<rect class="c" x="10" y="136" width="180" height="8"/><rect class="a" x="80" y="42" width="40" height="94" rx="3"/><path class="a" d="M74 42h52l-10-16H84z"/><rect class="b" x="93" y="10" width="14" height="16"/><rect class="e" x="85" y="58" width="30" height="16"/><text class="t" x="100" y="70" text-anchor="middle" font-size="10">OPEN</text><path class="h" d="M120 64h10"/><rect class="c" x="130" y="58" width="7" height="60" rx="3"/>`,

bell: `<circle class="a" cx="100" cy="66" r="52"/><circle class="h" cx="100" cy="66" r="38"/><circle class="d" cx="100" cy="66" r="9"/><path class="h" d="M164 44q12 22 0 44M176 34q20 32 0 64M36 44q-12 22 0 44M24 34q-20 32 0 64"/><rect class="e" x="58" y="124" width="84" height="20"/><path class="h" d="M68 134h64"/>`,

cabinet: `<rect class="a" x="26" y="18" width="148" height="114" rx="5"/><rect class="e" x="38" y="30" width="124" height="90"/><path class="h" d="M38 76h124"/><path class="b" d="M52 38h14v9H52zM78 38h14v9H78zM104 38h14v9h-14zM130 38h14v9h-14z"/><path class="p" d="M59 47v16M85 47v16M111 47v16M137 47v16"/><path class="h" d="M49 66h20M75 66h20M101 66h20M127 66h20"/><rect class="c" x="52" y="92" width="66" height="12" rx="4"/><path class="c" d="M118 84h28v8h-16v12h16v8h-28z"/>`,

/* ---------- fire alarm ---------- */
facp: `<rect class="a" x="34" y="8" width="132" height="134" rx="6"/><rect class="d" x="48" y="22" width="104" height="66" rx="4"/><rect class="e" x="56" y="30" width="88" height="22"/><path class="h" d="M62 38h52M62 45h34"/><circle class="i" cx="62" cy="66" r="5"/><circle class="a" cx="80" cy="66" r="5"/><circle class="g" cx="98" cy="66" r="5"/><circle class="g" cx="116" cy="66" r="5"/><path class="c" d="M126 60h18v12h-18z"/><circle class="c" cx="150" cy="116" r="7"/><text class="tw" x="92" y="121" text-anchor="middle" font-size="13">FIRE ALARM</text>`,

annunciator: `<rect class="d" x="20" y="36" width="160" height="78" rx="6"/><rect class="e" x="32" y="48" width="86" height="28"/><path class="h" d="M38 58h60M38 67h42"/><circle class="i" cx="134" cy="54" r="5"/><circle class="a" cx="150" cy="54" r="5"/><circle class="g" cx="166" cy="54" r="5"/><path class="c" d="M32 88h20v14H32zM58 88h20v14H58zM84 88h20v14H84zM110 88h20v14h-20z"/>`,

pull: `<rect class="a" x="54" y="6" width="92" height="138" rx="7"/><text class="tw" x="100" y="36" text-anchor="middle" font-size="22">FIRE</text><path class="e" d="M66 48h68v24h-20v46H86V72H66z"/><text class="t" x="100" y="66" text-anchor="middle" font-size="13">PULL</text><path class="h" d="M100 82v26M100 108l-7-8M100 108l7-8"/>`,

smoke: `<rect class="c" x="10" y="14" width="180" height="10"/><path class="e" d="M40 24h120v14q-10 32-60 32T40 38z"/><path class="h" d="M54 44h92M64 54h72"/><circle class="a" cx="100" cy="34" r="4"/><path class="h" stroke-dasharray="2 7" d="M70 140q-10-14 0-26t0-26M100 144q-10-14 0-26t0-26M130 140q-10-14 0-26t0-26"/>`,

heat: `<rect class="c" x="10" y="14" width="180" height="10"/><path class="e" d="M46 24h108v10l-24 24H70L46 34z"/><rect class="c" x="88" y="58" width="24" height="14" rx="4"/><circle class="a" cx="62" cy="34" r="3"/><path class="p" d="M70 140q-9-10 0-20t0-20M100 144q-9-10 0-20t0-20M130 140q-9-10 0-20t0-20"/>`,

duct: `<rect class="c" x="8" y="56" width="184" height="72"/><path class="q" d="M22 104h34M56 104l-9-6M56 104l-9 6M134 104h34M168 104l-9-6M168 104l-9 6"/><rect class="e" x="66" y="12" width="68" height="44" rx="4"/><circle class="e" cx="100" cy="34" r="13"/><circle class="a" cx="100" cy="34" r="4"/><rect class="b" x="95" y="56" width="10" height="60"/><path class="h" d="M95 70h10M95 82h10M95 94h10M95 106h10"/>`,

hornstrobe: `<rect class="a" x="56" y="6" width="88" height="138" rx="7"/><rect class="e" x="68" y="18" width="64" height="48" rx="7"/><path class="g" d="M104 24L90 44h10l-4 16 16-22h-10z"/><path class="h" d="M70 82h60M70 93h60M70 104h60"/><text class="tw" x="100" y="132" text-anchor="middle" font-size="15">FIRE</text>`,

smokealarm: `<circle class="e" cx="74" cy="74" r="56"/><circle class="h" cx="74" cy="74" r="43"/><circle class="c" cx="74" cy="74" r="15"/><circle class="i" cx="104" cy="48" r="4"/><rect class="d" x="146" y="62" width="38" height="62" rx="4"/><rect class="b" x="146" y="62" width="38" height="20"/><circle class="c" cx="156" cy="56" r="5"/><rect class="c" x="168" y="51" width="10" height="10"/><text class="tw" x="165" y="110" text-anchor="middle" font-size="14">9V</text>`,

batteries: `<rect class="d" x="18" y="52" width="76" height="84" rx="5"/><rect class="d" x="106" y="52" width="76" height="84" rx="5"/><rect class="a" x="28" y="40" width="12" height="12"/><rect class="c" x="72" y="40" width="12" height="12"/><rect class="a" x="116" y="40" width="12" height="12"/><rect class="c" x="160" y="40" width="12" height="12"/><path class="h" d="M78 40V22h44v18"/><text class="tw" x="56" y="102" text-anchor="middle" font-size="20">12V</text><text class="tw" x="144" y="102" text-anchor="middle" font-size="20">12V</text>`,

communicator: `<rect class="d" x="136" y="8" width="6" height="40"/><path class="h" d="M150 14q10 9 0 18M158 8q16 15 0 30"/><rect class="c" x="46" y="48" width="108" height="92" rx="6"/><circle class="i" cx="64" cy="64" r="5"/><circle class="g" cx="80" cy="64" r="5"/><path class="i" d="M64 114h12v14H64zM82 104h12v24H82zM100 94h12v34h-12zM118 84h12v44h-12z"/>`,

module: `<path class="p" d="M8 56q28 0 50 12"/><path class="h" d="M8 96q28 0 50-10M142 68q28 0 50-16M142 92q28 4 50 12"/><rect class="e" x="56" y="28" width="88" height="94" rx="5"/><rect class="i" x="68" y="40" width="64" height="46"/><circle class="a" cx="118" cy="54" r="5"/><path class="d" d="M76 48h22v12H76z"/><path class="g" d="M72 96h10v14H72zM88 96h10v14H88zM104 96h10v14h-10zM120 96h10v14h-10z"/>`,

doorholder: `<rect class="c" x="8" y="6" width="18" height="138"/><rect class="d" x="26" y="50" width="30" height="34" rx="4"/><rect class="c" x="56" y="57" width="9" height="20"/><rect class="c" x="68" y="60" width="7" height="14"/><rect class="b" x="75" y="6" width="14" height="138"/><path class="p" d="M104 67h58M162 67l-11-8M162 67l-11 8"/><path class="h" d="M30 50V30"/>`,

/* ---------- tools ---------- */
pipewrench: `<rect class="a" x="10" y="68" width="114" height="22" rx="9"/><rect class="c" x="122" y="60" width="36" height="34"/><path class="c" d="M158 80h30v14h-30z"/><path class="c" d="M136 60V34h52v32h-12V48h-26v12z"/><rect class="b" x="136" y="48" width="14" height="12"/><path class="h" d="M139 48v12M143 48v12M147 48v12M178 66v-4M183 66v-4M164 80v4M170 80v4M176 80v4M182 80v4"/>`,

headwrench: `<rect class="c" x="10" y="64" width="124" height="20" rx="7"/><circle class="e" cx="24" cy="74" r="4"/><path class="c" d="M132 46h52v16h-34v24h34v16h-52z"/><rect class="b" x="154" y="66" width="22" height="16"/><rect class="j" x="176" y="71" width="18" height="6" rx="3"/>`,

channellock: `<path class="f" d="M12 112q46-8 88-36l8 12q-44 30-90 38z"/><path class="f" d="M12 40q48 2 92 30l-8 12Q56 56 16 54z"/><path class="c" d="M98 62l42-26 40 12-4 13-32-8-32 20z"/><path class="c" d="M102 88l36-10 40 18-5 12-38-14-28 6z"/><circle class="d" cx="116" cy="76" r="6"/>`,

adjwrench: `<rect class="c" x="10" y="66" width="118" height="20" rx="9"/><circle class="e" cx="24" cy="76" r="5"/><path class="c" d="M120 62l22-26h40v20h-20v10h-14v26h-28z"/><path class="c" d="M150 76h32v18h-32z"/><rect class="b" x="130" y="72" width="14" height="18" rx="2"/><path class="h" d="M133 76h8M133 81h8M133 86h8"/>`,

tape: `<circle class="e" cx="86" cy="78" r="58"/><circle class="f" cx="86" cy="78" r="32"/><circle class="e" cx="86" cy="78" r="21"/><path class="e" d="M134 46l48-18 5 12-46 20z"/><path class="h" d="M86 20a58 58 0 0 1 48 26"/>`,

multimeter: `<path class="p" d="M88 122q-6 24-52 14V96"/><path class="h" d="M112 122q6 24 52 14V96"/><rect class="g" x="60" y="6" width="80" height="124" rx="9"/><rect class="e" x="70" y="16" width="60" height="28"/><text class="t" x="125" y="38" text-anchor="end" font-size="19">24.6</text><circle class="d" cx="100" cy="80" r="22"/><path class="g" d="M96 80l4-20 4 20z"/><circle class="a" cx="88" cy="116" r="5"/><circle class="d" cx="112" cy="116" r="5"/>`,

smoketester: `<rect class="c" x="8" y="6" width="184" height="8"/><path class="e" d="M52 14h44v6q-4 12-22 12T52 20z"/><path class="f" d="M42 28h64l-10 38H52z"/><rect class="d" x="70" y="66" width="8" height="78"/><rect class="i" x="138" y="64" width="36" height="72" rx="5"/><rect class="e" x="148" y="52" width="16" height="12"/><text class="tw" x="156" y="104" text-anchor="middle" font-size="10">SMOKE</text>`,

magnet: `<path class="a" d="M56 132V72a44 44 0 0 1 88 0v60h-26V72a18 18 0 0 0-36 0v60z"/><rect class="c" x="56" y="112" width="26" height="20"/><rect class="c" x="118" y="112" width="26" height="20"/><path class="h" d="M40 30l-10-10M100 14V2M160 30l10-10"/>`,

dbmeter: `<circle class="d" cx="100" cy="22" r="17"/><rect class="c" x="95" y="38" width="10" height="12"/><rect class="e" x="68" y="50" width="64" height="94" rx="9"/><rect class="c" x="76" y="60" width="48" height="28"/><text class="t" x="100" y="80" text-anchor="middle" font-size="15">85 dB</text><circle class="a" cx="88" cy="110" r="6"/><circle class="c" cx="112" cy="110" r="6"/>`,

pitot: `<rect class="b" x="50" y="86" width="14" height="22"/><circle class="b" cx="57" cy="48" r="42"/><circle class="e" cx="57" cy="48" r="34"/><path class="p" d="M57 48l17-17"/><circle class="d" cx="57" cy="48" r="4"/><rect class="b" x="36" y="104" width="130" height="11" rx="3"/><rect class="b" x="156" y="80" width="11" height="26"/><rect class="d" x="36" y="115" width="14" height="30" rx="5"/><path class="q" d="M180 10v134M190 10v134M170 10v64"/>`,

hose: `<circle class="z" cx="86" cy="80" r="54"/><circle class="z" cx="86" cy="80" r="36"/><circle class="z" cx="86" cy="80" r="18"/><path class="z" d="M140 80q8-52 36-60"/><rect class="b" x="168" y="8" width="22" height="20" rx="3"/>`,

ladder: `<path class="y" d="M82 14L48 142M118 14l34 128"/><path class="y" d="M76 40h48M70 64h60M63 90h74M56 116h88"/><rect class="g" x="76" y="6" width="48" height="12"/>`,

screwdriver: `<rect class="a" x="12" y="58" width="74" height="34" rx="14"/><path class="h" d="M28 64v22M42 64v22M56 64v22M70 64v22"/><rect class="c" x="86" y="70" width="86" height="10"/><path class="c" d="M172 67l18 6v4l-18 6z"/>`,

/* ---------- standpipes and pumps ---------- */
standpipe: `<rect class="a" x="34" y="4" width="18" height="142"/><path class="h" d="M70 142h28v-14h22v-14h22v-14h30M70 72h28V58h22V44h22V30h30"/><path class="b" d="M52 96h20v14H52zM52 26h20v14H52z"/><circle class="a" cx="62" cy="88" r="7"/><circle class="a" cx="62" cy="18" r="7"/>`,

hosevalve: `<rect class="a" x="8" y="58" width="52" height="24"/><path class="b" d="M60 50h46v40H96v24H70V90H60z"/><rect class="b" x="64" y="114" width="38" height="16" rx="4"/><rect class="c" x="79" y="30" width="8" height="20"/><rect class="a" x="52" y="20" width="62" height="10" rx="5"/><path class="h" d="M102 124q30 4 22-30"/><text class="t" x="156" y="84" text-anchor="middle" font-size="24">2½"</text>`,

prv: `<path class="f" d="M8 22h24V12l20 18-20 18V38H8z"/><rect class="a" x="8" y="62" width="50" height="24"/><path class="b" d="M58 54h54v40h-12v22H70V94H58z"/><path class="b" d="M68 54l6-32h22l6 32z"/><rect class="c" x="78" y="8" width="14" height="14"/><path class="h" d="M74 30h22M72 40h26"/><path class="f" d="M80 120h10v10h6l-11 12-11-12h6z"/><circle class="e" cx="150" cy="74" r="22"/><path class="p" d="M150 74l-12-10"/><circle class="d" cx="150" cy="74" r="3"/>`,

hosecabinet: `<rect class="a" x="36" y="6" width="128" height="138" rx="5"/><rect class="e" x="48" y="18" width="104" height="114"/><path class="h" d="M62 30h66M66 30v58M78 30v58M90 30v58M102 30v58M114 30v58M126 30v58M62 88q33 16 66 0"/><circle class="a" cx="74" cy="114" r="10"/><path class="b" d="M96 108h40v10H96z"/><rect class="c" x="144" y="66" width="5" height="18"/>`,

roofmanifold: `<rect class="c" x="8" y="132" width="184" height="10"/><rect class="a" x="22" y="50" width="18" height="82"/><rect class="a" x="22" y="46" width="146" height="18" rx="3"/><path class="b" d="M58 64h20v20H58zM98 64h20v20H98zM138 64h20v20h-20z"/><path class="b" d="M55 84h26v9H55zM95 84h26v9H95zM135 84h26v9h-26z"/><circle class="a" cx="68" cy="34" r="8"/><circle class="a" cx="108" cy="34" r="8"/><circle class="a" cx="148" cy="34" r="8"/><path class="h" d="M68 42v4M108 42v4M148 42v4"/>`,

firepump: `<rect class="d" x="10" y="128" width="180" height="10"/><rect class="a" x="16" y="62" width="78" height="58" rx="9"/><path class="h" d="M30 62v58M43 62v58M56 62v58M69 62v58M82 62v58M28 120v8M82 120v8M130 120v8M156 120v8"/><rect class="c" x="94" y="84" width="20" height="14"/><rect class="a" x="132" y="28" width="22" height="34"/><rect class="a" x="126" y="22" width="34" height="9"/><circle class="a" cx="143" cy="92" r="31"/><circle class="h" cx="143" cy="92" r="13"/>`,

controller: `<rect class="d" x="72" y="134" width="9" height="12"/><rect class="d" x="119" y="134" width="9" height="12"/><rect class="a" x="52" y="6" width="96" height="128" rx="5"/><rect class="e" x="66" y="18" width="68" height="26"/><path class="h" d="M72 28h40M72 36h26"/><circle class="i" cx="74" cy="58" r="5"/><circle class="g" cx="92" cy="58" r="5"/><circle class="e" cx="110" cy="58" r="5"/><rect class="e" x="62" y="74" width="54" height="34" rx="4"/><circle class="i" cx="78" cy="91" r="9"/><circle class="j" cx="101" cy="91" r="9"/><rect class="d" x="126" y="72" width="11" height="40" rx="4"/>`,

jockey: `<rect class="d" x="56" y="132" width="88" height="10"/><rect class="a" x="34" y="104" width="50" height="13"/><rect class="a" x="116" y="104" width="50" height="13"/><rect class="c" x="84" y="62" width="32" height="70"/><path class="h" d="M84 80h32M84 96h32"/><rect class="a" x="78" y="12" width="44" height="50" rx="6"/><path class="h" d="M89 12v50M100 12v50M111 12v50"/>`,

hydrant: `<rect class="c" x="10" y="138" width="180" height="6"/><rect class="b" x="93" y="12" width="14" height="14"/><path class="g" d="M74 52q26-48 52 0z"/><rect class="g" x="80" y="52" width="40" height="76"/><rect class="g" x="72" y="48" width="56" height="9"/><rect class="g" x="68" y="126" width="64" height="12"/><rect class="g" x="56" y="70" width="24" height="22"/><rect class="g" x="120" y="70" width="24" height="22"/><circle class="g" cx="100" cy="98" r="14"/><circle class="h" cx="100" cy="98" r="6"/>`,

/* ---------- emergency and exit lights ---------- */
exitsign: `<rect class="c" x="86" y="22" width="28" height="16"/><rect class="e" x="20" y="38" width="160" height="76" rx="6"/><text class="tr" x="100" y="95" text-anchor="middle" font-size="52">EXIT</text>`,

emlight: `<rect class="e" x="46" y="66" width="108" height="66" rx="6"/><circle class="e" cx="58" cy="40" r="26"/><circle class="g" cx="58" cy="40" r="16"/><circle class="e" cx="142" cy="40" r="26"/><circle class="g" cx="142" cy="40" r="16"/><circle class="i" cx="86" cy="114" r="5"/><circle class="a" cx="112" cy="114" r="7"/>`,

combo: `<path class="h" d="M70 58l6 10M130 58l-6 10"/><rect class="e" x="30" y="66" width="140" height="70" rx="6"/><text class="tr" x="100" y="118" text-anchor="middle" font-size="44">EXIT</text><circle class="e" cx="56" cy="36" r="24"/><circle class="g" cx="56" cy="36" r="14"/><circle class="e" cx="144" cy="36" r="24"/><circle class="g" cx="144" cy="36" r="14"/>`,

testbutton: `<rect class="e" x="24" y="14" width="152" height="92" rx="7"/><text class="t" x="74" y="38" text-anchor="middle" font-size="14">TEST</text><circle class="a" cx="74" cy="68" r="18"/><text class="t" x="136" y="38" text-anchor="middle" font-size="14">CHARGE</text><circle class="i" cx="136" cy="68" r="9"/><path class="e" d="M62 148V88a12 12 0 0 1 24 0v60"/>`,

lightbattery: `<path class="p" d="M68 40q0-28-44-28"/><path class="h" d="M132 40q0-28 44-28"/><rect class="a" x="63" y="40" width="10" height="14"/><rect class="c" x="127" y="40" width="10" height="14"/><rect class="d" x="44" y="54" width="112" height="82" rx="5"/><text class="tw" x="100" y="106" text-anchor="middle" font-size="28">6V</text>`,

/* ---------- safety ---------- */
hardhat: `<path class="g" d="M38 98a62 62 0 0 1 124 0z"/><path class="g" d="M22 98h156q8 0 8 8v6H14v-6q0-8 8-8z"/><path class="h" d="M100 36v62M78 42q-9 26-9 56M122 42q9 26 9 56"/>`,

glasses: `<path class="h" d="M22 62L8 52M178 62l14-10"/><path class="e" d="M22 58h66q5 0 5 5v14q0 26-30 26H48q-26 0-26-26z"/><path class="e" d="M178 58h-66q-5 0-5 5v14q0 26 30 26h15q26 0 26-26z"/><path class="h" d="M93 66q7-6 14 0"/>`,

gloves: `<path class="o" d="M70 130V96L48 70q-6-10 4-12 6-2 12 6l10 12V24q0-8 8-8t8 8v-6q0-8 8-8t8 8v8q0-8 8-8t8 8v14q0-8 7-8t7 8v64l-6 26z"/><path class="h" d="M90 24v42M106 26v40M122 40v28"/><rect class="d" x="64" y="126" width="72" height="18" rx="3"/>`,

ear: `<path class="d" d="M42 86a58 58 0 0 1 116 0h-11a47 47 0 0 0-94 0z"/><rect class="a" x="22" y="80" width="34" height="58" rx="14"/><rect class="a" x="144" y="80" width="34" height="58" rx="14"/>`,

vest: `<path class="g" d="M60 12h22q18 28 36 0h22l24 28-16 14v84H52V54L36 40z"/><path class="c" d="M52 76h96v13H52zM52 104h96v13H52z"/><path class="h" d="M100 34v104"/>`,

threepoints: `<path class="y" d="M56 6v140M124 6v140M56 30h68M56 60h68M56 90h68M56 120h68"/><circle class="e" cx="90" cy="36" r="11"/><path class="h" d="M90 47v44M90 58L60 46M90 58l30-12M90 91l-16 26M90 91l22 10 3 14"/><circle class="a" cx="58" cy="45" r="8"/><circle class="a" cx="122" cy="45" r="8"/><circle class="a" cx="73" cy="119" r="8"/><text class="t" x="166" y="92" text-anchor="middle" font-size="48">3</text>`,

wetfloor: `<path class="g" d="M68 10h64l26 134H42z"/><path class="h" d="M100 40l24 42H76z"/><path class="h" d="M100 54v14M100 75v1"/><path class="h" d="M70 102h60M64 118h72"/>`,

tag: `<path class="h" d="M100 24q12-22 44-18"/><path class="g" d="M58 34l22-20h40l22 20v110H58z"/><circle class="e" cx="100" cy="32" r="8"/><rect class="e" x="68" y="54" width="64" height="36"/><text class="t" x="100" y="69" text-anchor="middle" font-size="11">OUT OF</text><text class="t" x="100" y="83" text-anchor="middle" font-size="11">SERVICE</text><path class="h" d="M68 104h64M68 118h64M68 132h40"/>`,

ontest: `<rect class="d" x="62" y="6" width="76" height="138" rx="11"/><rect class="e" x="69" y="20" width="62" height="104"/><text class="t" x="100" y="52" text-anchor="middle" font-size="11">ON TEST</text><circle class="i" cx="100" cy="90" r="18"/><path class="v" d="M91 83q0 16 18 16"/>`,

valvesopen: `<circle class="a" cx="84" cy="74" r="56"/><circle class="e" cx="84" cy="74" r="41"/><path class="h" d="M84 33v82M43 74h82"/><circle class="a" cx="84" cy="74" r="12"/><circle class="i" cx="156" cy="114" r="28"/><path class="v" d="M143 114l10 11 17-22"/>`
};

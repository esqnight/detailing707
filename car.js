function drawCar(svg){
  const pair=content=>content+'<g transform="scale(1 -1)">'+content+'</g>';
  const metal=(name,colors,axis='x1="0" y1="0" x2="0" y2="1"')=>
    '<linearGradient id="'+name+'" '+axis+'>'+colors.split(' ').map((stop,i,all)=>{
      const [color,pos]=stop.split(':');
      return '<stop offset="'+(pos||i*100/(all.length-1))+'%" stop-color="#'+color+'"/>';
    }).join('')+'</linearGradient>';
  const body='M5 0 Q4 -99 35 -144 Q54 -171 128 -179 Q178 -186 235 -178 L606 -176 Q719 -193 816 -175 Q861 -168 877 -144 Q896 -116 896 0 Q896 116 877 144 Q861 168 816 175 Q719 193 606 176 L235 178 Q178 186 128 179 Q54 171 35 144 Q4 99 5 0Z';
  const hood='M58 0 Q58 -80 81 -98 Q146 -124 326 -134 Q265 0 326 134 Q146 124 81 98 Q58 80 58 0Z';
  const lamp='M41 -89 Q46 -143 123 -156 L152 -155 L108 -121 L74 -106Z';
  const wing='M104 -150 Q161 -191 320 -172 L336 -146 L324 -134 Q184 -131 98 -104 L121 -130Z';
  const mirror='M339 -167 Q333 -192 362 -212 Q377 -223 385 -209 L391 -183 Q390 -170 365 -171 L359 -159Z';
  const bumper='M5 0 Q4 -110 39 -146 L95 -162 L72 -116 Q45 -70 49 0 Q45 70 72 116 L95 162 L39 146 Q4 110 5 0Z';
  const patches={bumper,hood,wings:wing,lights:lamp,mirrors:mirror};
  const paint=(id)=>'<path d="'+patches[id]+'" class="panel '+id+'"/>';
  const dual=id=>['wings','lights','mirrors'].includes(id);
  svg.innerHTML=`
  <title id="autoTitle">Спортивный седан сверху. Выберите детали для оклейки</title>
  <defs>
    ${metal('steel','232932:0 a5acb4:1 48525e:3 88929e:6 f4f8fc:10 9faab5:15 6f7884:28 969da6:42 818995:57 474f5b:76 646f7b:83 d6e1eb:90 758391:93 28303a:97 76818c:99 191c21:100')}
    ${metal('bonnet','67717d:0 ced8e2:7 858f9a:12 626e7a:19 969fab:34 838e9a:62 4c5763:79 9aa7b2:89 414957:100')}
    ${metal('roof','8996a3:0 f2f6fc:3 a1aeba:7 7d8896:17 65717e:42 505965:82 9daab6:96 4b5664:100')}
    ${metal('glass','05070b:0 121820:13 313b47:22 151c26:25 080b10:42 030507:78 1c242c:92 030609:100','x1="0" y1="0" x2=".28" y2="1"')}
    ${metal('edge','121820 768492 f4f8ff 65707b 171f29 020407')}
    ${metal('nose','151920:0 606b77:20 dfe7ef:49 9eaab6:62 54606e:95','x1="0" x2="1"')}
    ${metal('reflection','080d16:0 202c39:23 d7e9ff:25 ffffff:30 677a91:32 10151e:40 080b10:63 59718a:72 e1f4ff:74 121b25:79 020509:100','x1="0" x2="1" y2=".3"')}
    <clipPath id="shell"><path d="${body}"/></clipPath>
    <filter id="soft" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="18"/></filter>
    <filter id="led" x="-80%" y="-80%" width="260%" height="260%"><feGaussianBlur stdDeviation="5"/></filter>
  </defs>
  <g transform="rotate(-30 450 0)" stroke-linejoin="round">
    <g fill="#000" filter="url(#soft)" transform="translate(-12 24) scale(1 1.05)"><path d="${body}"/></g>
    ${pair('<rect x="114" y="-187" width="116" height="48" rx="14" fill="#06080a"/><rect x="670" y="-189" width="114" height="47" rx="12" fill="#06080a"/>')}
    <path d="${body}" stroke="#11161b" stroke-width="6" fill="url(#steel)"/>
    <path d="${body}" stroke="#dae2eb" stroke-width="1.5" fill="none"/>
    <path d="${bumper}" fill="url(#nose)" stroke="#252c36"/>
    <path d="M12 -74 Q-2 0 12 74 L32 60 Q24 0 32 -60Z" fill="#06090d" stroke="#9faab4" stroke-width="2"/>
    ${pair(`<path d="M16 -64 Q10 -30 11 -3 M22 -61 Q16 -30 17 -3" fill="none" stroke="#3b444e" stroke-width="2"/>
    <path d="M18 -88 Q24 -144 70 -151 L44 -120 L38 -82Z" fill="#080d12" stroke="#919ca8"/>
    <path d="M24 -98 L39 -126 L32 -95Z" fill="url(#edge)"/>
    <path d="${wing}" fill="url(#edge)" opacity=".55"/>
    <path d="M101 -151 Q148 -180 273 -171 L169 -164Z" fill="#e1edfc"/>
    <path d="M211 -176 L304 -169 L326 -151 L214 -161 Z" fill="#293340" opacity=".7"/>
    <path d="M247 -163 L311 -155 L289 -151 L227 -157Z" fill="#10151b"/>
    <path d="M316 -175 L333 -145 M518 -177 L519 -148 M693 -183 L673 -149 M799 -177 L791 -140" stroke="#262f39" fill="none" stroke-width="2"/>
    <path d="M337 -173 L642 -173 L526 -169Z M644 -173 Q725 -191 816 -168 Q729 -179 644 -173" fill="#eff7ff"/>
    <path d="M354 -165 L623 -165 L687 -177 L635 -161Z" fill="#1e2732"/>
    <path d="M468 -161h32m117 0h32" stroke="#1b2129" stroke-linecap="round" stroke-width="6"/>
    <path d="M468 -162h30m119 0h30" stroke="#c3ceda" stroke-width="2"/>
    <path d="M792 -144 Q846 -146 873 -119 L882 0" fill="none" stroke="#333c47" stroke-width="2"/>
    <path d="M837 -160 Q894 -147 887 0 L870 0 L865 -110Z" fill="#161519"/>
    <path d="M846 -151 Q881 -132 880 -86 L883 0" stroke="#ff3140" fill="none" stroke-width="4"/>
    <path d="M850 -143 Q873 -128 874 -92" stroke="#ff999c" fill="none" stroke-width="2"/>
    <path d="M824 -146 Q857 -135 858 -117 L862 0 L852 0Z" fill="#202934" opacity=".68"/>`)}
    <path d="${hood}" fill="url(#bonnet)" stroke="#222e3a" stroke-width="2"/>
    ${pair(`<path d="M74 -83 Q180 -122 318 -127 Q204 -118 74 -83" fill="white"/>
    <path d="M79 -77 Q169 -109 291 -104 L275 -86 Q171 -95 79 -77" fill="#263544" opacity=".55"/>
    <path d="M85 -73 Q190 -98 285 -89 Q181 -89 85 -73" fill="#e2effc"/>
    <path d="M80 -56 L259 -77 L270 -71Z" fill="#eaf4ff" opacity=".38"/>
    <path d="M60 -33 Q63 -87 86 -93 L74 -82Z" fill="#fff" opacity=".6"/>
    <path d="${lamp}" fill="url(#reflection)" stroke="#111922" stroke-width="4"/>
    <path d="M60 -114 L79 -127 M80 -127 L105 -142" stroke="#bbdcff" stroke-width="6"/>
    <path d="M45 -94 Q47 -131 123 -153 L139 -154 L107 -129" stroke="#8bd6ff" stroke-width="10" filter="url(#led)" fill="none"/>
    <path d="M45 -94 Q47 -131 123 -153 L139 -154 L107 -129 M55 -99 L89 -117" stroke="#f5ffff" stroke-width="4.5" fill="none"/>`)}
    <path d="M326 -133 Q558 -179 748 -134 Q815 0 748 134 Q558 179 326 133 Q265 0 326 -133Z" fill="url(#glass)" stroke="#313943" stroke-width="4"/>
    ${pair(`<path d="M326 -136 Q540 -176 753 -135 L674 -122 L432 -120Z" fill="#070b10" stroke="#bac8d6" stroke-width="3"/>
    <path d="M383 -137 L506 -149 L508 -129 L434 -125Z M530 -148 L638 -144 L667 -127 L529 -129Z M655 -143 L730 -136 L689 -130Z" fill="url(#glass)"/>
    <path d="M315 -127 Q538 -182 781 -131 L686 -119 L632 -121 L731 -134 Q564 -160 360 -134 L453 -113 L428 -111Z" fill="url(#steel)"/>
    <path d="M329 -121 L424 -104 L413 -94 L321 -105 Z M644 -103 L743 -124 L748 -115 L653 -94Z" fill="#f3f8ff" opacity=".65"/>
    <path d="M331 -115 L414 -102 M654 -102 L743 -120" stroke="#fff" stroke-width="3"/>
    <path d="M319 -90 L402 -83 M666 -86 L752 -100" stroke="#c6d9ef" stroke-width="2" opacity=".45"/>`)}
    <path d="M425 -118 Q538 -133 650 -117 Q682 0 650 117 Q538 133 425 118 Q393 0 425 -118Z" fill="url(#roof)" stroke="#1a2430" stroke-width="3"/>
    ${pair(`<path d="M431 -110 Q549 -125 648 -110 L647 -104 Q559 -116 431 -107Z" fill="#fff" opacity=".87"/>
    <path d="M440 -100 L631 -100 L631 -97Z" fill="white"/>
    <path d="M326 -156 L361 -196 L382 -184 L357 -150Z" fill="#0a0d11"/>
    <path d="${mirror}" fill="url(#edge)" stroke="#12181d" stroke-width="3"/>
    <path d="M343 -185 Q357 -213 381 -211" stroke="#fff" stroke-width="3" fill="none"/>`)}
    <path d="M576 0 Q635 -18 637 0 Q635 18 576 0" fill="url(#edge)"/>
    <g clip-path="url(#shell)"><path class="shine" d="M-25 -200H45L-25 200H-95Z" fill="white" opacity=".16" filter="url(#soft)"/></g>
    ${Object.keys(patches).map(id=>dual(id)?pair(paint(id)):paint(id)).join('')}
  </g>`;
}

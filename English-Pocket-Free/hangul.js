'use strict';
// A beginner's reading aid, separate from phrase cards and their saved history.
(() => {
  const initials = [
    ['ㄱ','g / k','曲がり角のような形。ㄱとㅋは別の子音です。'],
    ['ㄲ','kk','ㄱが2つ。息を強く出すㅋとも別の音です。'],
    ['ㄴ','n','Lに似た形。ナ行の入口に。'],
    ['ㄷ','d / t','コのような形。ㄷとㅌは別の子音です。'],
    ['ㄸ','tt','ㄷが2つ。濃音と呼ばれる音です。'],
    ['ㄹ','r / l','折れた階段のような形。日本語のラ行は読みの目安です。'],
    ['ㅁ','m','四角い口のような形。マ行の入口に。'],
    ['ㅂ','b / p','四角に2本の角が出たような形。'],
    ['ㅃ','pp','ㅂが2つ。濃音と呼ばれる音です。'],
    ['ㅅ','s','「人」に似た形。ㅣと組む시は「シ」に近い音です。'],
    ['ㅆ','ss','ㅅが2つ。濃音と呼ばれる音です。'],
    ['ㅇ','語頭では無音','丸い形。母音で始まる文字の先頭に置きます。下に付くとngの音です。'],
    ['ㅈ','j','ㅅの上に線を足したような形。'],
    ['ㅉ','jj','ㅈが2つ。濃音と呼ばれる音です。'],
    ['ㅊ','ch','「大」に似た形。息を伴う子音です。'],
    ['ㅋ','k','あなたのメモの「ヲ」に似た形。息を伴う子音です。'],
    ['ㅌ','t','あなたのメモの「E」に似た形。息を伴う子音です。'],
    ['ㅍ','p','上下に横線がある形。息を伴う子音です。'],
    ['ㅎ','h','あなたのメモの「鍋蓋＋丸」。ハ行の入口に。']
  ];
  // The order matches the Unicode Hangul medial indices.
  const vowels = [
    ['ㅏ','a','ア','「ト」に似た形。短い線は右。','side'],
    ['ㅐ','ae','エに近い','縦線2本と、その間の横線。ㅔとは別の母音字です。','side'],
    ['ㅑ','ya','ヤ','ㅏの短い線が2本。','side'],
    ['ㅒ','yae','イェに近い','ㅑに縦線を足した形。','side'],
    ['ㅓ','eo','オに近い','ㅏを左右反転したような形。ㅗと区別します。','side'],
    ['ㅔ','e','エに近い','あなたのメモの「薄いH」。右にも縦線があります。','side'],
    ['ㅕ','yeo','ヨに近い','ㅓの短い線が2本。ㅛとは別です。','side'],
    ['ㅖ','ye','イェに近い','ㅕに縦線を足した形。','side'],
    ['ㅗ','o','オ','短い線が上向き。唇を丸めるオ。','stack'],
    ['ㅘ','wa','ワ','ㅗ＋ㅏ。下と右に広がる形です。','mixed'],
    ['ㅙ','wae','ウェに近い','ㅗ＋ㅐ。','mixed'],
    ['ㅚ','oe','ウェに近い','ㅗ＋ㅣ。音はつづりを一つずつ読むだけでは決まりません。','mixed'],
    ['ㅛ','yo','ヨ','ㅗの上向きの短い線が2本。','stack'],
    ['ㅜ','u','ウ','短い線が下向き。唇を丸めるウ。','stack'],
    ['ㅝ','wo','ウォに近い','ㅜ＋ㅓ。','mixed'],
    ['ㅞ','we','ウェに近い','ㅜ＋ㅔ。','mixed'],
    ['ㅟ','wi','ウィに近い','ㅜ＋ㅣ。','mixed'],
    ['ㅠ','yu','ユ','ㅜの下向きの短い線が2本。','stack'],
    ['ㅡ','eu','ウに近い','横一本。唇を横に引く感じのウ。ㅜと区別します。','stack'],
    ['ㅢ','ui','ウィに近い','ㅡ＋ㅣ。位置や言葉によって発音が変わります。','mixed'],
    ['ㅣ','i','イ','縦一本。','side']
  ];
  const index = (list,letter) => list.findIndex(x=>x[0]===letter);
  const combine = (initial,vowel) => String.fromCharCode(0xAC00+(initial*21+vowel)*28);
  const rows = [
    ['あ',['ア','ㅇ','ㅏ'],['イ','ㅇ','ㅣ'],['ウ','ㅇ','ㅜ'],['エ','ㅇ','ㅔ'],['オ','ㅇ','ㅗ']],
    ['か',['カ','ㅋ','ㅏ'],['キ','ㅋ','ㅣ'],['ク','ㅋ','ㅜ'],['ケ','ㅋ','ㅔ'],['コ','ㅋ','ㅗ']],
    ['さ',['サ','ㅅ','ㅏ'],['シ','ㅅ','ㅣ'],['ス','ㅅ','ㅜ'],['セ','ㅅ','ㅔ'],['ソ','ㅅ','ㅗ']],
    ['た',['タ','ㅌ','ㅏ'],['チ','ㅊ','ㅣ'],['ツ','ㅊ','ㅡ'],['テ','ㅌ','ㅔ'],['ト','ㅌ','ㅗ']],
    ['な',['ナ','ㄴ','ㅏ'],['ニ','ㄴ','ㅣ'],['ヌ','ㄴ','ㅜ'],['ネ','ㄴ','ㅔ'],['ノ','ㄴ','ㅗ']],
    ['は',['ハ','ㅎ','ㅏ'],['ヒ','ㅎ','ㅣ'],['フ','ㅎ','ㅜ'],['ヘ','ㅎ','ㅔ'],['ホ','ㅎ','ㅗ']],
    ['ま',['マ','ㅁ','ㅏ'],['ミ','ㅁ','ㅣ'],['ム','ㅁ','ㅜ'],['メ','ㅁ','ㅔ'],['モ','ㅁ','ㅗ']],
    ['や',['ヤ','ㅇ','ㅑ'],null,['ユ','ㅇ','ㅠ'],null,['ヨ','ㅇ','ㅛ']],
    ['ら',['ラ','ㄹ','ㅏ'],['リ','ㄹ','ㅣ'],['ル','ㄹ','ㅜ'],['レ','ㄹ','ㅔ'],['ロ','ㄹ','ㅗ']],
    ['わ',['ワ','ㅇ','ㅘ'],null,null,null,['ヲ','ㅇ','ㅗ']]
  ];
  let mode='kana', selected={initial:11,vowel:0,kana:'ア'}, showKana=true;
  const ko = text => `<span lang="ko">${text}</span>`;
  function inspector() {
    const c=initials[selected.initial],v=vowels[selected.vowel],char=combine(selected.initial,selected.vowel);
    let special='';
    if(selected.kana==='ツ')special='「ツ」は近い音の目安として츠（ㅊ＋ㅡ）を置いています。ㅌ＋ㅜの투は「トゥ」に近い音です。';
    else if(selected.kana==='チ')special='「チ」は近い音の치（ㅊ＋ㅣ）。ㅌ＋ㅣの티は「ティ」に近い音です。';
    else if(selected.kana==='ヲ')special='現代日本語の「ヲ」は「オ」と同じ音なので、ここでは오を置いています。韓国語に日本語のヲ専用の文字があるわけではありません。';
    else if(selected.kana==='フ')special='후はh＋uの音です。日本語の「フ」と同じ発音ではありません。';
    const soundHint=selected.kana||(selected.initial===11?v[2]:`${c[1]} ＋ ${v[1]}`);
    return `<div class="hg-inspector" id="hangul-inspector" aria-live="polite"><p class="hg-kicker">選んだ文字の組み立て</p><div class="hg-formula"><div class="hg-part hg-consonant"><small>子音</small><strong lang="ko">${c[0]}</strong><span>${c[1]}</span></div><span class="hg-operator">＋</span><div class="hg-part hg-vowel"><small>母音</small><strong lang="ko">${v[0]}</strong><span>${v[1]}</span></div><span class="hg-operator">＝</span><div class="hg-part hg-result"><small>1つの文字に</small><strong lang="ko">${char}</strong><span>${showKana?soundHint:'読みの目安は非表示'}</span></div></div><div class="hg-memory"><p><b>子音の形</b>${c[2]}</p><p><b>母音の形</b>${v[3]}</p></div><div class="hg-inspector-bottom"><p>${v[4]==='side'?'この母音は、子音の右に置きます。':v[4]==='stack'?'この母音は、子音の下に置きます。':'この母音は、子音の下と右を使って組みます。'}</p><button class="btn" data-hg-sound="${char}" aria-label="${char}の音を聞く">🔊 音を聞く</button></div>${special?`<p class="hg-caution">${special}</p>`:''}</div>`;
  }
  function chart() {
    return `<div class="hg-table-head"><div><h3>50音の並びで、近い音を探す</h3><p>文字をタップすると、上のパーツに分かれます。</p></div><button class="text-button" data-hg-action="kana-toggle" aria-pressed="${showKana}">読みの目安：${showKana?'表示':'非表示'}</button></div><div class="hg-table-wrap"><table class="hg-table"><caption>日本語の音を入口にしたハングル表。完全な発音の変換表ではありません。</caption><thead><tr><th scope="col">行</th>${['あ','い','う','え','お'].map(x=>`<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${rows.map((row,r)=>`<tr><th scope="row">${row[0]}</th>${row.slice(1).map((cell,k)=>{if(!cell)return '<td class="hg-blank"><span aria-label="この表では省略">—</span></td>';const ci=index(initials,cell[1]),vi=index(vowels,cell[2]),char=combine(ci,vi),active=selected.initial===ci&&selected.vowel===vi&&selected.kana===cell[0];return `<td><button data-hg-cell="${r}-${k}" aria-label="${cell[0]}に近い${char}を分解する" aria-pressed="${active}" class="${active?'selected':''}"><strong lang="ko">${char}</strong>${showKana?`<small>${cell[0]}</small>`:''}</button></td>`;}).join('')}</tr>`).join('')}</tbody></table></div><p class="hg-table-note">か行はㅋ、た・て・とはㅌでそろえています。ㄱ・ㄷなども別の音として使います。「チ・ツ」は同じ子音・母音の列には収まらないため、選ぶと違いを説明します。</p>`;
  }
  function parts() {
    const basic=[0,20,13,5,8,4,18,1,2,17,12,6],others=vowels.map((_,i)=>i).filter(i=>!basic.includes(i));
    const vowelButton=i=>`<button class="hg-choice ${selected.vowel===i?'selected':''}" data-hg-vowel="${i}" aria-pressed="${selected.vowel===i}" aria-label="母音${vowels[i][0]} ${vowels[i][1]}"><strong lang="ko">${vowels[i][0]}</strong><span>${vowels[i][1]}</span></button>`;
    return `<div class="hg-part-picker"><h3>1. 子音を選ぶ</h3><p>まずは表で見たパーツから。二重の子音も、ここで選べます。</p><div class="hg-choices">${initials.map((c,i)=>`<button class="hg-choice ${selected.initial===i?'selected':''}" data-hg-initial="${i}" aria-pressed="${selected.initial===i}" aria-label="子音${c[0]} ${c[1]}"><strong lang="ko">${c[0]}</strong><span>${i===11?'先頭は無音':c[1]}</span></button>`).join('')}</div><h3>2. 母音を選ぶ</h3><p>右向き・左向き、上向き・下向きで、文字も音も変わります。</p><div class="hg-choices">${basic.map(vowelButton).join('')}</div><details class="hg-more"${others.includes(selected.vowel)?' open':''}><summary>ほかの組み合わせの母音も見る</summary><div class="hg-choices">${others.map(vowelButton).join('')}</div></details></div>`;
  }
  function render() {
    return `<div class="hg-lesson" id="hangul-lesson"><div class="hg-heading"><p class="eyebrow">LETTERS, PIECE BY PIECE.</p><h2>ハングルは、パーツで読める。</h2><p>「部首」のように見ている部分は、<b>子音字・母音字</b>。まずは2つを組み合わせて、一文字を作ってみましょう。</p></div><div class="hg-modes" role="group" aria-label="ハングルの学び方"><button data-hg-mode="kana" class="${mode==='kana'?'selected':''}" aria-pressed="${mode==='kana'}">50音から探す</button><button data-hg-mode="parts" class="${mode==='parts'?'selected':''}" aria-pressed="${mode==='parts'}">パーツから作る</button></div>${inspector()}${mode==='kana'?chart():parts()}<details class="hg-more"><summary>似た音で迷ったら：オ・ウ・エとパッチム</summary><div class="hg-notes"><p><b>${ko('ㅓ')}（eo）と${ko('ㅗ')}（o）</b>どちらもカタカナではオに近い音ですが、別の母音。${ko('ㅗ')}は唇を丸め、${ko('ㅓ')}はその形をゆるめて口を開ける感覚です。</p><p><b>${ko('ㅡ')}（eu）と${ko('ㅜ')}（u）</b>${ko('ㅡ')}は唇を横に引く感じ、${ko('ㅜ')}は唇を丸めるウ。同じ「ウ」に置き換えて覚えず、音も聞き分けます。</p><p><b>${ko('ㅐ')}（ae）と${ko('ㅔ')}（e）</b>どちらもエに近い音の入口になりますが、文字は別です。この表のエ列は${ko('ㅔ')}にそろえています。</p><p><b>2つのパーツの、その先</b>${ko('한')}は${ko('ㅎ＋ㅏ＋ㄴ')}。下の${ko('ㄴ')}のように、最後に付く子音がパッチムです。日本語の「ン」は${ko('ㄴ・ㅁ・ㅇ')}など音により変わるため、この表では一つに決めていません。</p><p>アルファベット表記も読みの補助です。カタカナも含め、日本語と同じ発音だとは考えず、音声と組み合わせて使います。</p></div></details><p class="hg-source">形の連想は、あなたの表をもとにした覚え方です。文字の成り立ちの説明とは区別しています。<a href="https://www.korean.go.kr/eng_hangeul/principle/001.html" target="_blank" rel="noopener noreferrer">参考：国立国語院・ハングルの仕組み</a></p></div>`;
  }
  function handleClick(button,speak) {
    let changed=false,inspect=false;
    if(button.dataset.hgMode){if(!['kana','parts'].includes(button.dataset.hgMode))return false;mode=button.dataset.hgMode;changed=true;}
    else if(button.dataset.hgCell){const [r,k]=button.dataset.hgCell.split('-').map(Number),cell=rows[r]?.[k+1];if(!cell)return false;selected={initial:index(initials,cell[1]),vowel:index(vowels,cell[2]),kana:cell[0]};changed=true;inspect=true;}
    else if(button.dataset.hgInitial!==undefined){const i=Number(button.dataset.hgInitial);if(!Number.isInteger(i)||!initials[i])return false;selected={...selected,initial:i,kana:''};changed=true;inspect=true;}
    else if(button.dataset.hgVowel!==undefined){const i=Number(button.dataset.hgVowel);if(!Number.isInteger(i)||!vowels[i])return false;selected={...selected,vowel:i,kana:''};changed=true;inspect=true;}
    else if(button.dataset.hgAction==='kana-toggle'){showKana=!showKana;changed=true;}
    else if(button.dataset.hgSound){speak(button.dataset.hgSound);return true;}
    if(!changed)return false;
    const host=document.getElementById('hangul-lesson');if(host)host.outerHTML=render();
    if(inspect){const target=document.getElementById('hangul-inspector');target?.scrollIntoView({behavior:'smooth',block:'nearest'});}
    return true;
  }
  window.HANGUL_LESSON={render,handleClick};
})();

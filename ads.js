// 보상형 광고 연결. 구글 애드센스 "게임용 광고(H5)" 승인을 받은 뒤
// 아래 CLIENT에 게시자 ID(ca-pub-로 시작)를 넣으면 "광고 보고 이어하기", "별 2배" 버튼이 켜진다.
// 비워 두면 광고도 버튼도 없다. 아직 진짜 ID로 시험해 보지 못한 코드다.
const CLIENT='';
if(CLIENT){
  const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';
  s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+CLIENT;s.setAttribute('data-ad-frequency-hint','30s');document.head.appendChild(s);
  window.adsbygoogle=window.adsbygoogle||[];adsbygoogle.push({preloadAdBreaks:'on',sound:'on'});
  window.kokAds={show(done){let got=false;adsbygoogle.push({type:'reward',name:'kok-reward',beforeReward:show=>show(),adViewed:()=>{got=true;},adDismissed:()=>{},adBreakDone:()=>done(got)});}};
}

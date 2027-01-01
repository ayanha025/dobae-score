// 질문은 여기 한 곳에만 둔다. 보기 앞 값이 점수, x 는 평가 제외.
const API='https://kcfrdlcnwzfsxslryywl.supabase.co/rest/v1/rpc/',KEY='sb_publishable_MLzY6xsUHSdd0t68Jbzrhw_88mSvXEa';
const KIND={견적:'견적 자세히 보기',조건:'조건 고르기',상담:'상담 신청'};
const O=[['2','네'],['1','조금 아쉬워요'],['0','아니요']];
const Q=[['first','가장 중요한 내용이 바로 보이나요?'],['own','글을 안 읽어도 도배 서비스 같나요?'],['shape','제목과 버튼 모양이 통일돼 보이나요?'],['group','관련 있는 내용끼리 잘 묶여 보이나요?'],['all','이대로 앱에 내보내도 괜찮나요?']];
async function rpc(f,b){const c=new AbortController(),t=setTimeout(()=>c.abort(),15000);try{const r=await fetch(API+f,{method:'POST',headers:{apikey:KEY,'content-type':'application/json'},body:JSON.stringify(b),signal:c.signal});const x=await r.text();if(!r.ok)throw Error(x);return x?JSON.parse(x):null}finally{clearTimeout(t)}}

const status = document.getElementById('cd-member-number');
const retry = document.getElementById('cd-member-retry');
const url = 'https://kwaqnjfdslwkzqmfilak.supabase.co';
const key = 'sb_publishable_Oe0EDZO5FBwvaFVVHR9CuQ_asnWdFMk';
let client, busy = false;
async function register() {
  if (busy || !admitted()) return;
  busy = true;
  retry.hidden = true;
  status.textContent = '会員番号を確認中です。';
  try {
    if (!client) {
      const {createClient} = await Promise.race([import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm'),new Promise((_,reject)=>setTimeout(()=>reject(new Error('SDK timeout')),12000))]);
      client = createClient(url,key,{auth:{storageKey:'club-diamond-auth-v1',persistSession:true,autoRefreshToken:true},global:{fetch:(input,init)=>fetch(input,{...init,signal:AbortSignal.timeout(12000)})}});
    }
    const issue = async () => {
      let {data,error} = await client.auth.getSession();
      if(error) throw error;
      if(!data.session){
        ({data,error} = await client.auth.signInAnonymously());
        if(error) throw error;
      }
      if(!data.session || !admitted()) throw new Error('No active admission');
      const result = await client.rpc('get_member_number');
      if(result.error) throw result.error;
      const number = String(result.data);
      if(!/^[1-9]\d*$/.test(number)) throw new Error('Invalid member number');
      status.textContent = 'MEMBER No. '+number.padStart(6,'0');
      window.cdRegistrySession = {client, userId:data.session.user.id};
      window.dispatchEvent(new Event('cd-registry-ready'));
    };
    if(navigator.locks) await navigator.locks.request('club-diamond-register-v1',issue);
    else await issue();
  } catch(error) {
    console.warn('CLUB DIAMOND registry unavailable',error?.message);
    status.textContent = '会員番号を確認できませんでした。';
    retry.hidden = false;
  } finally { busy = false; }
}
retry.addEventListener('click',register);
register();

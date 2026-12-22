// Read-only check. No synthesis requests, no writing secrets or provider responses.
import { voices, model, lines } from './elevenlabs-lines.mjs';

const key = process.env.ELEVENLABS_API_KEY;
const pilot = lines.filter(r=>r.pilot);
const count = rows=>rows.reduce((n,r)=>n+r.tts_input_character_count,0);
console.log('Text characters only · pilot',count(pilot),'· IV + V',count(lines));
if(!key){
  console.log('No ELEVENLABS_API_KEY available in this process. No network request made.');
  process.exitCode = 2;
}else{
  async function check(path,describe){
    try{
      const response=await fetch('https://api.elevenlabs.io/v1/'+path,{
        method:'GET',redirect:'error',headers:{'xi-api-key':key},signal:AbortSignal.timeout(15000)
      });
      if(!response.ok)throw Error(String(response.status));
      describe(await response.json());
    }catch(error){
      console.error(path,'not verified',/^\d{3}$/.test(error.message)?error.message:'');
      process.exitCode=1;
    }
  }
  await check('user/subscription',data=>{
    if(!Number.isFinite(data.character_count)||!Number.isFinite(data.character_limit))throw Error();
    console.log('Usage',data.character_count,'of',data.character_limit);
  });
  await check('models',data=>{
    if(!data.some(m=>m.model_id===model && m.can_do_text_to_speech))throw Error();
    console.log(model,'listed for TTS');
  });
  for (const [name,id] of Object.entries(voices)){
    await check('voices/'+id,data=>{
      if(data.voice_id!==id)throw Error();
      console.log(name,'ID found. Listed as',data.name);
    });
  }
}

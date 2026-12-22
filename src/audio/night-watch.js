// Short user-triggered recordings. All information is also in the story.
const recordings = {
  night: new URL('../../assets/audio/case01/ch04/effects/night-watch.wav',import.meta.url),
  bell: new URL('../../assets/audio/case01/ch04/effects/church-bell.wav',import.meta.url),
  soft: new URL('../../assets/audio/case01/ch04/effects/steady-sound.wav',import.meta.url),
  whistle: new URL('../../assets/audio/case01/ch04/effects/match-whistle.wav',import.meta.url),
  knocks: new URL('../../assets/audio/case01/ch04/effects/two-knocks.wav',import.meta.url)
};

export function createWatchPlayer(update){
  let context, source, ticket = 0;
  const buffers = new Map();

  async function loadRecording(url){
    const response = await fetch(url);
    if(!response.ok)throw new Error('Recording unavailable');
    return context.decodeAudioData(await response.arrayBuffer());
  }
  function stop(){
    ++ticket;
    if(source){
      source.onended = null;
      source.stop();
      source.disconnect();
      source = null;
    }
    update('',false);
  }
  async function play(kind,label){
    stop();
    const id = ticket;
    try{
      context ??= new AudioContext();
      await context.resume();
      if(id !== ticket)return;
      const url = recordings[kind];
      if(!url)throw new Error('Unknown sound');
      update('Loading · '+label,true);
      if(!buffers.has(url)){
        buffers.set(url,loadRecording(url).catch(error=>{
          buffers.delete(url);
          throw error;
        }));
      }
      const buffer = await buffers.get(url);
      // A stop, another cue or a scene change can happen during download.
      if(id !== ticket)return;
      source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(context.destination);
      source.onended = ()=>{
        if(id !== ticket)return;
        source.disconnect();
        source = null;
        update('You can listen again.',false);
      };
      source.start();
      update('Playing · '+label,true);
    }catch{
      if(id === ticket)update('Sound unavailable. All the clues are in the text.',false);
    }
  }
  return {play,stop};
}

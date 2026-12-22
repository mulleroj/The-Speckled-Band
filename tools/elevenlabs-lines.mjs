import { nightWatch } from '../src/content/ch04.js';
import { firstScenes } from '../src/content/ch05.js';
import { lastScenes } from '../src/content/ch05-ending.js';

export const voices = {
  James:'lUTamkMw7gOzZbFIwmq4',
  Joshua:'XcewRAiLXNhG1QTvdTFl'
};
export const model = 'eleven_v3';
const pilotIds = new Set(['ch04.s01.narrator.01','ch04.s01.holmes.03','ch04.s01.watson.04']);
export const lines = [...nightWatch,...firstScenes,...lastScenes].flatMap(scene=>scene.blocks.map(block=>{
  const voice = block.speaker==='Holmes'?'James':'Joshua';
  const text = block.text.replace(/^“(.*)”$/u,'$1');
  return {
    audio_moment_id:block.id, chapter_id:scene.id.split('.')[0],scene_id:scene.id,
    pilot:pilotIds.has(block.id), source_speaker:block.speaker,voice_name:voice,
    elevenlabs_voice_id:voices[voice], model_id:model,source_text:block.text,
    tts_input_text:text,tts_input_character_count:Array.from(text).length,
    proposed_mp3_filename:block.id+'.mp3'
  };
}));

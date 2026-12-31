// Mono audio to raw 24 kHz PCM16. Process on the audio thread, independent of GPU load.
class RadioInput extends AudioWorkletProcessor{
 constructor(){
  super()
  this.phase=0;this.length=0;this.chunk=new Int16Array(960);this.samples=0;this.sum=0;this.alive=true
  this.port.onmessage=e=>{
   if(e.data==='stop'){
    if(this.length)this.port.postMessage(this.chunk.slice(0,this.length).buffer)
    this.alive=false;this.port.postMessage('done')
   }
  }
 }
 process(inputs){
  const audio=inputs[0]?.[0]
  if(!audio||!this.alive)return this.alive
  for(let i=0;i<audio.length;i++){
   this.phase+=24000
   this.sum+=audio[i];this.samples++
   while(this.phase>=sampleRate){
    const value=this.samples?this.sum/this.samples:audio[i]
    this.chunk[this.length++]=Math.round(32767*Math.min(1,Math.max(-1,value)))
    this.sum=this.samples=0
    this.phase-=sampleRate
    if(this.length===960){
     this.port.postMessage(this.chunk.buffer,[this.chunk.buffer])
     this.chunk=new Int16Array(960)
     this.length=0
    }
   }
  }
  return true
 }
}
registerProcessor('perilune-mic',RadioInput)

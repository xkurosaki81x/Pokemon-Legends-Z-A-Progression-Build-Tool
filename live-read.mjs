// Read the live file twice for metadata, and retry only bounded transient failures.
// The File System Access handle is obtained with mode:'read'; never write or repair.
const pause=ms=>new Promise(r=>setTimeout(r,ms));
export async function readStableSave(handle,parse,{attempts=3,delay=350}={}){
  let last;
  for(let n=0;n<attempts;n++){
    try{
      const fh=await handle.getFileHandle('main');
      const first=await fh.getFile();
      const bytes=await first.arrayBuffer();
      const result=await parse(bytes);
      const current=await (await handle.getFileHandle('main')).getFile();
      if(first.size!==current.size||first.lastModified!==current.lastModified||bytes.byteLength!==first.size)throw Error('Save changed while reading');
      return {result,file:first};
    }catch(e){last=e;if(e.name==='NotAllowedError'||e.name==='SecurityError')throw e;if(n+1<attempts)await pause(delay*(n+1));}
  }
  throw last??Error('No valid save read');
}

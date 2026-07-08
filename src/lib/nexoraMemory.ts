const STORAGE_KEY = "nexora_memory";


export function loadMemory(): string[] {

  if(typeof window === "undefined"){
    return [];
  }


  const data =
    localStorage.getItem(STORAGE_KEY);


  if(!data){
    return [];
  }


  return JSON.parse(data);

}




export function saveMemory(
  message:string
){

  if(typeof window === "undefined"){
    return;
  }


  const oldMemory =
    loadMemory();


  const updatedMemory = [

    ...oldMemory,

    message

  ].slice(-50);



  localStorage.setItem(

    STORAGE_KEY,

    JSON.stringify(updatedMemory)

  );


}
/* Rafraîchissement des programmes uniquement lorsque la page est visible. */
window.startProgrammeRefresh = function(load, interval = 10000){
  let timer = null;
  let inFlight = false;
  let refreshPending = false;

  async function run(){
    if(document.visibilityState !== "visible") return;
    if(inFlight){
      refreshPending = true;
      return;
    }
    inFlight = true;
    try{
      await load();
    }finally{
      inFlight = false;
      if(refreshPending && document.visibilityState === "visible"){
        refreshPending = false;
        void run();
      }
    }
  }

  function start(){
    if(timer !== null) return;
    void run();
    timer = window.setInterval(run, interval);
  }

  function stop(){
    if(timer === null) return;
    window.clearInterval(timer);
    timer = null;
  }

  document.addEventListener("visibilitychange",()=>{
    if(document.visibilityState === "visible") start();
    else stop();
  });

  if(document.visibilityState === "visible") start();
  return stop;
};

import {useState,useEffect} from "react"
import Controls from "./Controls"
import TimeDisplay from "./TimeDisplay"

function Timer(){

const [seconds,setSeconds]=useState(300)

const [running,setRunning]=useState(false)


useEffect(()=>{

let interval

if(running && seconds>0){

interval=setInterval(()=>{

setSeconds(prev=>prev-1)

},1000)

}

return()=>clearInterval(interval)

},[running,seconds])



const start=()=>{

setRunning(true)

}

const pause=()=>{

setRunning(false)

}

const reset=()=>{

setRunning(false)

setSeconds(300)

}



const minutes=Math.floor(
seconds/60
)

const remainingSeconds=
seconds%60


return(

<div>

<TimeDisplay
time={`${minutes}:${remainingSeconds}`}
/>

<Controls
start={start}
pause={pause}
reset={reset}
/>

</div>

)

}

export default Timer
import {useState,useEffect} from "react"
import Controls from "./Controls"
import TimeDisplay from "./TimeDisplay"

function Stopwatch(){

const [time,setTime]=useState(0)

const [running,setRunning]=useState(false)


useEffect(()=>{

let interval

if(running){

interval=setInterval(()=>{

setTime(prev=>prev+10)

},10)

}

return()=>clearInterval(interval)

},[running])



const start=()=>{

setRunning(true)

}

const pause=()=>{

setRunning(false)

}

const reset=()=>{

setRunning(false)

setTime(0)

}



const minutes=Math.floor(
time/60000
)

const seconds=Math.floor(
(time%60000)/1000
)

const ms=Math.floor(
(time%1000)/10
)

return(

<div>

<TimeDisplay
time={`${minutes}:${seconds}:${ms}`}
/>


<Controls
start={start}
pause={pause}
reset={reset}
/>

</div>

)

}

export default Stopwatch
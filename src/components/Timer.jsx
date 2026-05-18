import { useState, useEffect } from "react"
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

},300)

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


/* Add time functions */

const add30=()=>{

setSeconds(prev=>prev+30)

}

const add1Min=()=>{

setSeconds(prev=>prev+60)

}

const add5Min=()=>{

setSeconds(prev=>prev+300)

}



const minutes=Math.floor(seconds/60)

const remainingSeconds=seconds%60


return(

<div>

<TimeDisplay
time={`${minutes}:${String(
remainingSeconds
).padStart(2,"0")}`}
/>


{/* Time increase buttons */}

<div className="extra-buttons">

<button onClick={add30}>
+0:30
</button>

<button onClick={add1Min}>
+1:00
</button>

<button onClick={add5Min}>
+5:00
</button>

</div>


<Controls
start={start}
pause={pause}
reset={reset}
/>

</div>

)

}

export default Timer
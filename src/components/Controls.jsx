function Controls({ start, pause, reset }) {
    return (
        <div className="controls">
            <button className="start" onClick={start}>Start</button>
            <button className="pause" onClick={pause}>Pause</button>
            <button className="reset" onClick={reset}>Reset</button>
        </div>
    )
}


export default Controls
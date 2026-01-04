import { useEffect, useRef, useState } from 'react'
import './CountDownTimer.css'
export const CountDownTimer = () => {
    const [timer, setTimer] = useState({
        hour:'',
        minutes:'',
        seconds:''
    })
    const intervalRef = useRef(null)
    const [isRunning, setIsRunning] = useState(false)
    const handelChange = (value, field) => {
        value = parseInt(value,10) || 0;
        
        const copyTimer = {...timer}
        copyTimer[field] = value;
        copyTimer.minutes += Math.floor(copyTimer.seconds/60)
        copyTimer.seconds = Math.floor(copyTimer.seconds%60)
        copyTimer.hour += Math.floor(copyTimer.minutes/60)
        copyTimer.minutes = Math.floor(copyTimer.minutes%60)
        setTimer(copyTimer)
    }
    const handleStart = () => {
        
        setIsRunning(!isRunning)
        
    }
    useEffect(() => {
        intervalRef.current = setInterval(() => {
            setTimer((prevTimer) => {
                const copyPrevTime = {...prevTimer}
                if(copyPrevTime.seconds>0){
                    return copyPrevTime.seconds--
                } if(copyPrevTime.seconds<0){
                    copyPrevTime.minutes--;
                    copyPrevTime.seconds=59
                } if(copyPrevTime.minutes<0){
                    copyPrevTime.hour--
                    copyPrevTime.minutes=59
                }if(copyPrevTime.hour<0) {
                    clearInterval(intervalRef.current)
                    return {
                         hour:'',
                         minutes:'',
                        seconds:''
                    }
                }
                
                
            })
        },1000)
        return () => {
            clearInterval(intervalRef.current)
        }
    },[isRunning]);
    const handleReset = () => {
        setIsRunning(false)
        clearInterval(intervalRef.current)
    }
    return(
        <>
            <div className="input-container">
                <input 
                    type="text" 
                    placeholder='HH' 
                    value={timer.hour} 
                    onChange={(e) => handelChange(e.target.value,'hour')} />:
                <input 
                    type="text" 
                    placeholder='MM' 
                    value={timer.minutes} 
                    onChange={(e) => handelChange(e.target.value,'minutes')} />:
                <input 
                    type="text" 
                    placeholder='SS' 
                    value={timer.seconds} 
                    onChange={(e) => handelChange(e.target.value,'seconds')} />
            </div>
            <div className='btn-container'>
                <button onClick={handleStart}>{isRunning?'Pause':'Start'}</button>
                <button onClick={handleReset}>Reset</button>
            </div>
        </>
    )
}
import React, { useState } from 'react'

const BASIC_BUTTONS = [
  ['sin', 'cos', 'tan', 'π'],
  ['log', 'ln', 'e^x', '√'],
  ['(', ')', 'x^y', '!'],
  ['7','8','9','DEL'],
  ['4','5','6','+'],
  ['1','2','3','-'],
  ['.','0','/','*'],
  ['C','%','=']
]

function formatNumber(value){
  if(value === null || value === undefined) return ''
  let numValue = parseFloat(value)
  if(!isFinite(numValue)) return value.toString()
  
  if(Math.abs(numValue) > 1e10 || (Math.abs(numValue) < 1e-5 && numValue !== 0)){
    return numValue.toExponential(6)
  }
  return Math.round(numValue * 1e10) / 1e10
}

export default function Calculator(){
  const [current, setCurrent] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [overwrite, setOverwrite] = useState(false)
  const [angleMode, setAngleMode] = useState('deg') // 'deg' or 'rad'

  function clear(){
    setCurrent('0')
    setPrev(null)
    setOp(null)
    setOverwrite(false)
  }

  function del(){
    if(overwrite){
      setCurrent('0')
      setOverwrite(false)
      return
    }
    setCurrent(prev => (prev.length <= 1 ? '0' : prev.slice(0,-1)))
  }

  function appendDigit(d){
    if(overwrite){
      setCurrent(d === '.' ? '0.' : d)
      setOverwrite(false)
      return
    }
    if(d === '.' && current.includes('.')) return
    if(current === '0' && d !== '.'){
      setCurrent(d)
    } else {
      setCurrent(curr => curr + d)
    }
  }

  function chooseOp(nextOp){
    if(op && !overwrite){
      const val = evaluate()
      setPrev(String(val))
      setCurrent(String(val))
      setOverwrite(true)
    } else {
      setPrev(current)
      setOverwrite(true)
    }
    setOp(nextOp)
  }

  function evaluate(){
    const a = parseFloat(prev)
    const b = parseFloat(current)
    if(isNaN(a) || isNaN(b)) return b
    let res = 0
    switch(op){
      case '+': res = a + b; break
      case '-': res = a - b; break
      case '*': res = a * b; break
      case '/': res = b === 0 ? 'Error' : a / b; break
      case 'x^y': res = Math.pow(a, b); break
      default: return b
    }
    return Number.isFinite(res) ? +res.toFixed(10) : 'Error'
  }

  function toRadians(deg){
    return deg * (Math.PI / 180)
  }

  function toDegrees(rad){
    return rad * (180 / Math.PI)
  }

  function applySciFunction(func){
    let val = parseFloat(current)
    let result = 0

    try {
      switch(func){
        case 'sin':
          result = angleMode === 'deg' ? Math.sin(toRadians(val)) : Math.sin(val)
          break
        case 'cos':
          result = angleMode === 'deg' ? Math.cos(toRadians(val)) : Math.cos(val)
          break
        case 'tan':
          result = angleMode === 'deg' ? Math.tan(toRadians(val)) : Math.tan(val)
          break
        case 'log':
          result = Math.log10(val)
          break
        case 'ln':
          result = Math.log(val)
          break
        case 'e^x':
          result = Math.exp(val)
          break
        case '√':
          result = Math.sqrt(val)
          break
        case '!':
          result = factorial(Math.round(val))
          break
        case 'π':
          if(current === '0' || overwrite){
            setCurrent(String(Math.PI))
            setOverwrite(true)
          }
          return
        case 'e':
          if(current === '0' || overwrite){
            setCurrent(String(Math.E))
            setOverwrite(true)
          }
          return
        case '%':
          result = val / 100
          break
        default:
          return
      }

      if(!Number.isFinite(result)){
        setCurrent('Error')
      } else {
        setCurrent(String(formatNumber(result)))
      }
      setOverwrite(true)
    } catch(e){
      setCurrent('Error')
    }
  }

  function factorial(n){
    if(n < 0) return NaN
    if(n === 0 || n === 1) return 1
    if(n > 170) return Infinity
    let result = 1
    for(let i = 2; i <= n; i++){
      result *= i
    }
    return result
  }

  function handleButton(label){
    if(label === 'C') return clear()
    if(label === 'DEL') return del()
    if(label === '='){
      if(op == null || prev == null) return
      const val = evaluate()
      setCurrent(String(val))
      setPrev(null)
      setOp(null)
      setOverwrite(true)
      return
    }
    
    if(['sin','cos','tan','log','ln','e^x','√','!','π','e','%'].includes(label)){
      return applySciFunction(label)
    }
    
    if(['+','-','*','/','x^y'].includes(label)){
      chooseOp(label)
      return
    }
    
    if(['(', ')'].includes(label)){
      setCurrent(curr => curr === '0' ? label : curr + label)
      setOverwrite(false)
      return
    }
    
    appendDigit(label)
  }


  return (
    <div className="calculator">
      <div className="angle-mode">
        <button 
          className={`mode-btn ${angleMode === 'deg' ? 'active' : ''}`}
          onClick={() => setAngleMode('deg')}
        >DEG</button>
        <button 
          className={`mode-btn ${angleMode === 'rad' ? 'active' : ''}`}
          onClick={() => setAngleMode('rad')}
        >RAD</button>
      </div>
      <div className="display">
        <div className="prev">{prev ? `${formatNumber(prev)} ${op || ''}` : ''}</div>
        <div className="current">{formatNumber(current)}</div>
      </div>
      <div className="buttons">
        {BASIC_BUTTONS.flat().map(b => (
          <button
            key={b}
            className={
              b === 'DEL' ? 'del' : 
              b === 'C' ? 'clear' : 
              b === '=' ? 'equals' : 
              ['sin','cos','tan','log','ln','e^x','√','!','π','e','x^y','%'].includes(b) ? 'sci-btn' : 
              ['(', ')'].includes(b) ? 'paren-btn' : ''
            }
            onClick={() => handleButton(b)}
          >{b}</button>
        ))}
      </div>
    </div>
  )
}

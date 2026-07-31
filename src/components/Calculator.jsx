import React, { useState } from 'react'

const BUTTONS = [
  '7','8','9','DEL',
  '4','5','6','+',
  '1','2','3','-',
  '.','0','/','*',
  'C','='
]

function formatNumber(value){
  if(value === null || value === undefined) return ''
  return value.toString()
}

export default function Calculator(){
  const [current, setCurrent] = useState('0')
  const [prev, setPrev] = useState(null)
  const [op, setOp] = useState(null)
  const [overwrite, setOverwrite] = useState(false)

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
      default: return b
    }
    return Number.isFinite(res) ? +res.toFixed(10) : 'Error'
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
    if(['+','-','*','/'].includes(label)){
      chooseOp(label)
      return
    }
    appendDigit(label)
  }

  return (
    <div className="calculator">
      <div className="display">
        <div className="prev">{prev ? `${formatNumber(prev)} ${op || ''}` : ''}</div>
        <div className="current">{formatNumber(current)}</div>
      </div>
      <div className="buttons">
        {BUTTONS.map(b => (
          <button
            key={b}
            className={b === 'DEL' ? 'del' : b === 'C' ? 'clear' : b === '=' ? 'equals' : ''}
            onClick={() => handleButton(b)}
          >{b}</button>
        ))}
      </div>
    </div>
  )
}

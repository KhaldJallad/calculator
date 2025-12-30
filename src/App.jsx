import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faC, faDeleteLeft, faDivide, faXmark, faMinus, faPlus, faEquals } from '@fortawesome/free-solid-svg-icons'

function App() {
  const textarea_value = useRef(null)
  
  const show_on_screen = (e) => {
    let text_value = textarea_value.current.value;
    let value = e.currentTarget.value;
    if(text_value === "Error"){
      textarea_value.current.value = ""
      text_value = ""
    }
    switch(value){
      case "clear":
          textarea_value.current.value = ""
      break
      case "delete": 
            let new_text = text_value.slice(0, -1)
            textarea_value.current.value = new_text
      break
      case 'divide':
        text_value += '÷'
        textarea_value.current.value = text_value
      break
      case "Xmark":
        text_value += "x"
        textarea_value.current.value = text_value
      break
      case "minus":
        text_value += "-"
        textarea_value.current.value = text_value
      break
      case "plus":
        text_value += "+"
        textarea_value.current.value = text_value
      break
      default:
        text_value += value
        textarea_value.current.value = text_value
      break
      
    }
  }

  const result = (e) => {
    const value = textarea_value.current.value;
    const expr = value.replace(/X/gi, "*").replace(/÷/g, "/");
    let result = ""
    try{
      result = eval(expr)
      textarea_value.current.value = result
    }catch(error){
      textarea_value.current.value = "Error"
    }
  }

  const calculato_layout = () => {
    const buttons = []
    let counter = 1;
    for(let i = 0; i <= 18 ; i++){
      switch (i){
        case 0:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='clear' onClick={show_on_screen}><FontAwesomeIcon icon={faC} /></button>
            </div>
          )
        break
        case 1:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='delete' onClick={show_on_screen}><FontAwesomeIcon icon={faDeleteLeft} /></button>
            </div>
          ) 
        break
        case 2:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='divide' onClick={show_on_screen}><FontAwesomeIcon icon={faDivide} /></button>
            </div>
          )
        break
        case 3:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='Xmark' onClick={show_on_screen}><FontAwesomeIcon icon={faXmark} /></button>
            </div>
          )
        break
        case 7:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='minus' onClick={show_on_screen}><FontAwesomeIcon icon={faMinus} /></button>
            </div>
          )
        break
        case 11:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value='plus' onClick={show_on_screen}><FontAwesomeIcon icon={faPlus} /></button>
            </div>
          )
        break
        case 15:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-success" value="equal" onClick={result}><FontAwesomeIcon icon={faEquals} /></button>
            </div>
          )
        break
        case 16:
          buttons.push(
            <div className="col">
                
            </div>
          )
        break
        case 17:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-light" value={0} onClick={show_on_screen}>0</button>
            </div>
          )
        break
        case 18:
          buttons.push(
            <div className="col">
                <button className="px-4 py-2  btn btn-light" value={"."} onClick={show_on_screen}>.</button>
            </div>
          )
        break
        default:
        buttons.push(
        <div className="col">
            <button className="px-4 py-2  btn btn-light" value={counter} onClick={show_on_screen}>{counter}</button>
        </div>
        )
        counter += 1
      }
      
    }
    
    return buttons
  }
  return (
    <div>
      <div className = 'd-flex justify-content-center align-items-center'>
        <div className='card w-25 p-3'>
          <div className="mb-3">
            <input type = 'text'className="form-control" id="exampleFormControlTextarea1" rows="1" ref={textarea_value} disabled style={{direction:"ltr"}}/>
          </div>
          <div>
            <div className="container text-center">
              <div className="row row-cols-4 g-2">
                {calculato_layout()}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App

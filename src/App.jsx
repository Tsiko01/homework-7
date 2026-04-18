import './App.css'
import { useState } from 'react'

function App() {
    const [ rating, setRating] = useState(null)
    const [ submitted, setSubmitted] = useState(false)

    const handleSubmit = () => {
      if(rating !== null){
        setSubmitted(true)
      }
    }
    
    if(submitted){
      return (
          <div className='div'>
            <img className='responsiveImg' src="Online payment_Two Color(1) 2.png" alt="" />
            <p className='p_2'>You selected {rating} out of 5</p>
            <h2>Thank You!</h2>
            <p className='p_3'>We appreciate you taking the time to give a rating. If you ever need more support, don’t hesitate to  get in touch!</p>
          </div>
      )
    }

  return (
    <div className='div'>
      <div className='starDiv'>
        <img className='star' src="Path.png" alt="" />
      </div>

      <h1 className='h1'>How did we do?</h1>

      <p>
        Please let us know how we did with your support request.
        All feedback is appreciated to help us improve our offering!
      </p>

      <div className='numbers'>
        {[1,2,3,4,5].map((num) => (
          <div
          className={rating === num ? "number active" : "number"}
          onClick={()=> setRating(num)}
          >
          {num}
          </div>
        ))}
      </div>
      <button onClick={handleSubmit}>SUBMIT</button>
    </div>
  )
}

export default App
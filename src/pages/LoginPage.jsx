import React from 'react'
import { useSelector } from 'react-redux'

const LoginPage = () => {

  let { count } = useSelector((store) => store.counter )

  return (
    <div>
    <h1>count is {count}</h1>
    <button >ecrement</button>
    <button>Increment</button>
    <input type="text" placeholder='Enter count' />
    <button>Add to count </button>
    </div>
  )
}

export default LoginPage

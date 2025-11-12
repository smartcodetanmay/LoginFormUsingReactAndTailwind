import React from 'react'

const App = () => {
  return (
    <div className='h-screen bg-amber-700 flex justify-center items-center'>

      {/* card */}

      <div className='bg-white w-80 p-8 rounded-2xl shadow-2xl'>
        <h2 className='text-3xl font-bold text-center text-blue-500 mb-6'>
          Login
          </h2>

          {/* Email */}
          <input type="email" placeholder='Enter your Email id ' 
          className='w-full border border-amber-950 text-center rounded-2xl mb-4 py-2'
          />

          {/* Passwod */}
          <input type="password" placeholder='Enter your password'
          className='w-full border border-amber-950 rounded-2xl text-center mb-4 py-2'
          />

          {/* Confirm password */}
          <input type="Password"  placeholder='Confirm Your Password '
          className='w-full text-center rounded-2xl py-2 border border-amber-950 mb-4'
          />

          {/* button  */}

          <button className='w-full text-amber-900 py-2 rounded-2xl hover:bg-blue-600 duration-200'>Login </button>

          {/* Signup link  */}

          <p className='py-3 '>Don't Have an account </p>
          <span className='text-blue-300 font-semibold cursor-pointer hover:underline'>
            Sign up
          </span>

      </div>
    </div>
  )
}

export default App

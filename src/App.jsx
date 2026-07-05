
import { useForm } from 'react-hook-form'
import './App.css'
import axios from 'axios'
import { useState } from 'react'

function App() {
  const { register, handleSubmit,formState:{errors}} = useForm()
  const [resObj,setResponseObject]=useState({})
  const onFormsubmit = async(data) => {
    const res =await axios.post('http://localhost:5000/check',data)
    const resData = res.data
    setResponseObject(resData)
  }

  return (
    <>
      <div className="box1">
        <form onSubmit={handleSubmit(onFormsubmit)}>
          <div className="input-field">
            <label>USERNAME</label>
            <input type="email" {...register('userName',
              {
                required:'USER NAME IS REQUIRED'
              })} />
            {
              errors.userName &&
              <p className='error'>{errors.userName.message}</p>
            }
          </div>
          <div className="input-field">
            <label>PASSWORD</label>
            <input type="password" {...register('password',{
              required:'PASSWORD IS REQUIRED',
              minLength:{
                value:6,
                message:'paswword length is 6'
              }
            })}/>
            {
              errors.password &&
              <p className='error'>{errors.password.message}</p>
            }
          </div>
          <div className="input-field">
            <label htmlFor="">USER TYPE</label>
            <select {...register('userType',
              {
                required: 'SELECT USER TYPE'
              })}>
              <option value="">SELECT</option>
              <option value="USER">USER</option>
              <option value="admin">ADMIN</option>
            </select>
            {
              errors.userType &&
              <p className='error'>{errors.userType.message}</p>
            }
          </div>
          {
            resObj &&
            <p className={resObj.success ? 'success':'error'}>{resObj.message}</p>
          }
          <button>SUBMIT</button>
        </form>
      </div>
    </>
  )
}

export default App

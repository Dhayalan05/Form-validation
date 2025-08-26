import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const initialValues = { username: "", date: "", gender: "", email: "", password: "" }
  const [formValues, setFormValues] = useState(initialValues);
  const [formErrors, setFormErrors] = useState({});
  const [isSubmit, setIsSubmit] = useState(false);
  const handlechange = (e) => {

    const { name, value } = e.target;
    setFormValues({ ...formValues, [name]: value });
    console.log(formValues);
  };
  const handlesubmit = (e) => {
    e.preventDefault();
    setFormErrors(validate(formValues));
    setIsSubmit(true);
  };

  useEffect(() => {
    console.log(formErrors)
    if (Object.keys(formErrors).length === 0 && isSubmit) {
      console.log(formValues)
    }
  }, [formErrors])

  const validate = (values) => {
    const errors = {};
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
    if (!values.username) {
      errors.username = "Username is requried"
    }
    if (!values.date) {
      errors.date = "Date is requried "
    }
    if (!values.gender) {
      errors.gender = "Gender is requried"
    }
    if (!values.email) {
      errors.email = "Email is requried"
    } else if (!regex.test(values.email)) {
      errors.email = "This is not a valid email format"
    }
    if (!values.password) {
      errors.password = "Password is requried"
    } else if (values.password.length < 4) {
      errors.password = "password must be more than 4 characters"
    }
    else if (values.password.length > 10) {
      errors.password = "password cannot exceed more than 10 characters"
    }

    return errors

  }

  return (
    <>
      <div className="container">
        {Object.keys(formErrors).length === 0 && isSubmit ? (<div className='ui message succes'>Signed in successfully</div>):null }


        <form onSubmit={handlesubmit}>
          <h1>Login Form</h1>
          <div className="ui divider"></div>
          <div className="ui form">
            <div className="field">
              <label>Username</label>
              <input type="text" name='username' placeholder='Username' value={formValues.username} onChange={handlechange} />
            </div>
            <p className='color'>{formErrors.username}</p>
            <div className="field">
              <label>Date Of Brith</label>
              <input type="date" name='date' placeholder='Date of Brith' value={formValues.date} onChange={handlechange} />
            </div>
            <p className='color'>{formErrors.date}</p>
            <div className="field">
              <label>Gender</label><br></br>
              <label>
                <input type="radio" name="gender" value={formValues.male} onChange={handlechange} />
                Male
              </label>

              <label>
                <input type="radio" name="gender" value={formValues.female} onChange={handlechange} />
                Female
              </label>

              <label>
                <input type="radio" name="gender" value={formValues.other} onChange={handlechange} />
                Other
              </label>
            </div>
            <p className='color' >{formErrors.gender}</p>
            <div className="field">
              <label>Email</label>
              <input type="email" name='email' placeholder='Email' value={formValues.email} onChange={handlechange} />
            </div>
            <p className='color'>{formErrors.email}</p>
            <div className="field">
              <label>Password</label>
              <input type="password" name='password' placeholder='Password' value={formValues.password} onChange={handlechange} />
            </div>
            <p className='color'>{formErrors.password}</p>
            <button className='fliud ui button blue'>Submit</button>

          </div>
        </form>
      </div>

    </>
  )
}

export default App

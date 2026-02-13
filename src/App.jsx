import { useState } from 'react'

function App() {
  const [checked, setChecked] = useState(false);
  const [form, setForm] = useState({
    Author: "",
    Title: "",
    Body: ""
  })

  function changeForm(e) {

    const key = e.target.name;
    const value = e.target.value;

    const dataForm = { ...form };
    dataForm[key] = value;
    setForm(dataForm);
  }


  return (
    <>
      <div className='container'>
        <form className='container-form'>

          <input
            className="form-control"
            placeholder="Author"
            type="text"
            name="Author"
            value={form.Author}
            onChange={changeForm}
          />

          <input
            className="form-control"
            placeholder="Give a title to your work"
            type="text"
            name="Title"
            value={form.Title}
            onChange={changeForm}
          />

          <input
            className="form-control"
            placeholder="Describe your work"
            type="text"
            name="Body"
            value={form.Body}
            onChange={changeForm}
          />

          <input
            className="form-control"
            placeholder="Check"
            type="checkbox"
            name="Check"
            checked={checked}
            value={form.Check}
            onChange={(e) => { setChecked(e.target.checked) }}
          /> It has to be public?

        </form>
        <div className='card'>
          <p className='card-section'>Author: {form.Author}</p>
          <p className='card-section'>Title: {form.Title}</p>
          <p className='card-section'>Description: {form.Body}</p>
          {checked ? <p className='public'>Pubblico</p> : <p className='public'>Privato</p>}
        </div>
      </div>

    </>
  )
}

export default App

function ContactForm() {
  return (
    <form onSubmit={(event) => event.preventDefault()}>
      <div className='row g-3'>
        <div className='col-12 col-md-6'>
          <label htmlFor='firstName' className='form-label'>
            First name
          </label>
          <input id='firstName' className='form-control' type='text' />
        </div>
        <div className='col-12 col-md-6'>
          <label htmlFor='lastName' className='form-label'>
            Last name
          </label>
          <input id='lastName' className='form-control' type='text' />
        </div>
        <div className='col-12'>
          <label htmlFor='email' className='form-label'>
            Email
          </label>
          <input id='email' className='form-control' type='email' />
        </div>
        <div className='col-12'>
          <label htmlFor='message' className='form-label'>
            Message
          </label>
          <textarea id='message' className='form-control' rows='4'></textarea>
        </div>
        <div className='col-12'>
          <button type='submit' className='btn btn-primary'>
            Send message
          </button>
        </div>
      </div>
    </form>
  )
}

export default ContactForm
import React from 'react'

const FormWrapper = ({children, onSubmit})  => {
  return (
    <form onSubmit={onSubmit}>
      {children}
    </form>
  )
}

export default FormWrapper

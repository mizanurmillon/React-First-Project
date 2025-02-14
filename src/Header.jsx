import React from 'react'

function Header({headerInfo,name,children}) {
    // let {headerInfo} =props
  return (
    <div>
        <h1>Welcome To The Header Section</h1>
        <div>Hello Wold</div>
        {children}
        <p>{name} | Email : { headerInfo.email } | { headerInfo.phone } | { headerInfo.age} Year </p>
    </div>
  )
}

function Name(){
    return (
        <div>My Name is Md Mizanur Rahman</div>
    )
}

export {Header,Name}

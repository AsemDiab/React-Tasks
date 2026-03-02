import React from 'react'

type TitleProp={title:string}
export default function Title({title}:TitleProp) {
  return (
        <h1 id="padTitle">{title}</h1>
  )
}

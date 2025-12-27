//  import React from 'react'
 import ReactMarkdown from 'react-markdown'
//  import ReactDom from 'react-dom'
 export  default function ClaudeRecepie(props){
return(
 <section className='suggested-recipe-container'>
  <h2>Chef Claude Recommends:</h2>
   <ReactMarkdown>{props.recipe}</ReactMarkdown>
</section>)}
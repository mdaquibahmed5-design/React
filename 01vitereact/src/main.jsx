import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'


function MYApp()
{
  return (
    <div>
      <h1>Custom App | chai</h1>
      </div>
  )
}

const anotherElement = (
<a href="https://google.com" target='_blank'>
  visit google
</a>)

const anotherUser =" chai aur react ";

const reactElement = React.createElement(
'a',
{href:'https://google.com', target:'_blank'}, 
  'Click me to visit google',
  anotherUser
)

createRoot(document.getElementById('root')).
render(
  <StrictMode>
   {reactElement}
  </StrictMode>
)
 
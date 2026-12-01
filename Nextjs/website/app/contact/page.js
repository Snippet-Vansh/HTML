import React from 'react'
import Script from 'next/script'

const contact = () => {
  return (
    <div>
        <Script>
            {'alert("Welcome to contact page")'}
        </Script>
      contact
    </div>
  )
}

export default contact


export const metadata = {
  title: "Contact facebook - connect with the world",
  description: "this is the facebook and we can connect with the world with facebook",
};

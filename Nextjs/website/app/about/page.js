import React from 'react'
import Script from 'next/script'

const about = () => {
  return (
    <div>
        <Script>
            {'alert("Welcome to about page")'}
        </Script>
      About
    </div>
  )
}

export default about


export const metadata = {
  title: " About facebook - connect with the world",
  description: "this is the facebook and we can connect with the world with facebook",
};


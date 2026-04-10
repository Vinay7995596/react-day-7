import React, { useRef, useState } from 'react'
import './profile.css'
import demoimage from '../assets/profile.png'


export default function Profile() {

  const [imageurl, setImageurl] = useState('')
  const [image, setImage] = useState(false)

  const imageref = useRef(null)

  const handleChange = () => {
    imageref.current.click()

  }

  const handleinput = (e) => {
    const profile = e.target.files[0]

    if (profile) {
      const imageurl = URL.createObjectURL(profile)
      setImageurl(imageurl)
      setImage(true)
      // console.log(imageurl);

    }
  }

  return (
    <div>
      <div className='main-container'>
        <div className='main-sub-container'>
          <h3 className='heading'>Profile Picture</h3>
          <input type='file' ref={imageref} onChange={handleinput} hidden />
          {
            image ?
              <img src={imageurl} className='profile-pic-container' onClick={handleChange} />
              :
              <div className='profile-pic-container' onClick={handleChange}><img className='demo-image-content' src={demoimage} />
              </div>
          }
        </div>
      </div>
    </div>
  )
}

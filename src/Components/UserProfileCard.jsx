import React from 'react'
import './UserProfileCard.css'
import profile_icon from '../assets/telegram_image.jpg'

export const UserProfileCard = () => {
     const [clicked, setClicked] = React.useState(false)

  return ( 
    <div className= 'upc'>
    <div className ="gradient"></div>
    <div className = "profile-down">
        <img src={profile_icon} alt=""/>
        <div className="profile-title">Claret Kanyima</div>
        <div className="profile-description">
I am a software developer with a passion for creating innovative solutions and learning new technologies. I enjoy working on challenging projects that allow me to grow my skills and contribute to meaningful outcomes.
        </div>
       <div 
          className="profile-button" 
          onClick={() => setClicked(!clicked)}
        >
          <a href="mailto:claretkanyima@gmail.com">
            {clicked ? "Thanks!" : "Contact Me"}
          </a>
        </div>
    </div>
    </div>
  )
}


export default UserProfileCard
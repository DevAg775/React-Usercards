import React from 'react'
import { Bookmark } from 'lucide-react'

export const Card = (props) => {
  return (
    <div>
    <div className="card">
       <div>
        <div className="top">
        <img src={props.brandLogo} alt="" />
        <button>Save < Bookmark size={12}/> </button>
       </div>
       <div className="centre">
       <h3>{props.company} <span>{props.datePosted}</span></h3>
       <h2>{props.post}</h2>
       <div>
        <h4>{props.tag1}</h4>
        <h5>{props.tag2}</h5>
       </div>
       </div>
       </div>
       <div className="bottom">
        <div>
          <h3>{props.pay}</h3>
          <p>{props.location}</p>
        </div>
        <button>Apply Now</button>
       </div>
      </div>

    </div>
  )
}

export default Card
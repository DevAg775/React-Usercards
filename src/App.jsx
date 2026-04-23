import React from 'react'
import Card from './components/Card'

const jobs = [
  {
    brandLogo: "https://img.freepik.com/premium-vector/logo-google_798572-207.jpg?semt=ais_hybrid&w=740&q=80",
    company: "Google",
    datePosted: "5 days ago",
    post: "Frontend Developer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ3pHIqQecJfV9eDO0alJx1Q_Ohe-92WYAXg&s",
    company: "Meta",
    datePosted: "2 weeks ago",
    post: "React Developer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://logo.clearbit.com/amazon.com",
    company: "Amazon",
    datePosted: "1 week ago",
    post: "SDE I",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$40/hr",
    location: "Chennai, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/017/396/804/small_2x/netflix-mobile-application-logo-free-png.png",
    company: "Netflix",
    datePosted: "3 weeks ago",
    post: "UI Engineer",
    tag1: "Contract",
    tag2: "Senior",
    pay: "$70/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://substackcdn.com/image/fetch/$s_!G1lk!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2F8ed3d547-94ff-48e1-9f20-8c14a7030a02_2000x2000.jpeg",
    company: "Apple",
    datePosted: "10 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Microsoft_logo.svg/500px-Microsoft_logo.svg.png",
    company: "Microsoft",
    datePosted: "4 days ago",
    post: "Software Engineer",
    tag1: "Full Time",
    tag2: "Junior",
    pay: "$48/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://static.vecteezy.com/system/resources/thumbnails/050/816/820/small/uber-transparent-icon-free-png.png",
    company: "Uber",
    datePosted: "6 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://www.theriver.asia/wp-content/uploads/2020/01/pngkey.com-airbnb-logo-png-605967.png",
    company: "Airbnb",
    datePosted: "2 months ago",
    post: "React Developer",
    tag1: "Remote",
    tag2: "Senior",
    pay: "$75/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://img.freepik.com/premium-vector/vector-linkedin-apps-logo-rounded-asset-isolated_1004619-457.jpg?semt=ais_hybrid&w=740&q=80",
    company: "LinkedIn",
    datePosted: "3 days ago",
    post: "Frontend Engineer",
    tag1: "Full Time",
    tag2: "Mid Level",
    pay: "$52/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTg4ILmmG5ZASpKjKHOnBnqoULaxVRCAZlhEg&s",
    company: "Twitter (X)",
    datePosted: "8 days ago",
    post: "UI Developer",
    tag1: "Contract",
    tag2: "Senior",
    pay: "$65/hr",
    location: "Remote"
  }
];

 const App = () => {
  return (
    <div className='parent'>
      {jobs.map(function(elem,idx){
       return <div key={idx}>
        <Card brandLogo={elem.brandLogo}
    company={elem.company}
    datePosted={elem.datePosted}
    post={elem.post}
    tag1={elem.tag1}
    tag2={elem.tag2}
    pay={elem.pay}
    location={elem.location}/>
       </div>
      })}
      
    </div>
  )
}

export default App
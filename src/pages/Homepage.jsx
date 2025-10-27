import React from 'react'
import { Link } from 'react-router-dom'

function Homepage() {
  return (
    <>
     <section style={{ width: "100%", height:"600px", overflow: 'hidden' , backgroundImage: "url('https://static.vecteezy.com/system/resources/thumbnails/032/947/233/small/success-and-celebration-with-diploma-and-tassel-free-photo.jpg')", backgroundSize: "cover" }}>

        <div className="row mt-5">
          <div className="col-12 col-md-4" ></div>
          <div className="col-12 col-md-4 border py-5 rounded my-5 text-center">
            <h4>Student Registration</h4>
            <p>Lets Discover Your Campus Life Today.</p>
            <Link  to={"/form"}>
              <button className='btn btn-primary'>Register Here</button>
            </Link>
          </div>
          <div className="col-12 col-md-4"></div>
        </div>
      </section>
    
    </>
  )
}

export default Homepage
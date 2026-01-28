import React, { Component } from 'react'
import CourseCard from './CourseCard';
import  './App.css'

export default class App extends Component {
  constructor(){
    super();
    this.state={courses:[
      { name:"Data structures and alogorithm", duration:"60hrs",price:"Rs.10000",img:"img1.png"},
     {name:"Frontend", duration:"40hrs",price:"RS.11000",img:"img2.png" },
     {name:"Mathematics", duration:"40hrs",price:"RS.12000",img:"img3.png" },
     {name:"Painting", duration:"10hrs",price:"RS.15000",img:"img4.png" },

    ]};
  }
  render() {
    return (
      <div>
        <div className='app'>
          <div className='header'>CourseCatalog-2500030085 - Bhanu.K</div>
          <div className='section'>
            {this.state.courses.map((data)=>(
             <CourseCard data = {data}/>
 )) }
          </div>
<div className='footer'>Copyright @ 2026. Allrights reserved.</div>
        </div>

      </div>
    )
  }
}


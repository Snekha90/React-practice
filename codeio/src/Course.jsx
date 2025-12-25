//import for html image card mari create panaporom
// import HTML from './assets/HTML.jpg';
// import Css from './assets/css.jpg';
// import Js from './assets/js.jpg';
// import React from './assets/react.jpg';
//import PropsTypes from 'prop-types'

import { useEffect, useState } from "react";



function Course(props){
    //let purchased = false;
    const [purchased,setPurchased] = useState(false);
    const [discount,setDiscount] = useState(props.price);

    


    function BuyCourse(amt){
        console.log(props.name,"purchased with",discount,"%discount");
        setPurchased(true);
        setDiscount(discount-amt);
        console.log(purchased);
    }

    useEffect(() => {
            console.log('inside course useEffect');
            console.log(purchased);
        });

    return( //props.name and components available ha iruntha matum &&card display panu solrom
        props.name && <div className = "card" >
            <img src={props.image} alt=""/>  
            <h1>{props.name}</h1>
            <p>{props.price}</p>
            <p>{discount}</p>
            <button onClick={(event) => BuyCourse(20,event)}>Buy Now</button>
            <button onClick={(event) => BuyCourse(20,event)}>Discount</button>
            <button onClick ={() => props.delete(props.id)}>Delete</button>
            <p>{purchased? "Already Purchased":"Get it Now"}</p>
            <span>{props.rating}</span>


            
        </div>
    );
}


export default Course


import Course from './Course';
import useFetch from './useFetch';
import { useEffect, useState } from 'react';




function CourseList(){

    //useFetch
    // const [courses, dummy, error] = useFetch('http://localhost:3000/courses');

    const [courses, setCourses] = useState(null);
    const [dummy,setDummmy] = useState(true);
    const [error,setError] = useState(null);


    useEffect(()=> {
            setTimeout(()=>{
            fetch('http://localhost:3000/courses')
            .then(response => {
                if(!response.ok){
                    throw Error("Couldn't retrieve data");
                }
                console.log(response);
                return response.json()
            }).then(data => setCourses(data))
            .catch((error)=>{  //error epo vanthalum catch panikom
                console.log(error.message);
                setError(error.message);   //vantha error obj ku anupurom
            })
                    
        }, 1000)
                
        },[]);
    
    
    //delete function 
    function handleDelete(id){
        console.log(id);
        const newCourses = courses.filter((course) => course.id != id)
        setCourses(newCourses)
    }

    //sorting using the price
    //courses.sort((x,y) => x.price -y.price)

     //filter using the courses
    //const vfmCourses = courses.filter((course) => course.price<500)

    if(!courses){
        return (
            <>
            {!error && <p>Loading...</p>} 
            {error && <p>{error}</p>}
            </>
        )
    }

    // ithula elam oru list la store panrom //here arrow function mela iruka list inga map ha konduvanthu call back panuthu
    const coursesList = courses.map(
        (course) => 
        <Course key={course.id} name={course.name} image={course.image}
        price={course.price} rating={course.rating} delete={handleDelete} id={course.id}/>)
    
    
    return(
        <>
            {coursesList}
            <button onClick = {() => {setDummmy(false)}}>Dummy</button>
        </>

    );
    
}

export default CourseList;


//npx json-server --watch data/dummydata.json --port 3000 --static ./data


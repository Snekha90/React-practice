import { useEffect, useState } from 'react';


const useFetch = (url)=> {

    //created a useState
        const [courses, setCourses] = useState(null);
        const [dummy,setDummmy] = useState(true);
        const [error,setError] = useState(null);

    useEffect(()=> {
        setTimeout(()=>{
        fetch(url)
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

    return  [courses, dummy, error];
}

export default useFetch;
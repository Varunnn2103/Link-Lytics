import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'

const ShortenUrlPage = () => {
    const { url } = useParams();

    useEffect(() =>{
        if(url){
            window.location.href = import.meta.env.VITE_BACKEND_URL + `/${url}`;
        }

    },[url]);

  return (
    <div classname="text-3xl font-bold text-center pl-250">Redirecting to the Original Url Link...</div>
  )
}

export default ShortenUrlPage
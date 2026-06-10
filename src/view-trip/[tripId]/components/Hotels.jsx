import React from 'react';
import { Link } from 'react-router-dom';
import HotelCardItem from './HotelCardItem';

function Hotels({trip}) {
  return (
    <div className='font-bold text-xl mt-5'>Hotel Recommendation
        <div className='grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 pt-5'>
            {trip?.tripData?.hotel_options?.map((hotel, index)=>{
                return(
                    <HotelCardItem hotel={hotel}/>
                );
            })}
        </div>
    </div>
  )
}

export default Hotels
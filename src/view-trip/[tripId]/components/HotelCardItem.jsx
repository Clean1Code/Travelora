import React from 'react'
import { Link } from 'react-router-dom'
import { GetPlaceDetails } from '../../../service/GlobalApi';
import { PHOTO_REF_URL } from '../../../service/GlobalApi';

function HotelCardItem({hotel}) {
    const [photoUrl, setPhotoUrl] = React.useState();
    React.useEffect(()=>{
        hotel&&GetPlacePhoto();
    },[hotel]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery:hotel?.name
        }

        const result = await GetPlaceDetails(data).then(resp=>{
            
            const PhotoUrl=PHOTO_REF_URL.replace('{NAME}', resp.data.places[0].photos[3].name);
            setPhotoUrl(PhotoUrl);
        })
    }

    return (
        <Link to={'https://www.google.com/maps/search/?api=1&query='+hotel?.name + "," + hotel?.address} target ='_blank'>
            <div className='hover:scale-105 transition-all cursor-pointer'>
                <img src={photoUrl} className='rounded-xl h-[180px] w-full obj-cover' />
                <div className='my-2'>
                    <h2 className='font-medium'>{hotel?.name}</h2>
                    <h2 className='text-xs text-gray-500'>📍{hotel?.address}</h2>
                    <h2 className='text-xs'>💰{hotel?.price}</h2>
                    <h2 className='text-xs'>⭐{hotel?.rating}</h2>
                </div>
            </div>
        </Link>
    )
}

export default HotelCardItem
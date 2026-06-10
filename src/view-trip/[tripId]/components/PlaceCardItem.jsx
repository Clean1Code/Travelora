import React from 'react';
import { Button } from '../../../components/ui/Button';
import { Link } from 'react-router-dom';
import { GetPlaceDetails } from '../../../service/GlobalApi';
import { PHOTO_REF_URL } from '../../../service/GlobalApi';

function PlaceCardItem({place}) {
    const [photoUrl, setPhotoUrl] = React.useState();
    React.useEffect(()=>{
        place&&GetPlacePhoto();
    },[place]);

    const GetPlacePhoto = async () => {
        const data = {
            textQuery:place?.place
        }

        const result = await GetPlaceDetails(data).then(resp=>{         
            const PhotoUrl=PHOTO_REF_URL.replace('{NAME}', resp.data.places[0].photos[3].name);
            setPhotoUrl(PhotoUrl);
        })
    }
    return (
        <Link to={'https://www.google.com/maps/search/?api=1&query='+place?.place} target ='_blank'>
            <div className="border rounded-xl p-3 mt-2 flex gap-5 hover:scale-105 transition-all hover:shadow-md cursor-pointer">
                <img src={photoUrl} className= "w-[130px] h-[130px] rounded-xl object-cover"/>
                <div>
                    <h2 className="font-bold text-lg">{place?.place}</h2>
                    <p className="text-sm text-gray-400">{place.details}</p>
                </div>
            </div>
        </Link>
  )
}

export default PlaceCardItem
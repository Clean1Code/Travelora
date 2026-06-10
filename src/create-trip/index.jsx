import { useState, useEffect } from 'react';
import { Input } from '../components/ui/Input';
import GooglePlacesAutocomplete from 'react-google-places-autocomplete';
import { AI_PROMPT, SelectBudgetOptions, SelectTravellerList } from '../constants/options';
import { Button } from '../components/ui/Button';
import { toast } from 'sonner';
import { AiOutlineLoading3Quarters } from "react-icons/ai";
import { chatSession } from '../service/AIModel';
import axios from 'axios';
import { doc, setDoc } from "firebase/firestore";
import { db } from '../service/firebaseConfig';
import { useNavigate } from 'react-router-dom';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { FcGoogle } from "react-icons/fc";
import { useGoogleLogin } from '@react-oauth/google';

function CreateTrip() {
  const [place, setPlace] = useState();

  const [formData, setFormData] = useState({});
  const [openDialog, setOpenDialog] = useState(false);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();
  const handleInputChange= (name, value) =>{ 
    setFormData({
      ...formData,
      [name]:value
    })
  }

  const login = useGoogleLogin({
    onSuccess: (response) =>getUserProfile(response),
    onError: (error) => console.log(error)
  })

  const getUserProfile = (tokenInfo) => {
    axios.get(`https://www.googleapis.com/oauth2/v1/userinfo?access_token=${tokenInfo?.access_token}`,{
      headers:{
        Authorization: `Bearer ${tokenInfo?.access_token}`,
        Accept: 'Application/json'
      }
    }).then((resp)=>{
      console.log(resp);
      console.log("Here");
      localStorage.setItem('user', JSON.stringify(resp.data));
      setOpenDialog(false);
      generateTrip();
    });
  }
  const generateTrip = async () =>{

    const user = localStorage.getItem('user');

    if (!user) {
      setOpenDialog(true);
      return;
    }

    if (formData?.noOfDays < '1' || formData?.noOfDays > '5' || !formData?.budget || !formData?.traveller) {
      toast.error('Please fill all the fields, Number of days should be between 1 and 5.');
      return;
    }
    setLoading(true);
    const FINAL_PROMPT=AI_PROMPT.replace('{location}', 
      formData?.location?.label).replace('{totalDays}', 
      formData?.noOfDays).replace('{budget}', 
      formData?.budget).replace('{traveler}', 
      formData?.traveller).replaceAll('{totalDays}', formData?.noOfDays);
    
    const result = await chatSession.sendMessage(FINAL_PROMPT);

    console.log(result?.response?.text());
    setLoading(false);
    saveAiTrip(result?.response?.text());
  }

  const saveAiTrip = async (TripData) => {
    setLoading(true);
    const user = JSON.parse(localStorage.getItem('user'));
    const docId=Date.now().toString();
    await setDoc(doc(db, "AITrips", docId), {
      userSelection: formData,
      tripData: JSON.parse(TripData),
      userEmail: user?.email,
      id: docId
    });
    setLoading(false);
    navigate(`/view-trip/${docId}`);
  }
  useEffect(()=>{
    console.log(formData);
  }, [formData]);

  return (
    <div className='sm:px-10 md:px-32 lg:px-56 xl:px-10 px-5 mt-10'>
      <h2 className='font-bold text-3xl'>Tell us about your travel preferences🏕️🌴</h2>
      <p className='mt-3 text-gray-500 text-xl'>Provide us some basic information about your trip and our trip planner will generate a customized itinerary based on your preferences.</p>

      <div className='mt-20 flex flex-col gap-10'>
        <div>
          <h2 className='text-xl my-3 font-medium'>What is destination of choice?</h2>
          <GooglePlacesAutocomplete 
            apiKey={import.meta.env.VITE_GOOGLE_PLACE_API_KEY}
            selectProps={{
              place,
              onChange:(v)=>{setPlace(v); handleInputChange('location',v)}
            }}
          />
        </div>

        <div>
            <h2 className='text-xl my-3 font-medium'>How many days are you planning your trip?</h2>
            <Input placeholder={'Ex. [1-5]'} type="number"
              onChange={(e)=>handleInputChange('noOfDays', e.target.value)} 
            />
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>What is Your Budget?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectBudgetOptions.map((item, index) => {
              return (
              <div key={index} 
                onClick={() => handleInputChange('budget', item.title)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${formData?.budget==item.title&&'shadow-lg border-black'}
              `}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc} </h2>
              </div>
              );
            })}
          </div>
        </div>

        <div>
          <h2 className='text-xl my-3 font-medium'>How many people are accompanying you on your trip?</h2>
          <div className='grid grid-cols-3 gap-5 mt-5'>
            {SelectTravellerList.map((item, index) => {
              return (
              <div key={index} 
                onClick={() => handleInputChange('traveller', item.people)}
                className={`p-4 border cursor-pointer rounded-lg hover:shadow-lg ${formData?.traveller==item.people&&'shadow-lg border-black'}
              `}>
                <h2 className='text-4xl'>{item.icon}</h2>
                <h2 className='font-bold text-lg'>{item.title}</h2>
                <h2 className='text-sm text-gray-500'>{item.desc} </h2>
              </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className='mt-20 justify-end flex'>
        <Button disabled={loading} onClick={generateTrip}>
          {loading?<AiOutlineLoading3Quarters className='h-7 w-7 animate-spin'/>:'Generate Trip'}</Button>
      </div>

      <Dialog open={openDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogDescription>
              <img src="/logo.svg" />
              <h2 className='font-bold text-lg'>Sign In with Google</h2>
              <p>Sign in to the App with Google authentication securely</p>

              <Button 
              onClick={login}
              className="w-full mt-5 flex gap-4 items-center">
                <FcGoogle className='h-7 w-7'/>Sign In With Google
              </Button>
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default CreateTrip
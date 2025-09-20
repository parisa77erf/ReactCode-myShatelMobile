import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";
import icon from "./icon.png";
import Circular from "../../components/Circular/Circular"
import Packages from "../../components/packages/packages"
import axios from "axios";
import { useEffect, useState } from "react";

function Body() {
  const [user, setUsers] = useState([]);
  useEffect(() => {
    axios
      .get("http://localhost:8000/trafic")
      .then((result) => {
        setUsers(result.data.data[0]);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

let SumSms=user.smsIn + user.smsOut; 
let SumRealSms=user.RealSmsOut + user.RealSmsIn;
let ValSms=((SumSms) /(user.RealSmsOut + user.RealSmsIn)) *100;
let ValCall=(user.call / user.RealCall) * 100;
let ValInternet=(user.internet / user.RealInternet) * 100;
let ValSmsIn=((user.smsIn ) /( user.RealSmsIn)) *100;
let ValSmsOut= (( user.smsOut) /(user.RealSmsOut )) *100;


let circularList = [
  {
    id: 1,
    val: ValSms,
    SumRemained: SumSms,
    SumReal: SumRealSms,
    titels: "پیامک",
  },
  {
    id: 2,
    val: ValCall,
    SumRemained: user.call,
    SumReal: user.RealCall,
    titels: "دقیقه",
  },
  {
    id: 3,
    val: ValInternet,
    SumRemained: user.internet,
    SumReal: user.RealInternet,
    titels: "گیگابایت",
  },
];

let myList=[
  {
    id:1,
    icon:icon,
    traficTitle:"بسته های اینترنت",
    Val:ValInternet,
    pack:user.internet ,
    Real:user.RealInternet,
    Valpacks:ValInternet,
    active:"فعال",
    time:"1 ماهه -" ,
    adjectivs:" گیگابایت",
    remains:"مانده",
    remaining:user.remaining,
    adjectiv:"مگابایت" ,
    in:"مانده از تعرفه داخلی:"  ,
    remainingIn:user.remainingIn,
    adjectiv1:"مگابایت",
    base:"مانده از تعرفه خدمات پایه:",
    remainingBase:user.remainingBase,
    adjectiv2:"مگابایت", 
    clock:"16:00:00",
    date:"1404/7/2",
    ConsumptionDetails: "جزئیات مصرف"

   },{
    id:2,
     traficTitle:"بسته های مکالمه",
    Val:ValCall,
    pack:user.call  ,
    Real:user.RealCall,
    Valpacks:ValCall,
    active:"فعال",
    time:"RP _" ,
    adjectivs:" minOnnet ",
     in:"مانده:"  ,
    remainingIn:user.call,
    adjectiv1:" دقیقه",
     clock:"10:34:00",
    date:"1404/6/13",
 ConsumptionDetails: "جزئیات مصرف"


  },{
    id:3,
     traficTitle:"بسته های پیامک",
    Val:ValSmsIn,
    pack:user.smsIn ,
    Real:user.RealSmsIn,
    Valpacks:ValSmsIn,
    active:"فعال",
    time:"ماهانه" ,
    adjectivs:" درون شبکه",
     in:"مانده:"  ,
    remainingIn:user.smsIn,
    adjectiv1:`پیامک از ${user.RealSmsIn}`,
     clock:"10:34:00",
    date:"1404/6/13",


  },{
    id:4,
    Val:ValSmsOut,
    pack:user.smsOut ,
    Real:user.RealSmsOut ,
    Valpacks:ValSmsOut,
    active:"فعال",
    time:"RP _" ,
    adjectivs:"SmsOffnet",
     in:"مانده:"  ,
    remainingIn:user.smsOut,
    adjectiv1:`پیامک از ${user.RealSmsOut}`,
     clock:"10:34:00",
    date:"1404/6/13",
     ConsumptionDetails: "جزئیات مصرف"

 

  }
];
  return (

    <div>
    <div className="CircularProgress">
      <Stack spacing={35} direction="row" sx={{ padding: "35px" }}>
        {circularList.map(item=>(
          <Circular key={item.id} {...item}  />
        ))}
      </Stack>
    </div>

    {myList.map(lists=>(
      <Packages key={lists.id} {...lists}
      />
    ))}

 


     </div>
  );
}

export default Body;

import * as React from "react";
 import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import axios from 'axios';
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import pic from "./images.png";
import { useEffect,useState } from 'react';

function Header(){
      const[user,setUsers]=useState([]);
    useEffect(()=>{

        

    axios.get("http://localhost:8000/trafic").then((result)=>{

        setUsers(result.data.data[0]);
    })
    .catch((error)=>{
        console.log(error);

    });
    
    },[]);  


    return(

        <div className="header">


                <label>سلام {user.name} وقت بخیر</label>
         <label>اعتبار حساب {user.etebareHesab} 

            <span className="LblClass"> ریال</span>
         </label>

<PopupState variant="popover" popupId="demo-popup-menu">
  {(popupState) => (
    <React.Fragment >

        <label variant="contained" {...bindTrigger(popupState)} >
         <img src={pic} className="pic"/>

             شماره
            <span className="LblClass">{user.number}</span>

        </label>

       <Menu {...bindMenu(popupState)}   sx={{mt:'8px',
           '& .MuiMenu-list': {
      borderRadius: '7px',pt:'2px',pb:'2px',
    }

    
  }}
 >
        <MenuItem onClick={popupState.close} sx={{borderRadius:'5px',ml:'2px',mr:'2px',pr:'100px',fontWeight:'bold'}}>{user.number}</MenuItem>
       </Menu>
    </React.Fragment>
  )}
</PopupState>




            </div>

 

    );
}

export default Header;
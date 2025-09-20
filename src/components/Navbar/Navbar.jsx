import * as React from "react";
import { Button } from "@mui/material";
 import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import PopupState, { bindTrigger, bindMenu } from "material-ui-popup-state";
import logo from "./logo.png";
function Navbar(){

    return(

  <div className="navbar">

  <img  className="img" src={logo}/>

<PopupState variant="popover" popupId="demo-popup-menu">
  {(popupState) => (
    <React.Fragment>
      <Button variant="contained" {...bindTrigger(popupState)} size="large" sx={{mr:1,ml:3,pr:2,pl:2,fontWeight:'bold' ,borderRadius:"15px",fontSize:'17px',fontFamily:'Tahoma,iran-sans'}} className="botton" >
        فارسی
      </Button>
      <Menu {...bindMenu(popupState)}    sx={{mt:'5px'
,
          '& .MuiPaper-root': {
            borderRadius: '15px'  
          }
    
  }}
 >
        <MenuItem onClick={popupState.close} >English</MenuItem>
        <MenuItem onClick={popupState.close} >العربیه</MenuItem>
       </Menu>
    </React.Fragment>
  )}
</PopupState>

                <Button sx={{mr:1,pr:5,pl:5,borderRadius:"15px",fontWeight:'bold',fontSize:'17px', fontFamily:'Tahoma,iran-sans'}} className="botton" variant="contained" size="large" >خروج</Button>
                <Button  sx={{mr:1,pr:3,pl:3,borderRadius:"15px",fontWeight:'bold',fontSize:'17px', fontFamily:'Tahoma,iran-sans'}}  className="botton" variant="contained" size="large">پیام های من</Button>


</div>  

              

    );
}

export default Navbar;
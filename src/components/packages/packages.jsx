
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";


function Packages(props){



    return(
<div>
  {props.traficTitle && (
          <p className="texts">
        <img src={props.icon} className="icon" title="test" />
        {props.traficTitle}
      </p>
  )}

      <div className="active">
        
        <label className="circlechart">
          <div className="CircularProgress">
      <Stack spacing={35} direction="row" sx={{ padding: "35px" }}>
        <Box position="relative" display="inline-flex">
          <CircularProgress
            variant="determinate"
            value={props.Val

            }
            size={50}
            thickness={2}
            sx={{
              color:
                props.pack <=
                (props.Real) / 2
                  ? "#ec6548"
                  : "#05a2d7",
            }}
          />
          <Box
            sx={{
              top: 0,
              left: 0,
              bottom: 0,
              right: 0,
              position: "absolute",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Typography
              variant="caption"
              component="div"
              sx={{ color: "#ec6548", fontSize: "10px", fontWeight: "bold" }}
            >
              {`${Math.round(props.Valpacks)}%`}
              <br />
             </Typography>
          </Box>
        </Box>
        </Stack></div>


          <span>وضعیت:</span>
          <span> {props.active}</span>
        </label>
        <label className="Internet">
          <span>بسته:</span>
          <span>{props.time}  {props.Real} {props.adjectivs}</span>
        </label>
        <div className="package">
          <p>
            <span>{props.remains}</span>
            <span>{props.remaining} {props.adjectiv}</span>
          </p>
          <p>
            <span>{props.in}</span>

            <span>{props.remainingIn} {props.adjectiv1}</span>
          </p>
          <p>
            <span>{props.base}</span>

            <span>{props.remainingBase} {props.adjectiv2}</span>
          </p>
        </div>
        <div className="data">
          <span>تاریخ اعتبار:</span>
          <span>{props.clock} </span>
          <span> {props.date}</span>
        </div>
      </div>
       {props.ConsumptionDetails && (
      <p className="ConsumptionDetail">
        <span className="ConsumptionDetails">{props.ConsumptionDetails}</span>
      </p>
      )}
      </div>
    );}

    export default Packages;
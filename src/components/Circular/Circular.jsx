
import CircularProgress from "@mui/material/CircularProgress";
import Typography from "@mui/material/Typography";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";


function Circular(props){



    return(

        <Box position="relative" display="inline-flex">
          <CircularProgress
            variant="determinate"
            value={props.val}
              
             
            size={140}
            thickness={2}
            sx={{
              color:
                props.SumRemained <=
                (props.SumReal) / 2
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
              sx={{ color: "#ec6548", fontSize: "28px", fontWeight: "bold" }}
            >
              {`${props.SumRemained}`}
              <br />
              <span className="text">{props.titels}</span>
            </Typography>
          </Box>
        </Box>

    );
}
export default Circular;
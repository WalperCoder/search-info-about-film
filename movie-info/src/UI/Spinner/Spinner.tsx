import { Box, CircularProgress } from "@mui/material";

const Spinner = () => {
    return (
        <Box
            height="60vh"
            display="flex"
            justifyContent="center"
            alignItems="center"
        >
            <CircularProgress size={80} />
        </Box>
    );
};

export default Spinner;

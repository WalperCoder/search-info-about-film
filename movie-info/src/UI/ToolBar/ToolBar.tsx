import {Box, Link} from "@mui/material";
import { NavLink } from 'react-router-dom';

const ToolBar = () => {
    return (
        <>
            <Box p={2} sx={{bgcolor: 'primary.main'}} borderBottom={4} borderColor="grey.500">
                <Link
                    component={NavLink}
                    to='/'
                    underline="hover"
                    variant="h3"
                    sx={{ flexGrow: 1 }}
                    color="white">TV Shows</Link>
            </Box>
        </>

    );
};

export default ToolBar;
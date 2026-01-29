import {AppBar, Box} from "@mui/material";
import ToolBar from "./ToolBar/ToolBar.tsx";
import React from "react";
import SearchMovie from "./SearchMovie/SearchMovie.tsx";


const Layout: React.FC<React.PropsWithChildren> = ({children}) => {
    return (
        <>
            <AppBar position="static">
                <ToolBar/>
            </AppBar>
            <Box mt={2} display="flex" justifyContent="flex-end">
                <SearchMovie/>
            </Box>
            <Box component="main" sx={{ borderTop: 2, borderColor: 'primary.main', marginTop: 10}}>
                {children}
            </Box>
        </>
    );
};

export default Layout;
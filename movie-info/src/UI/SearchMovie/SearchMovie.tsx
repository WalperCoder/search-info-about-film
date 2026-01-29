import {
    Autocomplete,
    Box,
    Button,
    Stack,
    TextField,
    Typography
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { fetchShows, setSelectedShow, type Show } from "../../app/store/showSlice";
import type { RootState, AppDispatch } from "../../app/store/store";

const SearchMovie = () => {
    const dispatch = useDispatch<AppDispatch>();
    const navigate = useNavigate();

    const { items, loading } = useSelector((state: RootState) => state.shows);

    const [value, setValue] = useState<Show | null>(null);

    const options = items.map(item => item.show);

    return (
        <Stack position='absolute' direction='row' spacing={3}>
            <Box sx={{ flex: 2, pr: 20 }}>
                <Typography variant='h3'>Search for TV Show:</Typography>
            </Box>

            <Box sx={{ flex: 1 }}>
                <Autocomplete
                    options={options}
                    sx={{ width: 600 }}
                    loading={loading}
                    getOptionLabel={(option) => option.name}
                    onInputChange={(_, inputValue) => {
                        if (inputValue.length >= 2) {
                            dispatch(fetchShows(inputValue));
                        }
                    }}
                    onChange={(_, selected) => {
                        setValue(selected);
                    }}
                    renderInput={(params) => (
                        <TextField {...params} label="Movie" />
                    )}
                />
            </Box>

            <Box>
                <Button
                    variant="contained"
                    color="primary"
                    sx={{ p: 2 }}
                    disabled={!value}
                    onClick={() => {
                        if (!value) return;

                        dispatch(setSelectedShow(value));
                        navigate(`/show/${value.id}`);
                    }}
                >
                    Search
                </Button>
            </Box>
        </Stack>
    );
};

export default SearchMovie;

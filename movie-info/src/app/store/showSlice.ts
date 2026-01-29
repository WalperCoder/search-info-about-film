import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";


export interface Show{
    id: number;
    name: string;
    summary?: string;
    image?: {
        medium: string;
        original: string;
    }
}

interface SearchItem {
    show: Show;
}

interface ShowsState {
    items: SearchItem[];
    selectedShow: Show | null;
    loading: boolean;
}

const initialState: ShowsState = {
    items: [],
    selectedShow: null,
    loading: false,
}

export const fetchShows = createAsyncThunk(
    'shows/fetch',
    async (query: string) => {
        const {data} = await axios.get<SearchItem[]>(
            `https://api.tvmaze.com/search/shows?q=${query}`
        );
        return data;
    }
)

export const fetchShowById = createAsyncThunk(
    'shows/fetchById',
    async (id: string) => {
        const { data } = await axios.get(
            `https://api.tvmaze.com/shows/${id}`
        );
        return data;
    }
);

export const showSlice = createSlice({
    name: 'shows',
    initialState,
    reducers: {
        setSelectedShow(state, action){
            state.selectedShow = action.payload;
        },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchShows.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchShows.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchShows.rejected, (state) => {
                state.loading = false;
            });
    },
});

export const { setSelectedShow } = showSlice.actions;
export default showSlice.reducer;
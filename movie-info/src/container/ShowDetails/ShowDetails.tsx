import { Box, Typography } from "@mui/material";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";

import { fetchShowById } from "../../app/store/showSlice";
import type { RootState, AppDispatch } from "../../app/store/store";
import Spinner from "../../UI/Spinner/Spinner.tsx";

const ShowDetails = () => {
    const { id } = useParams();
    const dispatch = useDispatch<AppDispatch>();

    const {
        selectedShow,
        loading,
    } = useSelector((state: RootState) => state.shows);

    useEffect(() => {
        if (id) {
            dispatch(fetchShowById(id));
        }
    }, [id, dispatch]);

    const isFetchLoading = loading;
    const isDeleteLoading = false;

    return (
        <>
            {(isFetchLoading || isDeleteLoading) ? (
                <Spinner />
            ) : (
                <>
                    {!selectedShow ? (
                        <Typography variant="h4" textAlign="center">
                            Not found
                        </Typography>
                    ) : (
                        <Box p={4} display="flex" gap={4}>
                            {selectedShow.image && (
                                <img
                                    src={selectedShow.image.original}
                                    alt={selectedShow.name}
                                    style={{ maxWidth: 300, borderRadius: 8 }}
                                />
                            )}

                            <Box>
                                <Typography variant="h3" gutterBottom>
                                    {selectedShow.name}
                                </Typography>

                                <Typography
                                    variant="body1"
                                    dangerouslySetInnerHTML={{
                                        __html: selectedShow.summary || "No description",
                                    }}
                                />
                            </Box>
                        </Box>
                    )}
                </>
            )}
        </>
    );
};

export default ShowDetails;

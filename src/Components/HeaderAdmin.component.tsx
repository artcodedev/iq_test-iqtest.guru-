import { AppBar, Box, Toolbar, Typography } from "@mui/material";

const HeaderAdmin = () => {
    return (
        <>

            <>
                <Box>
                    <AppBar position="static">
                        <Toolbar variant="dense">
                            <Typography variant="h6" style={{ textAlign: 'center' }} color="inherit" component="div">
                                Admin panel
                            </Typography>
                        </Toolbar>
                    </AppBar>
                </Box>
            </>

        </>
    );
}

export default HeaderAdmin;
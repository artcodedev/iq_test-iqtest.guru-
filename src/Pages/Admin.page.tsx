import React, { useEffect } from "react";
import style from '../Style/Pages/Admin.module.scss';
import { Box } from "@mui/material";
import HeaderAdmin from '../Components/HeaderAdmin.component';
import { useCookies } from 'react-cookie';
import { Fetch } from "../Utils/Fetch";
import Leads from '../Components/Leads.component';

import Loading from "../Components/LoadingAdmin.component";

const ip = ''
// const ip = "http://localhost:5010";

const Admin = () => {

    const [cookies, setCookie] = useCookies();
    const [loading, setLoading] = React.useState(true);

    const token_verify = async () => {
        try {
            const fetch: { status: boolean } = await Fetch.request(`${ip}/token_verify`, { token: cookies.token_admin });

            if (fetch) {

                if (fetch.status == false) {
                    setCookie('token_admin', '')
                    window.location.replace('/admin');
                }
                if (fetch.status) {
                    setLoading(false);
                }
            }

        }
        catch (e: any) {
            console.log('Error')
            console.log(e)
        }
    }

    useEffect(() => {
        if (cookies) {
            if (cookies.token_admin) {
                token_verify();
            }
            else {
                window.location.replace('/admin');
            }
        } else {
            window.location.replace('/admin');
        }
    }, []);

    return (
        <>

            {loading ? <Loading /> : <Box className={style['Admin']}>

                <HeaderAdmin />

                <Box className={style['Admin_wrap']}>
                    <Leads />
                </Box>
            </Box>}

        </>
    );
}

export default Admin;
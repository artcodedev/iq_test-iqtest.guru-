import { Box, Button, TextField } from "@mui/material";
import style from '../Style/Pages/LoginAdmin.module.scss';
import React, { useEffect } from "react";
import { Fetch } from "../Utils/Fetch";
import { useCookies } from 'react-cookie';
import Admin from "./Admin.page";

interface Response {
    status: boolean,
    token?: string
    message?: string
}
// const ip = "http://localhost:5010";
const ip = ''

const LoginAdmin = () => {
    const [errorLogin, setErrorLogin] = React.useState<boolean>(false);
    const [errorPass, setErrorPass] = React.useState<boolean>(false);

    const [login, setLogin] = React.useState<string>('');
    const [pass, setPass] = React.useState<string>('');

    const [admin, setAdmin] = React.useState<boolean>(false);

    const [cookies, setCookie] = useCookies();

    useEffect(() => {
        if (cookies) {
            if (cookies.token_admin) {

                if (cookies.token_admin.length) setAdmin(true);

            }
        }
    }, []);

    const loginSend = async () => {

        if (!login.length) setErrorLogin(true);

        if (!pass.length) setErrorPass(true);

        if (login.length && pass.length) {

            try {
                const fetch: Response = await Fetch.request(`${ip}/login_admin`, { login: login, pass: pass });

                if (fetch) {

                    if (fetch.status) {

                        if (fetch.token) {
                            setCookie('token_admin', fetch.token);
                            setAdmin(true);
                        }

                    }
                    else {
                        setErrorLogin(true);
                        setErrorPass(true);
                    }
                }

            }
            catch (e: any) {
                console.log('Error')
                console.log(e)
            }
        }
    }

    return (
        <>

            {admin ? <Admin /> : <Box className={style['LoginAdmin']}>
                <Box className={style['LoginAdmin_wrapper']}>
                    <Box className={style['LoginAdmin_wrapper_cont']}>

                        <Box className={style['LoginAdmin_wrapper_cont_wrap']}>
                            <TextField
                                id="outlined-basic"
                                label="Login"
                                variant="outlined"
                                error={errorLogin}
                                className={style['LoginAdmin_wrapper_cont_wrap_input']}
                                onClick={() => setErrorLogin(false)}
                                onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setLogin(e.currentTarget.value) }}
                            />
                        </Box>

                        <Box className={style['LoginAdmin_wrapper_cont_wrap']}>
                            <TextField
                                id="outlined-basic"
                                label="Password"
                                variant="outlined"
                                error={errorPass}
                                type="password"
                                className={style['LoginAdmin_wrapper_cont_wrap_input']}
                                onClick={() => setErrorPass(false)}
                                onChange={(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => { setPass(e.currentTarget.value) }}
                            />
                        </Box>
                        <Box>
                            <Button variant="contained" className={style['LoginAdmin_wrapper_cont_wrap_but']} onClick={loginSend} style={{ margin: 0 }}>log in</Button>
                        </Box>

                    </Box>
                </Box>
            </Box>}

        </>
    );
}

export default LoginAdmin;
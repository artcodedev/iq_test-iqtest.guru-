

import Header from '../Components/Header.component';
import Main from '../Components/Main.componet';
import style from '../Style/Pages/Inroduction.module.scss';
import Loading from '../Components/Loading.component';
import { useEffect, useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import { Fetch } from '../Utils/Fetch';
import { useNavigate } from 'react-router-dom';
import { useCookies } from 'react-cookie';

// const ip = 'http://localhost:5010'
const ip = ''

const Inroduction = () => {

    const [loading, setLoading] = useState<boolean>(false);
    const [name, setName] = useState<string>('');
    const [disableBut, setDisableBut] = useState<boolean>(true);
    const navigate = useNavigate();
    const [load, setLoad] = useState<boolean>(false);

    const [_, setCookie] = useCookies();

    const dataName = (e: React.ChangeEvent<HTMLInputElement>) => {

        const name: string = e.currentTarget.value;

        setName(name);

        setDisableBut(name.length > 3 ? false : true)

        if (name.length > 3) {
            setDisableBut(false);
        } else {

        }
    }

    const update_status = async () => {
        try {
            const searchParams = new URLSearchParams(window.location.search);

            if (searchParams.get('uid')) {

                const res = await Fetch.request(`${ip}/callback_payment`, { uid: searchParams.get('uid') })

                if (res.status == false) navigate('/');
                if (res.status) {
                    if (res.token) {
                        setCookie('token', res.token)
                        navigate('/main')
                    }
                    else {
                        setLoad(false);
                    }
                }
            } else {
                navigate('/');
            }
        }

        catch (e: any) { }
    }

    useEffect(() => {

        update_status();

        if (typeof window.ym === 'function') {
            window.ym(101636861, 'reachGoal', 'payed');
        }

    }, []);

    const nextPageResult = async () => {

        setLoading(true);

        if (name.length > 5) {

            setTimeout(async () => {
                const searchParams = new URLSearchParams(window.location.search);

                const res = await Fetch.request(`${ip}/set_name`, { uid: searchParams.get('uid'), name: name });

                if (res.status) {
                    setCookie('token', res.token)
                    navigate('/main')
                }
            }, 2000)
        }

    }

    return (
        <>

            {load ? <Loading /> : <>
                <Header showMenu={false} time={false} size={false} minutes={0} seconds={0} />

                <Main>
                    <div className={style['Inroduction']}>
                        <div className={style['Inroduction_wrap']}>
                            <h1>You're almost there!</h1>

                            <p>Enter your full name as it should appear on your Personalised Certificate and Report.</p>

                            <div className={style['Inroduction_wrap_form']}>

                                <div className={style['Inroduction_wrap_form_pole']}>

                                    <div className={style['Inroduction_wrap_form_pole_wrap']}>

                                        <TextField id="outlined-basic"
                                            label="Enter full name *"
                                            size='small'
                                            variant="outlined"
                                            onChange={dataName}
                                            sx={{

                                                width: '100%',
                                                "& fieldset": {
                                                    border: 'none'
                                                },
                                                '& .Mui-focused': {
                                                    color: 'rgba(0, 0, 0, 0.6) !important',

                                                }
                                            }}
                                        />
                                    </div>

                                </div>

                                <div className={style['Inroduction_wrap_form_send']}>
                                    <button
                                        onClick={nextPageResult}
                                        style={disableBut ? {} : { opacity: 1 }}> {loading ? <><CircularProgress size="30px" color="inherit" /> &nbsp;</> : <></>} Continue</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </Main></>}

        </>
    );
}

export default Inroduction;
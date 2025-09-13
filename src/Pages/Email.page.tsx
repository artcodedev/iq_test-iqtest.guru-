
import Header from '../Components/Header.component';
import Main from '../Components/Main.componet';
import style from '../Style/Pages/Email.module.scss';
import CheckBoxUI from '../Components/UIKIT/CheckBoxUI.component';
import { useState } from 'react';
import CircularProgress from '@mui/material/CircularProgress';
import TextField from '@mui/material/TextField';
import { useNavigate } from 'react-router-dom';
import { useStepsStore } from '../Story/store';
import { Fetch } from '../Utils/Fetch';
import { useCookies } from 'react-cookie';

// const ip = 'http://localhost:5010'
const ip = ''

const Email = () => {

    const [accept, setAccept] = useState<boolean>(false);
    const [loading, setLoading] = useState<boolean>(false);
    const [email, setEmeil] = useState<string>('');
    const [disableBut, setDisableBut] = useState<boolean>(true);
    const navigate = useNavigate();
    const [_, setCookie] = useCookies();
    const [error, setError] = useState<boolean>(false);
    const [errorLabel, setErrorLabel] = useState<boolean>(false);

    const regExp: RegExp = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    const dataEmeil = (e: React.ChangeEvent<HTMLInputElement>) => {

        const email: string = e.currentTarget.value;

        setEmeil(email);

        if (accept && email.toLowerCase().match(regExp)) setDisableBut(false);
        else setDisableBut(true);
    }

    const checkBoxFunc = () => {
        setErrorLabel(false);
        const st: boolean = accept ? false : true;
        setAccept(accept ? false : true);
        if (st && email.toLowerCase().match(regExp)) setDisableBut(false);
        else setDisableBut(true);
    }

    const nextPageResult = async () => {

        if (email.length == 0 || !email.toLowerCase().match(regExp)) setError(true);

        if (accept == false) setErrorLabel(true);

        if (accept && email.toLowerCase().match(regExp)) {
            setLoading(true);
            useStepsStore.getState().setEmeil(email);

            const res = await Fetch.request(`${ip}/check_email`, { email: email });

            if (res.status) {

                if (res.token) {
                    setCookie('token', res.token);
                    navigate('/main')
                } else {
                    setTimeout(() => {

                        if (typeof window.ym === 'function') {
                            window.ym(101636861, 'reachGoal', '4_Entered_Email');
                        }

                        navigate('/checkout')
                    }, 2000);
                }
            }

        } 

    }

    return (
        <>
            <Header showMenu={false} time={false} size={false} minutes={0} seconds={0} />

            <Main>

                <div className={style['Email']}>

                    <div className={style['Email_wrap']}>

                        <h1>Discover <span>Your IQ</span> Potential!</h1>

                        <p>Enter your email to gain exclusive access to our detailed IQ assessment. Learn about your intellectual strengths and weaknesses and begin a journey of cognitive enhancement.</p>

                        <div className={style['Email_wrap_form']}>

                            <div className={style['Email_wrap_form_pole']} style={error ? {border: '1px solid red'} : {}}>

                                <TextField id="outlined-basic"
                                    label="Email"
                                    size='small'
                                    variant="outlined"
                                    onClick={() => {setAccept(true); setError(false); setErrorLabel(false)}}
                                    onChange={dataEmeil}
                                    sx={{
                                        width: '100%',
                                        "& fieldset": { border: 'none' },
                                        '& .Mui-focused': {
                                            color: 'rgba(0, 0, 0, 0.6) !important',

                                        }
                                    }}
                                />
                            </div>

                            <div className={style['Email_wrap_form_policy']}>

                                <div>
                                    <CheckBoxUI checked={accept} onClick={checkBoxFunc} error={errorLabel} />
                                </div>

                                <div className='' onClick={() => {setAccept(true); setErrorLabel(false)}}>
                                    I accept the &nbsp;
                                    <a href="/terms" target='_blank' >Terms & Conditions</a>
                                    &nbsp;and&nbsp;
                                    <a href="/policy" target='_blank'>Privacy Policy</a>

                                </div>
                            </div>

                            <div className={style['Email_wrap_form_send']}>
                                <button
                                    onClick={nextPageResult}
                                    style={disableBut ? {} : { opacity: 1 }}> {loading ? <><CircularProgress size="30px" color="inherit" /> &nbsp;</> : <></>} Continue</button>
                            </div>
                        </div>

                    </div>

                </div>
            </Main>
        </>
    );
}

export default Email;
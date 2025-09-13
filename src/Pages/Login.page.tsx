
import { useState } from "react";
import Header from "../Components/Header.component";
import Main from "../Components/Main.componet";
import style from '../Style/Pages/Login.module.scss';
import { Fetch } from "../Utils/Fetch";

// const ip = 'http://localhost:5010'
const ip = ''

const Login = () => {


    const [email, setEmail] = useState<string>('');
    const [activeButSend, setActiveButSend] = useState<boolean>(false);
    const [error, setError] = useState<boolean>(false);
    const [errorEmeil, setErrorEmail] = useState<boolean>(false);
    const [errorEmeilRequired, setErrorEmailRequired] = useState<boolean>(false);
    const [incorectEmail, setIncorectEmail] = useState<boolean>(false);
    const [checkEmail, setCheckEmail] = useState<boolean>(false);

    const regExp: RegExp = /^(([^<>()[\]\\.,;:\s@\"]+(\.[^<>()[\]\\.,;:\s@\"]+)*)|(\".+\"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/

    const dataEmeil = (e: React.ChangeEvent<HTMLInputElement>) => {

        const data = e.target.value;

        setEmail(data);

        setActiveButSend(data.toLowerCase().match(regExp) && data.length != 0 ? true : false)
    }

    const send = async () => {

        setIncorectEmail(false);

        if (email.toLowerCase().match(regExp) && activeButSend) {
            const res = await Fetch.request(`${ip}/login`, { email: email });

            if (res.status) {
                setEmail('');
                setCheckEmail(true);
                setActiveButSend(false);
                setError(false);
            } else {
                setIncorectEmail(true);
                setError(true);
            }
           
        }

    }

    return (
        <>
            <Header showMenu={false} time={false} minutes={0} seconds={0} />
            <Main>
                <main className={style['Login']}>
                    <div className={style['Login_wrap']}>

                        <div className={style['Login_wrap_cont']}>
                            <h1>Log In <span>👋</span></h1>

                            <div className={style['Login_wrap_cont_form']}>
                                <div className={style['Login_wrap_cont_form_label']} style={error ? { color: '#f31260' } : {}}>Email</div>
                                <div className={style['Login_wrap_cont_form_input']}>

                                    <input type="text"
                                        placeholder="Enter your email"
                                        style={error ? { borderColor: '#f31260' } : {}}
                                        onChange={dataEmeil}
                                    ></input>

                                </div>

                                <div className={style['Login_wrap_cont_form_error']}>
                                    {errorEmeil ? <div className={style['Login_wrap_cont_form_error_message']}>Email format is incorrect</div> : <></>}
                                    {errorEmeilRequired ? <div className={style['Login_wrap_cont_form_error_message']}>Required field</div> : <></>}
                                </div>

                                <div className={style['Login_wrap_cont_form_but']}>
                                    <button style={activeButSend ? { background: '#006fee' } : {}} onClick={send}>Log In</button>
                                </div>

                                <div className={style['Login_wrap_cont_form_error']}>
                                    {incorectEmail ? <div className={style['Login_wrap_cont_form_error_message']} style={{ textAlign: 'center', marginBottom: '10px', fontSize: '1rem' }}>Please, make sure to enter the email you used to create your IQ Labs account.</div> : <></>}
                                </div>

                                 <div className={style['Login_wrap_cont_form_suc']}>
                                    {checkEmail ? <div className={style['Login_wrap_cont_form_suc_message']} style={{ textAlign: 'center', marginBottom: '10px', fontSize: '1rem' }}>A link to enter your personal account has been sent to your email</div> : <></>}
                                </div>
                            </div>

                            <div className={style['Login_wrap_cont_nh_ac']}>
                                <span>Don't have an account? </span>
                                <a href="/start">Start a quiz</a>
                            </div>
                        </div>

                    </div>
                </main>
            </Main>
        </>
    );
}

export default Login;
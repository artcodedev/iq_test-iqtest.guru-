import { Link } from "react-router-dom";
import HeaderPF from "../Components/HeaderPF.component";
import MobileMenu from "../Components/MobileMenu.component";
import style from '../Style/Pages/Congratulations.module.scss';
import Modal from "../Components/Modal.component";
import { useStepsStore } from '../Story/store';
import { useEffect, useState } from "react";
import { Fetch } from "../Utils/Fetch";
import { useCookies } from 'react-cookie';
import { useNavigate } from 'react-router-dom';
import Loading from '../Components/Loading.component';
import FullImg from '../Components/FullImg.component';
import Setting from "../Components/Setting.component";

// const ip = 'http://localhost:5010'
const ip = ''

const Congratulations = () => {

    const [loading, setLoading] = useState<boolean>(true);
    const [cookies, setCookie] = useCookies();

    const [name, setName] = useState<string | null>(null);
    const [test, setTest] = useState<number>(0);
    const [dateCer, setDateCer] = useState<string | null>('');
    const [idcet, setIdCer] = useState<string>('');
    const [cer, setCer] = useState<boolean>(false);
    const navigate = useNavigate();

    const getDataRes = async () => {
        try {

            const searchParams = new URLSearchParams(window.location.search);

            const getDataResFetch = async () => {

                const res = await Fetch.request(`${ip}/get_data`, { token: cookies.token });

                if (res.status) {

                    const state = useStepsStore.getState();

                    setName(res.data.full_name);
                    setTest(res.data.res_test);
                    setIdCer(res.data.id_certificate);
                    setDateCer(res.data.date);
                    state.setFullName(res.data.full_name);
                    state.setResTest(res.data.res_test);

                    setLoading(false);
                }
            }

            if (searchParams.get('token')) {
                setCookie('token', searchParams.get('token'))
                getDataResFetch()
            } else {
                if (cookies.token) {
                    getDataResFetch()
                } else {
                    setCookie('token', '');
                    navigate('/')
                }
            }

        }
        catch (e: any) {
            console.log(e)
        }
    }

    useEffect(() => { getDataRes() }, []);

    return (
        <>

            {cer ? <FullImg onClick={() => setCer(cer ? false : true)} id_cer={idcet} name={name || ''} test={test.toString() || ''} date={dateCer || ''} /> : <></>}

            {loading ? <Loading /> : <>
                {useStepsStore.getState().modal ? <Modal /> : <></>}

                <div className={style['Congratulations']}>

                    <Setting />

                    <HeaderPF />

                    <div className={style['Congratulations_wrap']}>

                        <div className={style['Congratulations_wrap_title']}>
                            <h1>We've Prepared Everything <span>For You</span>, {name}.</h1>
                        </div>

                        <div className={style['Congratulations_wrap_cont']}>

                            <div className={style['Congratulations_wrap_cont_item']}>
                                <p>Personalized IQ Certificate</p>

                                <div className={style['Congratulations_wrap_cont_item_img']} onClick={() => setCer(true)}>
                                    <div className={style['Congratulations_wrap_cont_item_img_res']}>{test}</div>
                                    <div className={style['Congratulations_wrap_cont_item_img_name']}>{name}</div>
                                    <div className={style['Congratulations_wrap_cont_item_img_date']}>{dateCer}</div>
                                    <div className={style['Congratulations_wrap_cont_item_img_id']}>{idcet}</div>

                                    <img src="./public/img/cer_update_v1.png" />

                                </div>
                            </div>

                            <div className={style['Congratulations_wrap_cont_item']}>

                                <p>Detailed Analysis Report</p>

                                <div className={style['Congratulations_wrap_cont_item_m']}>
                                    <div className={style['Congratulations_wrap_cont_item_m_n']}>
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 68 68"><path fill="#AAD7FD" d="M58.438 6.375v54.188C58.438 64.662 55.1 68 51 68H13.813c-4.102 0-7.438-3.336-7.438-7.437V11.688c0-4.102 3.336-7.438 7.438-7.438h42.5c1.168 0 2.124.956 2.124 2.125"></path><path fill="#0070F0" d="M61.625 5.313v48.875a5.314 5.314 0 0 1-5.312 5.312H20.188a5.314 5.314 0 0 1-5.313-5.312V5.313A5.314 5.314 0 0 1 20.188 0h36.125a5.314 5.314 0 0 1 5.312 5.313"></path><path fill="#F2F2FD" d="M53.125 31.875h-29.75a2.125 2.125 0 0 1 0-4.25h29.75a2.125 2.125 0 0 1 0 4.25m0 10.625h-29.75a2.125 2.125 0 0 1 0-4.25h29.75a2.125 2.125 0 0 1 0 4.25m-17 9.563h-12.75a2.125 2.125 0 0 1 0-4.25h12.75a2.125 2.125 0 0 1 0 4.25"></path><path fill="#fff" d="M53.564 6.997a2.13 2.13 0 0 0-1.92-.58l-5.312 1.062a2.125 2.125 0 0 0-1.085 3.586l.623.622-4.433 4.432-6.998-6.997a2.16 2.16 0 0 0-1.565-.621 2.13 2.13 0 0 0-1.527.712l-8.5 9.562a2.126 2.126 0 0 0 3.178 2.824l7.003-7.878 6.906 6.906a2.125 2.125 0 0 0 3.005 0l5.935-5.935.623.623a2.125 2.125 0 0 0 3.586-1.086l1.062-5.313a2.12 2.12 0 0 0-.58-1.919"></path></svg>
                                    </div>
                                    <div className={style['Congratulations_wrap_cont_item_m_n']}>
                                        <p>Advanced</p>
                                        <p>Cognitive Analysis</p>
                                        <p>Report</p>
                                    </div>
                                </div>

                                <div className={style['Congratulations_wrap_cont_item_p']}>We’ve prepared a personal report for you to study in your cognitive profile</div>

                                <div className={style['Congratulations_wrap_cont_item_button']}>
                                    <Link to="/report">See My Report</Link>
                                </div>
                            </div>

                        </div>

                    </div>

                    <MobileMenu />
                </div>
            </>
            }

        </>
    );
}

export default Congratulations;
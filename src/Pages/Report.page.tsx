

import HeaderPF from "../Components/HeaderPF.component";
import style from '../Style/Pages/Report.module.scss';
import MobileMenu from '../Components/MobileMenu.component';
import { styled } from "@mui/material/styles";
import Pagination, { type PaginationProps } from "@mui/material/Pagination";
import Select_1 from '../Components/Select_1.component';
import Select_2 from '../Components/Select_2.component';
import Select_3 from '../Components/Select_3.component';
import Select_4 from '../Components/Select_4.component';
import Select_6 from '../Components/Select_6.component';
import Select_5 from '../Components/Select_5.component';
import Select_7 from '../Components/Select_7.component';
import Select_8 from '../Components/Select_8.component';
import Select_9 from '../Components/Select_9.component';
import Select_10 from '../Components/Select_10.component';
import Select_11 from '../Components/Select_11.component';
import Select_12 from '../Components/Select_12.component';
import Select_13 from '../Components/Select_13.component';
import Select_14 from '../Components/Select_14.component';
import Select_15 from '../Components/Select_15.component';
import { useEffect, useState } from "react";
import { useCookies } from 'react-cookie';
import { useNavigate } from "react-router-dom";
import { useStepsStore } from '../Story/store';


const Report = () => {

    const [select, setSelect] = useState<number>(1);
    const [cookies, _] = useCookies();
    const [res, setRes] = useState<number>(0);

    const section6 = Number(( ((39 / 100) * ((100 / 25) * (res - 105))) + 21).toFixed(0));
    const section8 = Number(( ((19 / 100) * ((100 / 25) * (res - 105))) + 81).toFixed(0));
    const section10 = Number(( ((19 / 100) * ((100 / 25) * (res - 105))) + 61).toFixed(0));
    const section12 = Number(( ((39 / 100) * ((100 / 25) * (res - 105))) + 41).toFixed(0));
    const section14 = Number(( ((39 / 100) * ((100 / 25) * (res - 105))) + 41).toFixed(0));

    const pagination = (_: React.ChangeEvent<unknown>, value: number) => {

        setSelect(value);
    }

    const SuccessSlider = styled(Pagination)<PaginationProps>(() => ({

        '& .MuiPaginationItem-root': {
            background: '#FFF',
            color: '#000',
            fontSize: '12px',
            fontWeight: '400 !important',
            borderRadius: '12px',
        },

        '& .Mui-selected': {
            color: '#fff',
            fontWeight: '400 !important',
            background: '#006fee !important',
            borderRadius: '12px'
        },

    }));
    const navigate = useNavigate();

    useEffect(() => {

        if (!cookies.token) navigate('/')

            setRes(useStepsStore.getState().res_test || 0);

    }, []);

    return (
        <>

            <div className={style['Report']}>
                <HeaderPF />

                <div className={style['Report_desktop']}>

                    <div className={style['Report_desktop_report']}>

                        <div className={style['Report_desktop_report_main']}>

                            {select == 1 ? <Select_1 /> : <></>}
                            {select == 2 ? <Select_2 /> : <></>}
                            {select == 3 ? <Select_3 /> : <></>}
                            {select == 4 ? <Select_4 result={res} index={res < 115 ? 2 : 1 } pers={16} /> : <></>}
                            {select == 5 ? <Select_5 /> : <></>}
                            {select == 6 ? <Select_6 result={section6} index={section6 < 41 ? 3 : 2} pers={10} /> : <></>}
                            {select == 7 ? <Select_7 /> : <></>}
                            {select == 8 ? <Select_8 result={section8} index={0} pers={70} /> : <></>}
                            {select == 9 ? <Select_9 /> : <></>}
                            {select == 10 ? <Select_10 result={section10} index={1} pers={40} /> : <></>}
                            {select == 11 ? <Select_11 /> : <></>}
                            {select == 12 ? <Select_12 result={section12} index={section12 < 61 ? 2 : 1 } pers={100 - section12} /> : <></>}
                            {select == 13 ? <Select_13 /> : <></>}
                            {select == 14 ? <Select_14 result={section14} index={section14 < 61 ? 2 : 1} pers={100 - section14} /> : <></>}
                            {select == 15 ? <Select_15 result={res} index={2} pers={60} /> : <></>}

                        </div>
                    </div>

                    <div className={style['Report_desktop_pagination']}>
                        <div className={style['Report_desktop_pagination_cont']}>

                            <SuccessSlider count={15} defaultPage={select} siblingCount={15} onChange={pagination} />

                        </div>
                    </div>

                </div>

                <div className={style['Report_mobile']}>

                    <div className={style['Report_mobile_wrap']}>

                        <Select_1 />
                        <Select_2 />
                        <Select_3 />
                        <Select_4 result={res} index={2} pers={16} />
                        <Select_5 />
                        <Select_6 result={36} index={3} pers={60} />
                        <Select_7 />
                        <Select_8 result={92} index={0} pers={70} />
                        <Select_9 />
                        <Select_10 result={63} index={2} pers={40} />
                        <Select_11 />
                        <Select_12 result={66} index={1} pers={35} />
                        <Select_13 />
                        <Select_14 result={86} index={0} pers={60} />
                        <Select_15 result={res} index={2} pers={60} />

                    </div>
                </div>

                <MobileMenu />
            </div>
        </>
    );
}

export default Report;
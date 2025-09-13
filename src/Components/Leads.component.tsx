

import { useEffect, useRef, useState } from 'react';
import style from '../Style/Components/Leads.module.scss';
import { Fetch } from '../Utils/Fetch';
import { useCookies } from 'react-cookie';
// import delete_svg from '../assets/svg/delete.svg'
import DialogModal from './DialogModal.component';
import { Pagination } from '@mui/material';

// const ip = "http://localhost:5010";
const ip = '';

interface DataVar {

    id: string,
    uid: string
    create_date: string
    create_time: string
    email: string
    period: string,
    res_test: number
    id_certificate: number,
    amount: string,
    next_amount_data: string,
    status: string
    status_pay: string
    fullname: string

}

const Leads = () => {

    const [deleteLead, setDeleteLead] = useState<string>('')
    const [openModal, setOpenModal] = useState(false);
    const dateInputRef1 = useRef<HTMLInputElement | null>(null);
    const dateInputRef2 = useRef<HTMLInputElement | null>(null);


    const [date1, setDate1] = useState<string>('');
    const [date2, setDate2] = useState<string>('');

    const [cookies, _] = useCookies();
    const [page, setPage] = useState(1);

    const [rows, setRows] = useState<DataVar[]>([]);
    const [search, setSearch] = useState<string>('');
    const [totalPage, setTotalPage] = useState<number>(0);

    const [allLead, setAllLead] = useState<boolean>(true);
    const [today, setToday] = useState<boolean>(false);
    const [yesterday, setYesterday] = useState<boolean>(false);

    const [payedLead, setPayedLead] = useState<boolean>(false);

    const [pagination, setPagination] = useState<boolean>(false);;

    const getCardsRes = async () => {

        setToday(false);
        setYesterday(false);
        setAllLead(true);
        setPayedLead(false);


        if (date1.length > 0 && date2.length > 0) { getDataTime(date1, date2, 0) }
        else {
            const fetch = await Fetch.request(`${ip}/get_leads`, { token: cookies.token_admin });

            if (fetch) {

                if (fetch.status) {
                    setRows(fetch.data);

                    setTotalPage(fetch.total);
                    setPagination(fetch.total)
                    setPage(1)

                }

            }
        }

    }

    const getCardsResPagination = async (page: number, query: string) => {

        const fetch = await Fetch.request(`${ip}/get_leads_pagination`, { token: cookies.token_admin, page: page, query: query.length ? query : '' });

        if (fetch) {

            if (fetch.status) {
                setRows(fetch.data);

                setTotalPage(fetch.total);
                setPagination(fetch.total)

            }

        }
    }

    const deleteLeadFunc = async () => {

        const fetch = await Fetch.request(`${ip}/delete_lead`, { token: cookies.token_admin, lead_id: deleteLead });

        if (fetch) {

            if (fetch.status) {
                setOpenModal(false);
                setRows(fetch.data);
            }

        }
    }

    useEffect(() => {

        getCardsRes();


    }, []);

    const closeDialogModal = () => setOpenModal(false);

    const getLeadToday = async (page: number) => {

        setToday(true);
        setYesterday(false);
        setSearch('');
        setAllLead(false);
        setPayedLead(false);
        setDate1('')
        setDate2('');

        const fetch = await Fetch.request(`${ip}/get_leads_today`, { token: cookies.token_admin, page: page });

        if (fetch) {

            if (fetch.status) {

                setRows(fetch.data);

                setPagination(fetch.total)
                setTotalPage(fetch.total);

            } else {
                // some do
            }

        } else {
            // some do
        }
    }

    const getLeadYesterday = async (page: number) => {

        setYesterday(true);
        setToday(false);
        setSearch('');
        setAllLead(false);
        setPayedLead(false);
        setDate1('');
        setDate2('');

        const fetch = await Fetch.request(`${ip}/get_leads_yesterday`, { token: cookies.token_admin, page: page });

        if (fetch) {

            if (fetch.status) {

                console.log(fetch.total)
                setTotalPage(fetch.total);
                setPagination(fetch.total)

                setRows(fetch.data);

            } else {
                // some do
            }

        } else {
            // some do
        }
    }

    const Search = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const value: string = e.currentTarget.value;
        console.log(value)
        setSearch(value);

        if (value.length) {

            if (date1.length > 0 && date2.length > 0) { getDataTime(date1, date2, 0) }
            else {
                const fetch = await Fetch.request(`${ip}/search`, { token: cookies.token_admin, query: value });

                if (fetch) {

                    if (fetch.status) {

                        setRows(fetch.data)

                        setTotalPage(fetch.total);
                        setPagination(fetch.total)

                    }

                }
            }



        } else {

            date1.length > 0 && date2.length > 0 ? getDataTime(date1, date2, 0) : getCardsRes();
            
        }

    }

    const handleChangePagination = (event: React.ChangeEvent<unknown>, value: number) => {

        console.log(event)
        setPage(value);

        if (date1.length > 0 && date2.length > 0) getDataTime(date1, date2, value + 1);

        if (today) getLeadToday(value - 1);

        if (yesterday) getLeadYesterday(value - 1)

        if (payedLead) date1.length > 0 && date2.length > 0 ? getDataTime(date1, date2, value - 1) : getLeadPayed(value - 1);

        if (date1.length > 0 && date2.length > 0) getDataTime(date1, date2, value - 1);
        else {
            if (!today && !yesterday && !payedLead) {
                date1.length > 0 && date2.length > 0 ? getDataTime(date1, date2, value - 1) : getCardsResPagination(value - 1, search);

            }
        }

    };

    const resetDate = async () => {

        setDate1('');
        setDate2('');

        const fetch = await Fetch.request(`${ip}/get_leads`, { token: cookies.token_admin });

        if (fetch) {

            if (fetch.status) {
                setRows(fetch.data);

                setTotalPage(fetch.total);
                setPagination(fetch.total)
                setPage(1)

            }

        }

    }

    const getLeadPayed = async (page: number) => {
        setYesterday(false);
        setPayedLead(true);
        setToday(false);
        setAllLead(false);
        setSearch('')

        if (date1.length > 0 && date2.length > 0) {

            const data = {
                token: cookies.token_admin,
                date1: date1,
                date2: date2,
                search: search,
                payed_lead: true,
                page: 0
            }

            const fetch = await Fetch.request(`${ip}/get_leads_time`, data);

            if (fetch) {

                console.log(fetch)

                setTotalPage(fetch.total);
                setPagination(fetch.total)
                setRows(fetch.data);

            }
        } else {
            const fetch = await Fetch.request(`${ip}/get_leads_payed`, { token: cookies.token_admin, page: page });

            if (fetch) {

                if (fetch.status) {

                    setTotalPage(fetch.total);
                    setPagination(fetch.total)
                    setRows(fetch.data);

                }

            }
        }
    }

    const getDataTime = async (date1: string, date2: string, page: number) => {
        try {

            const data = {
                token: cookies.token_admin,
                date1: date1,
                date2: date2,
                search: search,
                payed_lead: payedLead,
                page: page
            }

            const fetch = await Fetch.request(`${ip}/get_leads_time`, data);

            if (fetch) {

                console.log(fetch)

                setTotalPage(fetch.total);
                setPagination(fetch.total)
                setRows(fetch.data);

            }
        }
        catch (e: any) {
            console.log(e)
        }
    }

    const handleShowPicker1 = () => {

        if (dateInputRef1.current) {
            dateInputRef1.current.showPicker();
        }

    };

    const handleShowPicker2 = () => {

        if (dateInputRef2.current) {
            dateInputRef2.current.showPicker();
        }

    };

    const handleDateChange1 = (e: React.ChangeEvent<HTMLInputElement>) => {

        setDate1(e.target.value);

        if (date2.length != 0) getDataTime(e.target.value, date2, 0);
    }
    const handleDateChange2 = (e: React.ChangeEvent<HTMLInputElement>) => {

        setDate2(e.target.value);

        if (date1.length != 0) getDataTime(date1, e.target.value, 0);
    }

    return (
        <>

            <DialogModal open={openModal} onClose={closeDialogModal} onActive={deleteLeadFunc} />

            <div className={style['Leads']}>
                <div className={style['Leads_wrap']}>

                    <div className={style['Leads_wrap_title']}>
                        <div className={style['Leads_wrap_title_txt']}>Лиды</div>
                    </div>

                    <div className={style['Leads_wrap_navigate']}>

                        <button className={`${style['Leads_wrap_title_but']} ${allLead ? style['Leads_wrap_title_but_active'] : ''}`} onClick={() => {
                            setToday(false);
                            setYesterday(false);
                            setAllLead(true);
                            setSearch('')
                            setPayedLead(false); resetDate();
                        }}>Все лиды</button>
                        <button className={`${style['Leads_wrap_title_but']} ${today ? style['Leads_wrap_title_but_active'] : ''}`} onClick={() => getLeadToday(0)}>За сегодня</button>
                        <button className={`${style['Leads_wrap_title_but']} ${yesterday ? style['Leads_wrap_title_but_active'] : ''}`} onClick={() => getLeadYesterday(0)}>За вчера</button>
                        <button className={`${style['Leads_wrap_title_but']} ${payedLead ? style['Leads_wrap_title_but_active'] : ''}`} onClick={() => getLeadPayed(0)}>Оплачение</button>

                    </div>

                    {today || yesterday ? <></> : <div className={style['Leads_wrap_date']}>

                        <input type='date' ref={dateInputRef1} style={{ userSelect: 'none' }}
                            value={date1}
                            onChange={handleDateChange1}
                            onClick={handleShowPicker1}
                        />

                        <input type='date' ref={dateInputRef2} style={{ userSelect: 'none' }}
    
                            value={date2}
                            onChange={handleDateChange2}
                            onClick={handleShowPicker2}
                        />

                        <button onClick={resetDate}>Сбросить</button>

                    </div>}

                    <div className={style['Leads_wrap_search']}>
                        <input type="text" placeholder='Поиск' onChange={Search} value={search} />
                    </div>

                    <div className={style['Leads_wrap_tra']}>
                        <div className={style['Leads_wrap_table']}>

                            <div className={style['Leads_wrap_table_head']}>

                                <div className={style['Leads_wrap_table_head_thead_id']}>
                                    ID

                                </div>
                                <div className={style['Leads_wrap_table_head_thead_create']}>
                                    Создан
                                </div>
       
                                <div className={style['Leads_wrap_table_head_thead_payment']}>
                                    Оплата
                                </div>
                                <div className={style['Leads_wrap_table_head_thead_name']}>
                                    Имя
                                </div>

                                <div className={style['Leads_wrap_table_head_thead_cert']}>
                                    Id сертификата
                                </div>

                                <div className={style['Leads_wrap_table_head_thead_email']}>
                                    Почта
                                </div>
                                <div className={style['Leads_wrap_table_head_thead_price']}>
                                    Сумма
                                </div>
                                <div className={style['Leads_wrap_table_head_thead_date']}>
                                    Рез.Тест
                                </div>
                                <div className={style['Leads_wrap_table_head_thead_exrity']}>
                                    Сл.Оплата
                                </div>

                                <div className={style['Leads_wrap_table_head_thead_delete']}></div>

                            </div>

                            {rows.map((value) => <div className={style['Leads_wrap_table_body']} >
                                <div className={style['Leads_wrap_table_body_tr']} >

                                    <div className={style['Leads_wrap_table_body_tr_id']} >
                                        {value.id}
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_date']}>

                                        <div style={{ textAlign: 'center' }}>
                                            <div>
                                                {value.create_date}
                                            </div>

                                            <div>{value.create_time}</div>
                                        </div>
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_status']} style={{ background: value.status === 'payed' ? '#E9FFEB' : value.status === 'In process' ? '#FFFDE9' : value.status === 'Failed' ? '#FFE9E9' : '' }}>
                                        <div style={{ padding: '10px' }}>{value.status}</div>
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_name']}>
                                        {value.fullname}
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_name']}>
                                        {value.id_certificate}
                                    </div>
                                    <div className={style['Leads_wrap_table_body_tr_email']}>
                                        {value.email}
                                    </div>
                                    <div className={style['Leads_wrap_table_body_tr_date']}>
                                        {value.amount}$
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_date']}>
                                        {value.res_test}
                                    </div>
                                    <div className={style['Leads_wrap_table_body_tr_date']}>
                                        {value.next_amount_data}
                                    </div>

                                    <div className={style['Leads_wrap_table_body_tr_delete']}>

                                        <button onClick={() => {
                                            setOpenModal(true);
                                            setDeleteLead(value.id)
                                        }}>
                                            <img src="/public/svg/delete.svg" />
                                        </button>

                                    </div>

                                </div>
                            </div>)}

                        </div>
                    </div>

                    {pagination ? <div className={style['Leads_wrap_pagination']}>

                        <Pagination count={totalPage} color="primary" page={page} onChange={handleChangePagination} />

                    </div> : <></>}

                </div>
            </div>
        </>
    );
}

export default Leads;
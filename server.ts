

import { Elysia, file } from 'elysia';
import { cors } from '@elysiajs/cors'
import { Stripe } from 'stripe';
import { staticPlugin } from '@elysiajs/static'
import moment from 'moment-timezone';
import Reader from './Utils/Reader';
import { Token } from './Utils/Token';
import { SecretKey } from './Secure/Keys';
import { v4 as uuidv4 } from 'uuid';
import { jwtDecode } from "jwt-decode";

import Message from './Utils/Message';

const mailchimp = require('@mailchimp/mailchimp_transactional')('');

const stripeClient = new Stripe('');

interface AddLead {
    email: string
    price: string
    res_test: number
}


export interface TokenData {
    emeil: string,
    iat: number,
    exp: number,
}

interface Login {
    login: string
    pass: string
}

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

interface VerifyToken {
    token: string
}

interface DeteleLead {
    token: string
    lead_id: string
}

interface DateTimeLeads {
    token: string,
    date1: string,
    date2: string,
    search: string,
    payed_lead: boolean,
    page: number
}

const YOUR_DOMAIN = 'http://localhost:5173'

const users_id = (file: DataVar[]) => {

    let s = 0;

    while (true) {

        const id = `T${String(file.length + s).padStart(3, "0")}`;

        const res = () => {
            for (let i = 0; i < file.length; i++) {

                if (file[i]?.id === id) {
                    return false;
                }
            }

            return true;
        }

        if (res()) return id;

        s = s + 1;

    }
}


const certificate_id = (file: DataVar[]) => {

    let s = 0;

    while (true) {

        const id = Math.floor(Math.random() * (800000 - 200000 + 1) + 200000);

        const res = () => {
            for (let i = 0; i < file.length; i++) {

                if (file[i]?.id_certificate === id) {
                    return false;
                }
            }

            return true;
        }

        if (res()) return id;

        s = s + 1;

    }
}

const formatDateForInput = (date: number) => {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${day}.${month}.${year}`;
};

function sendEmail(to, subject, html) {
    const message = {
        from_email: 'IqLabs.online@hotmail.com',
        subject: subject,
        html: html,
        to: [{ email: to, type: 'to' }],
    };

    mailchimp.messages
        .send({ message })
        .then((response) => {
            console.log('Email отправлен:', response);
        })
        .catch((error) => {
            console.error('Ошибка при отправке email:', error);
        });
}


const isDateBetween = (dateToCheck: string, startDate: string, endDate: string) => {
    const date = new Date(dateToCheck);
    const start = new Date(startDate);
    const end = new Date(endDate);

    return date >= start && date <= end;
}


const stripe = new Stripe('' as string, {
    apiVersion: '2025-05-28.basil',
});

new Elysia()
    .use(cors())
    .use(staticPlugin())

    .get('/', { status: true })

    .post('/set_lead', async ({ body }: { body: AddLead }) => {

        try {

            const file: DataVar[] = await Reader.read();

            const orderIndex = file.findIndex(order => order.email === body.email);
            const time = moment.tz(new Date(), "Europe/Moscow").format();

            if (orderIndex == -1) {

                const id = users_id(file);

                const cer_id = certificate_id(file);

                const uid = uuidv4();

                const date = new Date();

                file.unshift({
                    id: id,
                    uid: uid,
                    create_date: `${time.slice(8, 10)}.${time.slice(5, 7)}.${time.slice(0, 4)}`,
                    create_time: `${time.slice(11, 16)}`,
                    status: 'In process',
                    period: 'week',
                    id_certificate: cer_id,
                    amount: body.price,
                    res_test: body.res_test,
                    next_amount_data: formatDateForInput(date.setDate(date.getDate() + 6)),
                    // res_test: Math.floor(Math.random() * (120 - 110 + 1) + 110),
                    status_pay: 'новая',
                    email: body.email,
                    fullname: ''
                })

                await Reader.write(file);

                const data_payment: any = {
                    line_items: [{
                        price_data: {
                            currency: 'eur',
                            product_data: {
                                name: 'Payment IQ Labs',
                            },
                            unit_amount: body.price.toString().replace('.', '') + '00',
                        },
                        quantity: 1,
                    }],
                    mode: 'payment',
                    success_url: `${YOUR_DOMAIN}/introduction?uid=${uid}`,
                    cancel_url: `${YOUR_DOMAIN}/checkout?status=false`,
                    automatic_tax: { enabled: false },
                    payment_method_types: ['card'],
                    customer_email: body.email

                }

                const session = await stripeClient.checkout.sessions.create(data_payment);

                return { status: true, url: session.url }

            } else {
                //i f status payed 
                if (file[orderIndex].status === 'payed') {

                    const token: string = await Token.sign({ emeil: file[orderIndex].email }, SecretKey.secret_key, 12121212122)
                    return { status: true, url: `${YOUR_DOMAIN}/main?token=${token}&test=${file[orderIndex].res_test}&name=${file[orderIndex].fullname}` }

                } else {

                    //if status not payed 
                    const data_payment: any = {
                        line_items: [{
                            price_data: {
                                currency: 'eur',
                                product_data: {
                                    name: 'Payment IQ Labs',
                                },
                                unit_amount: body.price.toString().replace('.', '') + '00',
                            },
                            quantity: 1,
                        }],
                        mode: 'payment',
                        success_url: `${YOUR_DOMAIN}/introduction?uid=${file[orderIndex].uid}`,
                        cancel_url: `${YOUR_DOMAIN}/checkout?status=false`,
                        automatic_tax: { enabled: false },
                        payment_method_types: ['card'],
                        customer_email: body.email

                    }

                    const session = await stripeClient.checkout.sessions.create(data_payment);

                    return { status: true, url: session.url }
                }
            }

        }
        catch (e: any) {
            console.log(e)
            return { status: false }
        }

    })

    .post('/callback_payment', async ({ body }: { body: { uid: string } }) => {

        try {

            const file: DataVar[] = await Reader.read();

            if (file.length) {

                const orderIndex = file.findIndex(order => order.uid === body.uid);

                if (file[orderIndex].status === 'payed' && file[orderIndex].fullname.length != 0) {
                    const token: string = await Token.sign({ emeil: file[orderIndex].email }, SecretKey.secret_key, 12121212122)
                    return { status: true, token: token }
                }

                if (file[orderIndex] != undefined) file[orderIndex].status = "payed";

                const res: boolean = await Reader.write(file);

                return { status: res }

            }

            return { status: false }

        }
        catch (e: any) {
            console.log(e)
            return { status: false }
        }

    })

    .post('/set_name', async ({ body }: { body: { uid: string, name: string } }) => {

        try {

            const file: DataVar[] = await Reader.read();

            if (file.length) {

                const orderIndex = file.findIndex(order => order.uid === body.uid);

                if (file[orderIndex] != undefined) file[orderIndex].fullname = body.name;

                const res: boolean = await Reader.write(file);

                const token: string = await Token.sign({ emeil: file[orderIndex].email }, SecretKey.secret_key, 12121212122);

                return { status: res, token: token }

            }

            return { status: false }

        }
        catch (e: any) {
            console.log(e)
            return { status: false }
        }

    })

    .post('/check_email', async ({ body }: { body: { email: string } }) => {

        try {

            const file: DataVar[] = await Reader.read();

            if (file.length) {

                const orderIndex = file.findIndex(order => order.email === body.email && order.status === 'payed');

                if (orderIndex != -1) {
                    const token: string = await Token.sign({ emeil: file[orderIndex].email }, SecretKey.secret_key, 12121212122);

                    return { status: true, token: token }
                }

                return { status: true }

            }

            return { status: false }

        }
        catch (e: any) {
            console.log(e)
            return { status: false }
        }

    })

    .post('/login', async ({ body }: { body: { email: string } }) => {

        try {

            const file: DataVar[] = await Reader.read();

            if (file.length) {

                const orderIndex = file.findIndex(order => order.email === body.email && order.status === 'payed');

                if (orderIndex != -1) {

                    const token: string = await Token.sign({ emeil: file[orderIndex].email }, SecretKey.secret_key, 12121212122);

                    const url = `https://buy-colosseum.com/main?token=${token}`;

                    const message = Message(url);

                    await sendEmail(body.email, 'Login confirm', message);

                    return { status: true }
                }

                return { status: false }

            }

            return { status: false }

        }
        catch (e: any) {
            console.log(e)
            return { status: false }
        }

    })

    .post('/get_data', async ({ body }: { body: { token: string } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    let data_token: TokenData = jwtDecode(body.token);

                    const file: DataVar[] = await Reader.read();

                    if (file.length) {

                        const orderIndex = file.findIndex(order => order.email === data_token.emeil);

                        if (orderIndex != -1) {
                            const data = {
                                res_test: file[orderIndex].res_test,
                                full_name: file[orderIndex].fullname,
                                date: file[orderIndex].create_date,
                                id_certificate: file[orderIndex].id_certificate
                            }

                            return { status: true, data: data }
                        }

                        return { status: false, message: 'data not found' };

                    }

                    return { status: false, message: 'data length is null' };

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/token_verify', async ({ body }: { body: VerifyToken }) => {
        try {
            if (body) {

                return { status: await Token.verify(body.token, SecretKey.secret_key) }
            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            return { status: false, message: 'somethimg frong' };
        }
    })

    .post('/login_admin', async ({ body }: { body: Login }) => {

        try {
            if (body) {
                if (body.login === '111' && body.pass === '111') {

                    return { status: true, token: await Token.sign({ token: true }, SecretKey.secret_key, 12121212122) }

                }
            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads', async ({ body }: { body: VerifyToken }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    return { status: true, data: file.slice(0, 20), total: file.length <= 20 ? 0 : Math.ceil(file.length / 19) }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/search', async ({ body }: { body: { token: string, query: string } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const search: DataVar[] = [];

                    for (let i = 0; i < file.length; i++) {

                        const concat_object = Object.values(file[i] as DataVar).join('');
                        if (concat_object.toLocaleLowerCase().includes(body.query.toLocaleLowerCase())) search.push(file[i]);
                    }

                    return { status: true, data: search.slice(0, 19), total: search.length <= 20 ? 0 : Math.ceil(search.length / 20) }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads_today', async ({ body }: { body: { token: string, page: number } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const data: DataVar[] = [];

                    const date = new Date();

                    const day = date.getDate().toString();

                    const date_y = day.length == 1 ? `0${day}` : day;

                    for (let i: number = 0; i < file.length; i++) {

                        if (file[i] != undefined) {
                            if (file[i]?.create_date.slice(0, 2) === date_y) data.push(file[i])
                        }

                    }

                    if (body.page) {
                        const start_slice = body.page ? 19 * body.page - 1 : 0;
                        const end_slice = body.page ? (19 * body.page) + 19 : 19;

                        return { status: true, data: data.slice(start_slice, end_slice), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }

                    } else {


                        return { status: true, data: data.slice(0, 19), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }
                    }



                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads_yesterday', async ({ body }: { body: { token: string, page: number } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const data: DataVar[] = [];

                    const date = new Date();

                    const day = (date.getDate() - 1).toString();

                    const date_y = day.length == 1 ? `0${day}` : day;

                    for (let i: number = 0; i < file.length; i++) {

                        if (file[i] != undefined) {
                            if (file[i]?.create_date.slice(0, 2) === date_y) data.push(file[i])
                        }
                    }

                    if (body.page) {
                        const start_slice = body.page ? 19 * body.page - 1 : 0;
                        const end_slice = body.page ? (19 * body.page) + 19 : 19;

                        return { status: true, data: data.slice(start_slice, end_slice), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }

                    }

                    else {

                        return { status: true, data: data.slice(0, 19), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }

                    }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads_payed', async ({ body }: { body: { token: string, page: number } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const data: DataVar[] = [];

                    for (let i: number = 0; i < file.length; i++) {

                        if (file[i] != undefined) {
                            if (file[i]?.status === 'payed') data.push(file[i])
                        }

                    }

                    if (body.page) {
                        const start_slice = body.page ? 19 * body.page - 1 : 0;
                        const end_slice = body.page ? (19 * body.page) + 19 : 19;

                        return { status: true, data: data.slice(start_slice, end_slice), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }

                    } else {


                        return { status: true, data: data.slice(0, 19), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }
                    }



                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads_time', async ({ body }: { body: DateTimeLeads }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const data: DataVar[] = [];

                    for (let i: number = 0; i < file.length; i++) {

                        if (file[i] != undefined) {

                            const timedate = file[i].create_date.split('.');

                            const timedate_u = `${timedate[2]}-${timedate[1]}-${timedate[0]}`;

                            if (body.search.length && body.payed_lead) {

                                const concat_object = Object.values(file[i] as DataVar).join('');

                                if (concat_object.toLocaleLowerCase().includes(body.search.toLocaleLowerCase())
                                    && file[i].status === 'payed'
                                    && isDateBetween(timedate_u, body.date1, body.date2)) data.push(file[i]);
                            }

                            if (body.search.length == 0 && body.payed_lead) {

                                if (file[i].status === 'payed' && isDateBetween(timedate_u, body.date1, body.date2)) data.push(file[i]);
                            }

                            if (body.search.length > 0 && body.payed_lead == false) {
                                const concat_object = Object.values(file[i] as DataVar).join('');
                                if (concat_object.toLocaleLowerCase().includes(body.search.toLocaleLowerCase()) && isDateBetween(timedate_u, body.date1, body.date2)) data.push(file[i]);
                            }


                            if (body.search.length == 0 && body.payed_lead == false) {

                                if (isDateBetween(timedate_u, body.date1, body.date2)) data.push(file[i]);
                            }

                        }

                    }

                    if (body.page) {
                        const start_slice = body.page ? 19 * body.page - 1 : 0;
                        const end_slice = body.page ? (19 * body.page) + 19 : 19;

                        return { status: true, data: data.slice(start_slice, end_slice), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }

                    } else {


                        return { status: true, data: data.slice(0, 19), total: data.length <= 20 ? 0 : Math.ceil(data.length / 20) }
                    }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/get_leads_pagination', async ({ body }: { body: { token: string, page: number, query: string } }) => {

        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    if (body.query.length) {

                        const search: DataVar[] = [];

                        const start_slice = body.page ? 20 * body.page - 1 : 0;
                        const end_slice = body.page ? (20 * body.page) + 20 : 20;

                        for (let i = 0; i < file.length; i++) {

                            if (file[i] != undefined) {
                                const concat_object = Object.values(file[i] as DataVar).join('');

                                if (concat_object.toLocaleLowerCase().includes(body.query.toLocaleLowerCase())) search.push(file[i]);
                            }

                        }

                        return { status: true, data: search.slice(start_slice, end_slice), total: search.length <= 20 ? 0 : Math.ceil(search.length / 19) }
                    }

                    else {

                        const start_slice = body.page ? 20 * body.page - 1 : 0;
                        const end_slice = body.page ? (20 * body.page) + 20 : 20;

                        return { status: true, data: file.slice(start_slice, end_slice), total: file.length <= 20 ? 0 : Math.ceil(file.length / 19) }
                    }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }

    })

    .post('/delete_lead', async ({ body }: { body: DeteleLead }) => {
        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const new_data: DataVar[] = []

                    for (let i = 0; i < file.length; i++) {
                        if (file[i]?.id !== body.lead_id) new_data.push(file[i]);
                    }

                    const res: boolean = await Reader.write(new_data);

                    return { status: true, data: new_data }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }
    })

    .post('/change_status_pay', async ({ body }: { body: { token: string, status: string, id: string } }) => {
        try {

            if (body) {

                const token: boolean = await Token.verify(body.token, SecretKey.secret_key);

                if (token) {

                    const file: DataVar[] = await Reader.read();

                    const orderIndex = file.findIndex(order => order.id === body.id);

                    if (file[orderIndex] != undefined) file[orderIndex].status_pay = body.status;

                    const res: boolean = await Reader.write(file);

                    return { status: res }

                }

                return { status: false, message: 'token not verify' };

            }

            return { status: false, message: 'data inn not correct' };
        }
        catch (e: any) {
            console.log(e)
            return { status: false, message: 'somethimg frong' };
        }
    })

    .post('/create-setup-intent', async () => {
        try {
            const setupIntent = await stripe.setupIntents.create({
                usage: 'off_session',
            });
            return { clientSecret: setupIntent.client_secret };
        } catch (e: any) {
            console.error("Error creating SetupIntent:", e);
            return { error: e.message };
        }
    })

    // .get('/', () => file('dist/index.html'))

    .listen(5010)








const Message = (url: string) => {

    return `<!DOCTYPE html>
<html>

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Payment Confirmation</title>
</head>

<body>

    <tbody>
        <tr>
            <td valign="top" style="padding:0;Margin:0">
                <table cellpadding="0" cellspacing="0" align="center" role="none"
                    style="border-collapse:collapse;border-spacing:0px;table-layout:fixed!important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
                    <tbody>
                        <tr>
                            <td align="center" style="padding:0;Margin:0">
                                <table bgcolor="#ffffff" align="center" cellpadding="0" cellspacing="0" role="none"
                                    style="border-collapse:collapse;border-spacing:0px;background-color:transparent;width:600px">
                                    <tbody>
                                        <tr>
                                            <td align="left"
                                                style="Margin:0;padding-top:10px;padding-bottom:10px;padding-left:20px;padding-right:20px">
                                                <table cellpadding="0" cellspacing="0" width="100%" role="none"
                                                    style="border-collapse:collapse;border-spacing:0px">
                                                    <tbody>
                                                        <tr>
                                                            <td valign="top" align="center"
                                                                style="padding:0;Margin:0;width:560px">
                                                                <table cellpadding="0" cellspacing="0" width="100%"
                                                                    role="presentation"
                                                                    style="border-collapse:collapse;border-spacing:0px">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td align="center"
                                                                                style="padding:0;Margin:0;padding-top:5px;padding-bottom:5px;font-size:0px">
                                                                                <svg xmlns="http://www.w3.org/2000/svg" style="height: 80px; width: 300px;"
                                                                                    xmlns:xlink="http://www.w3.org/1999/xlink"
                                                                                    width="120" height="49"
                                                                                    viewBox="0 0 120 49" fill="none">
                                                                                    <rect width="120" height="49"
                                                                                        fill="url(#pattern0_676_2989)" />
                                                                                    <defs>
                                                                                        <pattern id="pattern0_676_2989"
                                                                                            patternContentUnits="objectBoundingBox"
                                                                                            width="1" height="1">
                                                                                            <use xlink:href="#image0_676_2989"
                                                                                                transform="scale(0.00295894 0.00724638)" />
                                                                                        </pattern>
                                                                                        <image id="image0_676_2989"
                                                                                            width="338" height="138"
                                                                                            preserveAspectRatio="none"
                                                                                            xlink:href="data:image/png;base64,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" />
                                                                                    </defs>
                                                                                </svg>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table cellpadding="0" cellspacing="0" align="center" role="none"
                    style="border-collapse:collapse;border-spacing:0px;table-layout:fixed!important;width:100%">
                    <tbody>
                        <tr>
                            <td align="center" style="padding:0;Margin:0">
                                <table bgcolor="#ffffff" align="center" cellpadding="0" cellspacing="0" role="none"
                                    style="border-collapse:collapse;border-spacing:0px;background-color:#ffffff;width:600px">
                                    <tbody>
                                        <tr>
                                            <td align="left"
                                                style="padding:0;Margin:0;padding-bottom:10px;padding-left:20px;padding-right:20px;border-radius:20px">
                                                <table cellpadding="0" cellspacing="0" width="100%" role="none"
                                                    style="border-collapse:collapse;border-spacing:0px">
                                                    <tbody>
                                                        <tr>
                                                            <td align="left" style="padding:0;Margin:0;width:560px">
                                                                <table cellpadding="0" cellspacing="0" width="100%"
                                                                    role="presentation"
                                                                    style="border-collapse:collapse;border-spacing:0px">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td align="left"
                                                                                style="padding:5px;Margin:0">
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    Hi,&nbsp;</p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    <br>
                                                                                </p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    You requested a secure login link
                                                                                    for your IQ Lab account. Click
                                                                                    the button below to securely log in:
                                                                                </p>
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td align="center"
                                                                                style="padding:0;Margin:0;padding-top:15px;padding-bottom:15px">
                                                                                <span
                                                                                    style="border-style:solid;border-color:#2cb543;background:#2965c5;border-width:0px;display:inline-block;border-radius:6px;width:auto"><a
                                                                                        href="${url}"
                                                                                        style="text-decoration:none;color:#ffffff;font-size:18px;padding:10px 40px;display:inline-block;background:#2965c5;border-radius:6px;font-family:arial,'helvetica neue',helvetica,sans-serif;font-weight:normal;font-style:normal;line-height:21.6px;width:auto;text-align:center"
                                                                                        target="_blank"
                                                                                        data-saferedirecturl="https://www.google.com/url?q=https://mandrillapp.com/track/click/31517305/cerebrumiq.com?p%3DeyJzIjoidDVQcXNCX2h1ZUNRYVdQT1o4WEVRZ0RNUnVrIiwidiI6MiwicCI6IntcInVcIjozMTUxNzMwNSxcInZcIjoyLFwidXJsXCI6XCJodHRwczpcXFwvXFxcL2NlcmVicnVtaXEuY29tXFxcL3NpZ24taW5cXFwvP3JlZnJlc2hfdG9rZW49ZXlKaGJHY2lPaUpJVXpJMU5pSXNJblI1Y0NJNklrcFhWQ0o5LmV5SmxiV0ZwYkNJNkluZHdZWEowYm1WeVkwQm5iV0ZwYkM1amIyMGlMQ0pwWVhRaU9qRTNOVEEwTURZeU16UXNJbVY0Y0NJNk1UYzFNRFF3T1Rnek5IMC5fRXVmb3E4UG5LOUNGZmc2d2NaTXoydzNlSlNseUktcUFzOGtoTDFza0FvXCIsXCJpZFwiOlwiMGVhMzM1MWIzYWZlNDg3NDkwMjVhMGRmOGFiMWVhOTJcIixcInVybF9pZHNcIjpbXCIzNjU3YjNiNzlhMGMzZjMzYmNlZmM0MjgwY2M5YzM2YmQ0ODdhOWUwXCJdLFwibXNnX3RzXCI6MTc1MDQwNjIzNX0ifQ&amp;source=gmail&amp;ust=1750598577848000&amp;usg=AOvVaw3_3QFxnrgSQRL3XnnbsNy2">Log
                                                                                        In to My Account</a></span>
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td align="left" style="padding:0;Margin:0">
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    For security reasons, this link will
                                                                                    expire in 5 minutes. If you didn’t
                                                                                    request this link, please ignore
                                                                                    this email.</p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    <br>
                                                                                </p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    Thanks,</p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:19.2px;color:#333333;font-size:16px">
                                                                                    The IQ Lab Team</p>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <table cellpadding="0" cellspacing="0" align="center" role="none"
                    style="border-collapse:collapse;border-spacing:0px;table-layout:fixed!important;width:100%;background-color:transparent;background-repeat:repeat;background-position:center top">
                    <tbody>
                        <tr>
                            <td align="center" style="padding:0;Margin:0">
                                <table align="center" cellpadding="0" cellspacing="0"
                                    style="border-collapse:collapse;border-spacing:0px;background-color:transparent;width:640px"
                                    role="none">
                                    <tbody>
                                        <tr>
                                            <td align="left"
                                                style="Margin:0;padding-top:20px;padding-bottom:20px;padding-left:20px;padding-right:20px">
                                                <table cellpadding="0" cellspacing="0" width="100%" role="none"
                                                    style="border-collapse:collapse;border-spacing:0px">
                                                    <tbody>
                                                        <tr>
                                                            <td align="left" style="padding:0;Margin:0;width:600px">
                                                                <table cellpadding="0" cellspacing="0" width="100%"
                                                                    role="presentation"
                                                                    style="border-collapse:collapse;border-spacing:0px">
                                                                    <tbody>
                                                                        <tr>
                                                                            <td align="center"
                                                                                style="padding:0;Margin:0;padding-bottom:10px">
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:14.4px;color:#333333;font-size:12px">
                                                                                    © 2025 IQ Lab Inc, All Rights
                                                                                    Reserved.</p>
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:14.4px;color:#333333;font-size:12px">
                                                                                    1032 E Brandon Blvd #2825, Brandon,
                                                                                    FL 33511</p>
                                                                            </td>
                                                                        </tr>
                                                                        <tr>
                                                                            <td align="center"
                                                                                style="padding:0;Margin:0">
                                                                                <p
                                                                                    style="Margin:0;font-family:arial,'helvetica neue',helvetica,sans-serif;line-height:14.4px;color:#999999;font-size:12px">
                                                                                    You received this email because you
                                                                                    requested a login link for your
                                                                                    IQ Lab account.&nbsp;</p>
                                                                            </td>
                                                                        </tr>
                                                                    </tbody>
                                                                </table>
                                                            </td>
                                                        </tr>
                                                    </tbody>
                                                </table>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </td>`
}

export default Message;
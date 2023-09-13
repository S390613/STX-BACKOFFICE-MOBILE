import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import { LoginRequest } from 'types/auth';
import { getValue } from 'utils/xml';

/**
 * @https
 * POST /login
 * { uid: string }
 * credentials: 'include'
 */

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  try {
    if (request.method !== 'POST') throw new Error('Method not allowed');
    const body = request.body as LoginRequest;
    console.log('Got login request', body);

    if (!body.UserId) throw new Error('Please provide uid');
    console.log('Got uid', request.query.uid);

    console.log('Sending odin request');
    const odinResponse = await axios.get(
      'https://trade.smcindiaonline.com/inetnet/ValidateBackOffice.aspx',
      { params: body }
    );
    console.log('Got odin response', odinResponse.data);

    if (process.env.NEXT_PUBLIC_BYPASS_LOGIN === '0') {
      const code = getValue(odinResponse.data, 'Code');
      const message = getValue(odinResponse.data, 'Message');
      if (code !== '10000')
        throw new Error(`Code: ${code} Message: ${message}`);
    }

    console.log('Sending login request');
    const loginResponse = await axios.post(
      `${process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL}/Login`,
      {
        APIRequestPassword: 'SMC2018',
        APIRequestUserId: 'SMCPORTFOLIO',
        AppName: 'MOBAPP',
        Password: '',
        UserId: body.UserId,
      }
    );
    console.log('Got login response', loginResponse.data);

    const cookie = loginResponse.headers['set-cookie'];
    if (!cookie) throw new Error('Unable to find the cookie');
    console.log('Got cookie', cookie);

    response.setHeader('Set-Cookie', `${cookie}; Secure; SameSite=None;`);
    return response.status(200).json({ message: 'Logged in successfully!' });
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.log(
        'Got Axios Error',
        error.response?.status,
        error.response?.statusText,
        error.response?.data,
        error.config?.method?.toUpperCase(),
        error.config?.url
      );
    } else {
      console.log('Got Server Error', error);
    }
    return response.status(500).json({ message: error.message });
  }
}

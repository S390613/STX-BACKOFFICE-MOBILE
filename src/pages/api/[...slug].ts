import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';

const getServiceUrl = (service: string) => {
  if (service === 'backoffice') {
    return process.env.NEXT_PUBLIC_MOBILE_SERVICE_URL;
  }
  if (service === 'portfolio') {
    return process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL;
  }
  if (service === 'search') {
    return process.env.NEXT_PUBLIC_SOLR_SERVICE_URL;
  }
  if (service === 'feed') {
    return process.env.NEXT_PUBLIC_FEED_SERVICE_URL;
  }
  throw new Error('Cannot find the service base URL');
};

/**
 * @https
 * POST /{service}/{endpoint}
 * credentials: 'include'
 */

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse
) {
  try {
    // const cookie = request.headers?.['cookie'];
    const authToken = request.headers?.['authtoken'] || "";
    // if (!cookie) throw new Error('Unauthorized User');
    // console.log('Got cookie', cookie);

    const service = request.query.slug?.[0];
    if (!service) throw new Error('Invalid service');
    console.log('Got service', service);

    const endpoint = request.query.slug?.slice(1);
    if (!Array.isArray(endpoint) || endpoint.length === 0)
      throw new Error('Invalid endpoint');
    console.log('Got endpoint', endpoint.join('/'));

    const url = `${getServiceUrl(service)}/${endpoint.join('/')}`;
    console.log(
      'Sending request',
      request.method?.toUpperCase(),
      url,
      request.body
    );
    const apiResponse = await axios.request({
      url,
      data: request.body,
      params: request.query,
      headers: { 'AuthToken': authToken },
      method: request.method,
    });

    console.log('Got response', endpoint, apiResponse.status);
    return response.status(apiResponse.status).json(apiResponse.data);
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
    return response.status(500).json(error);
  }
}

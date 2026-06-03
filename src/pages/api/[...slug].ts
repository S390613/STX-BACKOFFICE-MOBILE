import axios from "axios";
import type { NextApiRequest, NextApiResponse } from "next";

const getServiceUrl = (service: string) => {
  if (service === "backoffice") {
    return process.env.NEXT_PUBLIC_MOBILE_SERVICE_URL;
  }
  if (service === "pAndL") {
    return process.env.NEXT_PUBLIC_ENV === "DEV"
      ? process.env.NEXT_PUBLIC_PANDL_REPORT_UAT_SERVICE_URL
      : process.env.NEXT_PUBLIC_PANDL_REPORT_PRD_SERVICE_URL;
  }
  if (service === "portfolio") {
    return process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL;
  }
  if (service === "search") {
    return process.env.NEXT_PUBLIC_SOLR_SERVICE_URL;
  }
  if (service === "feed") {
    return process.env.NEXT_PUBLIC_FEED_SERVICE_URL;
  }
  throw new Error("Cannot find the service base URL");
};

/**
 * @https
 * POST /{service}/{endpoint}
 * credentials: 'include'
 */

export default async function handler(
  request: NextApiRequest,
  response: NextApiResponse,
) {
  try {
    const authToken = request.headers?.["authtoken"] || "";
    const secureToken = request.headers?.["securetoken"] || "";
    const odinSessionToken = request.headers?.["odinsession"] || "";

    const service = request.query.slug?.[0];
    if (!service) throw new Error("Invalid service");

    const endpoint = request.query.slug?.slice(1);
    if (!Array.isArray(endpoint) || endpoint.length === 0)
      throw new Error("Invalid endpoint");

    const url = `${getServiceUrl(service)}/${endpoint.join("/")}`;
    const apiResponse = await axios.request({
      url,
      data: request.body,
      params: request.query,
      headers: {
        AuthToken: authToken,
        SecureToken: secureToken,
        OdinSession: odinSessionToken,
        DeploymentEnv: request.headers?.["deploymentenv"] || "",
        Platform: request.headers?.["platform"] || "",
      },
      method: request.method,
    });

    return response.status(apiResponse.status).json(apiResponse.data);
  } catch (error: any) {
    if (axios.isAxiosError(error)) {
      console.log("Got Axios Error", error);
    } else {
      console.log("Got Server Error", error);
    }
    return response.status(500).json(error);
  }
}

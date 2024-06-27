import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { store } from 'store';
import { authSlice } from 'store/auth.slice';
import { Response } from 'types';
import {
    AddTransactionRequest,
    AddTransactionResponse,
    DeleteTransactionRequest,
    DeleteTransactionResponse,
    PLReport,
    PLReportGrouped,
    PLReportRequest,
    PLReportResponse,
    PortfolioDetailsResponse,
    PortfolioHoldDiffResponse,
    PortfolioRequest,
    PortfolioSummaryResponse,
    STCGLTCGReport,
    STCGLTCGReportGrouped,
    STCGLTCGReportRequest,
    STCGLTCGReportResponse,
    ScripWiseTransactionRequest,
    ScripWiseTransactionResponse,
} from 'types/portfolio';
import { N } from 'utils/number';


export const portfolioService = createApi({
    reducerPath: 'portfolio',
    tagTypes: ['Holding'],
    async baseQuery(args, api, extraOptions) {
        const baseQuery = fetchBaseQuery({
            baseUrl:
                process.env.NEXT_PUBLIC_USE_PROXY_SERVICE === '1'
                    ? '/api/portfolio'
                    : process.env.NEXT_PUBLIC_PORTFOLIO_SERVICE_URL,
            credentials: 'include',
            prepareHeaders: (headers) => {
                const AuthToken = store.getState().auth.AuthToken;
                const SecureToken = store.getState().auth.SecureToken;
                const OdinSessionToken = store.getState().auth.OdinSessionToken;
                if (AuthToken) {
                    headers.set('AuthToken', AuthToken);
                } else if (SecureToken) {
                    headers.set('SecureToken', SecureToken);
                } else if (OdinSessionToken) {
                    headers.set('OdinSessionToken', OdinSessionToken);
                }
                return headers;
            },
        });
        const result = await baseQuery(args, api, extraOptions);
        if ((result.data as Response<unknown>)?.IsSessionExpired) {
            store.dispatch(authSlice.actions.setParty(''));
            store.dispatch(authSlice.actions.setAuthToken(''))
        }
        return result;
    },
    endpoints(build) {
        return {
            portfolioSummary: build.query<PortfolioSummaryResponse, PortfolioRequest>(
                {
                    query: (body) => ({ url: '/PortfolioSummary', method: 'POST', body }),
                }
            ),
            portfolioDetails: build.query<PortfolioDetailsResponse, PortfolioRequest>(
                {
                    query: (body) => ({ url: '/HoldingReport', method: 'POST', body }),
                    providesTags: ['Holding'],
                }
            ),
            holdDiff: build.query<PortfolioHoldDiffResponse, String>({
                query: (party) => ({ url: `/HoldingDiff/?Party=${party}`, method: 'POST' }),
                providesTags: ['Holding'],
            }),
            addTransaction: build.mutation<
                AddTransactionResponse,
                AddTransactionRequest
            >({
                query: (body) => ({ url: '/AddTransaction', method: 'POST', body }),
                invalidatesTags: ['Holding'],
            }),
            deleteTransaction: build.mutation<
                DeleteTransactionResponse,
                DeleteTransactionRequest
            >({
                query: (body) => ({ url: '/AddTransaction', method: 'POST', body }),
                invalidatesTags: ['Holding'],
            }),
            scripWiseTransaction: build.query<
                ScripWiseTransactionResponse,
                ScripWiseTransactionRequest
            >({
                query: (body) => ({ url: '/ScripWiseTran', method: 'POST', body }),
                providesTags: ['Holding'],
            }),
            stcgLtcgReport: build.query<
                STCGLTCGReportResponse,
                STCGLTCGReportRequest
            >({
                query: (body) => ({ url: '/STCGLTCGReport', method: 'POST', body }),
                transformResponse(response: Response<STCGLTCGReport[]>) {
                    const grouped: STCGLTCGReportGrouped[] = [];
                    return {
                        ...response,
                        data:
                            response.data?.reduce((result, report) => {
                                const idx = result.findIndex((res) => res.Secu === report.Secu);
                                if (idx === -1) {
                                    result.push({
                                        ...report,
                                        BuyQTY: report.BuyQTY,
                                        SellQTY: report.SellQTY,
                                        BuyAVGRate: report.BuyAVGRate,
                                        SellAVGRate: report.SellAVGRate,
                                        Val: report.Val,
                                        SellVal: report.SellVal,
                                        SGain: report.SGain,
                                        LGain: report.LGain,
                                        SLGain: report.Speculative + report.SGain + report.LGain,
                                        Speculative: report.Speculative,
                                        Transactions: [report],
                                    });
                                } else {
                                    result[idx].BuyQTY += report.BuyQTY;
                                    result[idx].SellQTY += report.SellQTY;
                                    result[idx].Val += report.Val;
                                    result[idx].SellVal += report.SellVal;
                                    result[idx].SGain += report.SGain;
                                    result[idx].LGain += report.LGain;
                                    result[idx].SLGain += report.Speculative + report.SGain + report.LGain,
                                        result[idx].Speculative += report.Speculative;
                                    result[idx].Transactions.push(report);
                                    result[idx].BuyAVGRate = +N(result[idx].Val)
                                        .div(result[idx].BuyQTY)
                                        .toFixed(2);
                                    result[idx].SellAVGRate = +N(result[idx].SellVal)
                                        .div(result[idx].SellQTY)
                                        .toFixed(2);
                                }
                                return result;
                            }, grouped) || [],
                    };
                },
            }),
            plReport: build.query<PLReportResponse, PLReportRequest>({
                query: (body) => ({ url: '/AgeingReport', method: 'POST', body }),
                transformResponse(response: Response<PLReport[]>) {
                    const grouped: PLReportGrouped[] = [];
                    return {
                        ...response,
                        data:
                            response.data?.reduce((result, report) => {
                                const idx = result.findIndex((res) => res.Secu === report.Secu);
                                if (idx === -1) {
                                    result.push({
                                        ...report,
                                        BuyQTY: report.BuyQTY,
                                        SellQTY: report.SellQTY,
                                        BuyAVGRate: report.BuyAVGRate,
                                        SellAVGRate: report.SellAVGRate,
                                        BuyValue: report.BuyValue,
                                        SellVal: report.SellVal,
                                        SGain: report.SGain,
                                        LGain: report.LGain,
                                        OPQTY: report.OPQTY,
                                        OPValue: report.OPValue,
                                        OPAVGRate: report.OPValue !== 0 ? +N(report.OPValue).div(report.OPQTY).toFixed(2) : 0,
                                        SLGain: report.Specilative + report.SGain + report.LGain + report.Unrealise,
                                        TotalGainLoss: report.Unrealise,
                                        Specilative: report.Specilative,
                                        Transactions: [report],
                                    });
                                } else {
                                    result[idx].BuyQTY += report.BuyQTY;
                                    result[idx].SellQTY += report.SellQTY;
                                    result[idx].BuyValue += report.BuyValue;
                                    result[idx].SellVal += report.SellVal;
                                    result[idx].SGain += report.SGain;
                                    result[idx].LGain += report.LGain;
                                    result[idx].Specilative += report.Specilative;
                                    result[idx].OPQTY += report.OPQTY;
                                    result[idx].OPValue += report.OPValue;
                                    result[idx].OPAVGRate = result[idx].OPValue !== 0 ? +N(result[idx].OPValue).div(result[idx].OPQTY).toFixed(2) : 0;
                                    result[idx].Transactions.push(report);
                                    result[idx].SLGain += report.Specilative + report.SGain + report.LGain + report.Unrealise;
                                    result[idx].TotalGainLoss += report.Unrealise;
                                    result[idx].BuyAVGRate = +N(result[idx].BuyValue)
                                        .div(result[idx].BuyQTY)
                                        .toFixed(2);
                                    result[idx].SellAVGRate = +N(result[idx].SellVal)
                                        .div(result[idx].SellQTY)
                                        .toFixed(2);
                                }
                                return result;
                            }, grouped) || [],
                    };
                },
            }),
        };
    },
});

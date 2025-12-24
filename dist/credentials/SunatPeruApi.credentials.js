"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SunatPeruApi = void 0;
class SunatPeruApi {
    constructor() {
        this.name = 'sunatPeruApi';
        this.displayName = 'SUNAT Perú / Facturación Electrónica';
        this.documentationUrl = 'https://nubefact.com/documentacion';
        this.properties = [
            {
                displayName: 'Proveedor de Facturación',
                name: 'provider',
                type: 'options',
                options: [
                    { name: 'Nubefact', value: 'nubefact' },
                    { name: 'Efact', value: 'efact' },
                    { name: 'Solo Funciones Locales (sin emisión)', value: 'none' },
                ],
                default: 'none',
            },
            {
                displayName: 'API Key Nubefact',
                name: 'nubefactApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['nubefact'] } },
            },
            {
                displayName: 'Ambiente Nubefact',
                name: 'nubefactEnvironment',
                type: 'options',
                options: [
                    { name: 'Demo (Pruebas)', value: 'demo' },
                    { name: 'Producción', value: 'production' },
                ],
                default: 'demo',
                displayOptions: { show: { provider: ['nubefact'] } },
            },
            {
                displayName: 'API Key Efact',
                name: 'efactApiKey',
                type: 'string',
                typeOptions: { password: true },
                default: '',
                displayOptions: { show: { provider: ['efact'] } },
            },
            {
                displayName: 'RUC Emisor',
                name: 'rucEmisor',
                type: 'string',
                default: '',
                placeholder: '20123456789',
                displayOptions: { hide: { provider: ['none'] } },
            },
        ];
        this.test = {
            request: {
                baseURL: 'https://api.exchangerate-api.com',
                url: '/v4/latest/USD',
                method: 'GET',
            },
        };
    }
}
exports.SunatPeruApi = SunatPeruApi;

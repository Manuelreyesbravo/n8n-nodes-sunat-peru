import {
	ICredentialType,
	INodeProperties,
	ICredentialTestRequest,
} from 'n8n-workflow';

export class SunatPeruApi implements ICredentialType {
	name = 'sunatPeruApi';
	displayName = 'SUNAT Perú / Facturación Electrónica';
	documentationUrl = 'https://nubefact.com/documentacion';
	properties: INodeProperties[] = [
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

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.exchangerate-api.com',
			url: '/v4/latest/USD',
			method: 'GET',
		},
	};
}
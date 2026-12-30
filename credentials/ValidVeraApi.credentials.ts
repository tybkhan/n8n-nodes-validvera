import type { IAuthenticateGeneric, ICredentialTestRequest, ICredentialType, INodeProperties } from 'n8n-workflow';

export class ValidVeraApi implements ICredentialType {
	name = 'validVeraApi';
	displayName = 'ValidVera API';
	icon = 'file:validvera.svg' as const;
	documentationUrl = 'https://validvera.com';
	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description: 'Your ValidVera API key (starts with vv_live_). Create one in your ValidVera dashboard. New accounts get 25 free credits, no card required.',
		},
	];
	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};
	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://validvera.com',
			url: '/v1/balance',
			method: 'GET',
		},
	};
}

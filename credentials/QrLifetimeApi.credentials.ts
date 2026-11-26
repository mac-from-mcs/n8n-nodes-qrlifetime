import type {
	IAuthenticateGeneric,
	Icon,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class QrLifetimeApi implements ICredentialType {
	name = 'qrLifetimeApi';

	displayName = 'QRLifetime API';

	icon: Icon = { light: 'file:../icons/qrlifetime.svg', dark: 'file:../icons/qrlifetime.dark.svg' };

	documentationUrl = 'https://qrlifetime.com/developers/';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			required: true,
			description:
				'Create a key at app.qrlifetime.com/api-keys. Included in Pro, Business and the free 14-day Pro trial.',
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
			baseURL: 'https://app.qrlifetime.com/api/v1',
			url: '/codes',
			method: 'GET',
		},
	};
}

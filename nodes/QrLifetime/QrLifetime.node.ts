import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';

const forOperation = (operation: string[]) => ({ show: { resource: ['qrCode'], operation } });

export class QrLifetime implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'QRLifetime',
		name: 'qrLifetime',
		icon: { light: 'file:../../icons/qrlifetime.svg', dark: 'file:../../icons/qrlifetime.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description:
			'Create and edit dynamic QR codes and short links that keep working even if you cancel, and read their scan counts',
		defaults: {
			name: 'QRLifetime',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'qrLifetimeApi', required: true }],
		requestDefaults: {
			baseURL: 'https://app.qrlifetime.com/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [{ name: 'QR Code', value: 'qrCode' }],
				default: 'qrCode',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['qrCode'] } },
				options: [
					{
						name: 'Create',
						value: 'create',
						action: 'Create a QR code',
						description: 'Create a dynamic QR code and its short link',
						routing: { request: { method: 'POST', url: '/codes' } },
					},
					{
						name: 'Delete',
						value: 'delete',
						action: 'Delete a QR code',
						description: 'Delete a QR code. A printed code pointing to it stops working.',
						routing: {
							request: { method: 'DELETE', url: '=/codes/{{encodeURIComponent($parameter.slug)}}' },
							output: { postReceive: [{ type: 'set', properties: { value: '={{ { "deleted": true } }}' } }] },
						},
					},
					{
						name: 'Get',
						value: 'get',
						action: 'Get a QR code',
						description: 'Get a QR code with its total number of scans',
						routing: { request: { method: 'GET', url: '=/codes/{{encodeURIComponent($parameter.slug)}}' } },
					},
					{
						name: 'Get Many',
						value: 'getAll',
						action: 'Get many QR codes',
						description: 'List your QR codes, newest first',
						routing: {
							request: { method: 'GET', url: '/codes' },
							send: { paginate: '={{ $parameter.returnAll }}' },
							operations: {
								pagination: {
									type: 'generic',
									properties: {
										continue: '={{ $response.body.hasNextPage }}',
										request: { qs: { page: '={{ ($response.body.page || 1) + 1 }}' } },
									},
								},
							},
							output: { postReceive: [{ type: 'rootProperty', properties: { property: 'docs' } }] },
						},
					},
					{
						name: 'Update',
						value: 'update',
						action: 'Update a QR code',
						description: 'Change the destination or name of a QR code, even after printing',
						routing: { request: { method: 'PATCH', url: '=/codes/{{encodeURIComponent($parameter.slug)}}' } },
					},
				],
				default: 'create',
			},
			{
				displayName: 'Slug',
				name: 'slug',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'k7mpx2a',
				description: 'Identifier of the code, as returned by Create or Get Many',
				displayOptions: forOperation(['get', 'update', 'delete']),
			},
			{
				displayName: 'Destination',
				name: 'destination',
				type: 'string',
				required: true,
				default: '',
				placeholder: 'https://example.com/menu',
				description: 'Where the QR code and its short link redirect (http or https URL)',
				displayOptions: forOperation(['create']),
				routing: { send: { type: 'body', property: 'destination' } },
			},
			{
				displayName: 'Name',
				name: 'name',
				type: 'string',
				default: '',
				description: 'Your label for the code, up to 120 characters',
				displayOptions: forOperation(['create']),
				routing: { send: { type: 'body', property: 'name' } },
			},
			{
				displayName: 'Update Fields',
				name: 'updateFields',
				type: 'collection',
				placeholder: 'Add Field',
				default: {},
				displayOptions: forOperation(['update']),
				options: [
					{
						displayName: 'Destination',
						name: 'destination',
						type: 'string',
						default: '',
						placeholder: 'https://example.com/new-page',
						description: 'New destination. The printed code redirects there within about a minute.',
						routing: { send: { type: 'body', property: 'destination' } },
					},
					{
						displayName: 'Name',
						name: 'name',
						type: 'string',
						default: '',
						description: 'New label for the code',
						routing: { send: { type: 'body', property: 'name' } },
					},
				],
			},
			{
				displayName: 'Return All',
				name: 'returnAll',
				type: 'boolean',
				default: false,
				description: 'Whether to return all results or only up to a given limit',
				displayOptions: forOperation(['getAll']),
			},
			{
				displayName: 'Limit',
				name: 'limit',
				type: 'number',
				typeOptions: { minValue: 1, maxValue: 50 },
				default: 50,
				description: 'Max number of results to return',
				displayOptions: { show: { resource: ['qrCode'], operation: ['getAll'], returnAll: [false] } },
				routing: { output: { maxResults: '={{$value}}' } },
			},
		],
	};
}

import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { htmlDescription } from './resources/html';
import { selectedHtmlDescription } from './resources/selected-html';
import { accountDescription } from './resources/account';

export class Webscraping implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'webscraping',
		name: 'N8nDevWebscraping',
		icon: { light: 'file:./webscraping.svg', dark: 'file:./webscraping.dark.svg' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Client for https://webscraping.ai API. It provides a web scaping automation API with Chrome JS rendering, rotating proxies and builtin HTML parsing',
		defaults: { name: 'webscraping' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevWebscrapingApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "HTML",
					"value": "HTML",
					"description": "Get full HTML content of pages with proxies and Chrome JS rendering"
				},
				{
					"name": "Selected HTML",
					"value": "Selected HTML",
					"description": "Get HTML content of selected page areas (like price, search results, page title, etc.)"
				},
				{
					"name": "Account",
					"value": "Account",
					"description": "Information about your account calls quota"
				}
			],
			"default": ""
		},
		...htmlDescription,
		...selectedHtmlDescription,
		...accountDescription
		],
	};
}

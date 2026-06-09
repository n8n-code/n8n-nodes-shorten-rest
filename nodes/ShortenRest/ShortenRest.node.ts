import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { aliasDescription } from './resources/alias';
import { clickDescription } from './resources/click';
import { statisticsDescription } from './resources/statistics';

export class ShortenRest implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Shorten Rest',
		name: 'N8nDevShortenRest',
		icon: { light: 'file:./shorten-rest.png', dark: 'file:./shorten-rest.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Introduction',
		defaults: { name: 'Shorten Rest' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevShortenRestApi',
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
					"name": "Alias",
					"value": "Alias",
					"description": "**Operations:** Create, Get, Update, Delete, Get List"
				},
				{
					"name": "Click",
					"value": "Click",
					"description": "**Operations:** Get List"
				},
				{
					"name": "Statistics",
					"value": "Statistics",
					"description": ""
				}
			],
			"default": ""
		},
		...aliasDescription,
		...clickDescription,
		...statisticsDescription
		],
	};
}

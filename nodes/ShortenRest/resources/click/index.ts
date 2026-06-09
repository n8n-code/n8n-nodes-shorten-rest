import type { INodeProperties } from 'n8n-workflow';

export const clickDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Click"
					]
				}
			},
			"options": [
				{
					"name": "Get Clicks",
					"value": "Get Clicks",
					"action": "Get clicks",
					"description": "Retrieve the raw click data for your account. Clicks are retrieved by creation date in descending order. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/clicks"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /clicks",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Click"
					],
					"operation": [
						"Get Clicks"
					]
				}
			}
		},
		{
			"displayName": "Continue From",
			"name": "continueFrom",
			"description": "An ID returned by a previous query to continue clicks retrieval (see lastId in response)",
			"default": "1588788835614657618",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "continueFrom",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Click"
					],
					"operation": [
						"Get Clicks"
					]
				}
			}
		},
		{
			"displayName": "Limit",
			"name": "limit",
			"description": "Number of results to return per request",
			"default": 100,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "limit",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Click"
					],
					"operation": [
						"Get Clicks"
					]
				}
			}
		},
		{
			"displayName": "API Key (Header)",
			"name": "security_apikeyauth",
			"type": "string",
			"default": "",
			"description": "API key for ApiKeyAuth (header: x-api-key)",
			"required": false,
			"routing": {
				"request": {
					"headers": {
						"x-api-key": "={{ $value }}"
					}
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Click"
					],
					"operation": [
						"Get Clicks"
					]
				}
			}
		},
];

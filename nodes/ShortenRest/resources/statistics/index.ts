import type { INodeProperties } from 'n8n-workflow';

export const statisticsDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					]
				}
			},
			"options": [
				{
					"name": "Get Statistics",
					"value": "Get Statistics",
					"action": "Get clicks statistics",
					"description": "Retrieve the raw click statistics for your account. Clicks are retrieved by creation date in descending order.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/clicks/pg"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "POST /clicks/pg",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Alias ID",
			"name": "aliasId",
			"type": "string",
			"default": "aBcDe012",
			"description": "Alias Id",
			"routing": {
				"send": {
					"property": "aliasId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Date From",
			"name": "dateFrom",
			"type": "string",
			"default": "2001-05-02",
			"description": "date From",
			"routing": {
				"send": {
					"property": "dateFrom",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Date To",
			"name": "dateTo",
			"type": "string",
			"default": "2001-05-02",
			"description": "date To",
			"routing": {
				"send": {
					"property": "dateTo",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Domain",
			"name": "domain",
			"type": "string",
			"default": "short.fyi",
			"description": "Domain name",
			"routing": {
				"send": {
					"property": "domain",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
		{
			"displayName": "Last ID",
			"name": "lastId",
			"type": "number",
			"default": 100,
			"description": "last Id",
			"routing": {
				"send": {
					"property": "lastId",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ $value }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Statistics"
					],
					"operation": [
						"Get Statistics"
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
						"Statistics"
					],
					"operation": [
						"Get Statistics"
					]
				}
			}
		},
];

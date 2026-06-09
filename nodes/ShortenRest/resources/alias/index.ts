import type { INodeProperties } from 'n8n-workflow';

export const aliasDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					]
				}
			},
			"options": [
				{
					"name": "Delete Alias",
					"value": "Delete Alias",
					"action": "Delete alias",
					"description": "Deletes a single alias by providing alias and domain. If no domain is provided the API will search for the matching alias within the Short.fyi domain",
					"routing": {
						"request": {
							"method": "DELETE",
							"url": "=/aliases"
						}
					}
				},
				{
					"name": "Get Alias",
					"value": "Get Alias",
					"action": "Get alias",
					"description": "Get detailed information for a single alias by providing its alias and domain name",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/aliases"
						}
					}
				},
				{
					"name": "Create Alias",
					"value": "Create Alias",
					"action": "Create alias",
					"description": "This POST method creates a new alias under a specified domain. If no domain is specified in the request the alias will be attached to the default domain Short.fyi \n\n **NOTE:** You can override the domain level Meta Tags and Tracking Snippets by specifying them for each URL. Any variables you add to a specific URL will always override domain level settings.",
					"routing": {
						"request": {
							"method": "POST",
							"url": "=/aliases"
						}
					}
				},
				{
					"name": "Update Alias",
					"value": "Update Alias",
					"action": "Update alias",
					"description": "Update a single short URL by providing its alias and domain as a parameter, and the data you wish to update in the body of the request. If no domain is provided you will receive the alias found attached to the Short.fyi domain (if it exists and is linked to your account!)\n\n ### NOTE: \n\n ( * )If you add a metatag or a snippet with a same name to an alias and the domain it's related to, the value will be taken from the alias and not the domain \n\n ( ** ) When you update any array property (like destinations) the block is updated **completely** so you have to specify the old records to avoid deleting them\n\n ( *** ) The method updates only the specified properties so if there was no change in one of them you don't have to send it.",
					"routing": {
						"request": {
							"method": "PUT",
							"url": "=/aliases"
						}
					}
				},
				{
					"name": "Get Aliases",
					"value": "Get Aliases",
					"action": "Get aliases by domain",
					"description": "Obtain a list of all alias names associated with your account and given domain. Result array is in descending order by creation date. \n\n If no domain is specified you will receive a list of all the alias names you have created using the Short.fyi domain. \n\n If there are more results than the limit for the request the response will return you a value in lastId property you can specify it in the continueFrom query parameter to get the next batch of records.",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/aliases/all"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "DELETE /aliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "domain which alias belongs to (string without `http/https` or `/`)",
			"default": "your.domain.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "Alias Name",
			"name": "aliasName",
			"required": true,
			"description": "alias (without `/` at the beginning)",
			"default": "aBcDe012",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "aliasName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Delete Alias"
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
						"Alias"
					],
					"operation": [
						"Delete Alias"
					]
				}
			}
		},
		{
			"displayName": "GET /aliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Get Alias"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "domain which alias belongs to (string without `http/https` or `/`)",
			"default": "your.domain.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Get Alias"
					]
				}
			}
		},
		{
			"displayName": "Alias Name",
			"name": "aliasName",
			"required": true,
			"description": "alias value (without `/` at the beginning)",
			"default": "aBcDe012",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "aliasName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Get Alias"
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
						"Alias"
					],
					"operation": [
						"Get Alias"
					]
				}
			}
		},
		{
			"displayName": "POST /aliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "domain which alias will belong to (string without `http/https` or `/`)",
			"default": "your.domain.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Alias Name",
			"name": "aliasName",
			"description": "alias (without `/` at the beginning)",
			"default": "aBcDe012",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "aliasName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Metatags",
			"name": "metatags",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "metatags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "Snippets",
			"name": "snippets",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "snippets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Create Alias"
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
						"Alias"
					],
					"operation": [
						"Create Alias"
					]
				}
			}
		},
		{
			"displayName": "PUT /aliases",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "domain which alias belongs to (string without `http/https` or `/`)",
			"default": "your.domain.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Alias Name",
			"name": "aliasName",
			"required": true,
			"description": "alias (without `/` at the beginning)",
			"default": "aBcDe012",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "aliasName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Destinations",
			"name": "destinations",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "destinations",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Metatags",
			"name": "metatags",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "metatags",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "Snippets",
			"name": "snippets",
			"type": "json",
			"default": "[\n  {}\n]",
			"routing": {
				"send": {
					"property": "snippets",
					"propertyInDotNotation": false,
					"type": "body",
					"value": "={{ JSON.parse($value) }}"
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Update Alias"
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
						"Alias"
					],
					"operation": [
						"Update Alias"
					]
				}
			}
		},
		{
			"displayName": "GET /aliases/all",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Get Aliases"
					]
				}
			}
		},
		{
			"displayName": "Domain Name",
			"name": "domainName",
			"description": "The domain name to get the aliases for (string without `http/https` or `/`)",
			"default": "your.domain.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "domainName",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"Alias"
					],
					"operation": [
						"Get Aliases"
					]
				}
			}
		},
		{
			"displayName": "Continue From",
			"name": "continueFrom",
			"description": "An ID returned by a previous query to continue aliases retrieval (see lastId in response)",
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
						"Alias"
					],
					"operation": [
						"Get Aliases"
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
						"Alias"
					],
					"operation": [
						"Get Aliases"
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
						"Alias"
					],
					"operation": [
						"Get Aliases"
					]
				}
			}
		},
];

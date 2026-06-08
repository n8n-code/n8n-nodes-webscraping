import type { INodeProperties } from 'n8n-workflow';

export const htmlDescription: INodeProperties[] = [
		{
			"displayName": "Operation",
			"name": "operation",
			"type": "options",
			"noDataExpression": true,
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					]
				}
			},
			"options": [
				{
					"name": "Get HTML",
					"value": "Get HTML",
					"action": "Page HTML by URL",
					"description": "Returns just HTML on success, JSON on error",
					"routing": {
						"request": {
							"method": "GET",
							"url": "=/html"
						}
					}
				}
			],
			"default": ""
		},
		{
			"displayName": "GET /html",
			"name": "operation",
			"type": "notice",
			"typeOptions": {
				"theme": "info"
			},
			"default": "",
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Url",
			"name": "url",
			"required": true,
			"description": "URL of the target page",
			"default": "https://example.com",
			"type": "string",
			"routing": {
				"send": {
					"type": "query",
					"property": "url",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Headers",
			"name": "headers",
			"description": "HTTP headers to pass to the target page. Can be specified either via a nested query parameter (...&headers[One]=value1&headers=[Another]=value2) or as a JSON encoded object (...&headers={\"One\": \"value1\", \"Another\": \"value2\"})",
			"default": "{\"Cookie\":\"session=some_id\"}",
			"type": "json",
			"routing": {
				"send": {
					"type": "query",
					"property": "headers",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Timeout",
			"name": "timeout",
			"description": "Maximum processing time in ms. Increase it in case of timeout errors (10000 by default, maximum is 30000)",
			"default": 10000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Js",
			"name": "js",
			"description": "Execute on-page JavaScript using a headless browser (true by default)",
			"default": true,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "js",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Js Timeout",
			"name": "js_timeout",
			"description": "Maximum JavaScript rendering time in ms. Increase it in case if you see a loading indicator instead of data on the target page.",
			"default": 2000,
			"type": "number",
			"routing": {
				"send": {
					"type": "query",
					"property": "js_timeout",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Proxy",
			"name": "proxy",
			"description": "Type of proxy, use residential proxies if your site restricts traffic from datacenters (datacenter by default). Note that residential proxy requests are more expensive than datacenter, see the pricing page for details.",
			"default": "datacenter",
			"type": "options",
			"options": [
				{
					"name": "Datacenter",
					"value": "datacenter"
				},
				{
					"name": "Residential",
					"value": "residential"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "proxy",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Country",
			"name": "country",
			"description": "Country of the proxy to use (US by default). Only available on Startup and Custom plans.",
			"default": "us",
			"type": "options",
			"options": [
				{
					"name": "Us",
					"value": "us"
				},
				{
					"name": "Gb",
					"value": "gb"
				},
				{
					"name": "De",
					"value": "de"
				},
				{
					"name": "It",
					"value": "it"
				},
				{
					"name": "Fr",
					"value": "fr"
				},
				{
					"name": "Ca",
					"value": "ca"
				},
				{
					"name": "Es",
					"value": "es"
				},
				{
					"name": "Ru",
					"value": "ru"
				},
				{
					"name": "Jp",
					"value": "jp"
				},
				{
					"name": "Kr",
					"value": "kr"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "country",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Device",
			"name": "device",
			"description": "Type of device emulation.",
			"default": "desktop",
			"type": "options",
			"options": [
				{
					"name": "Desktop",
					"value": "desktop"
				},
				{
					"name": "Mobile",
					"value": "mobile"
				},
				{
					"name": "Tablet",
					"value": "tablet"
				}
			],
			"routing": {
				"send": {
					"type": "query",
					"property": "device",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Error On 404",
			"name": "error_on_404",
			"description": "Return error on 404 HTTP status on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_404",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Error On Redirect",
			"name": "error_on_redirect",
			"description": "Return error on redirect on the target page (false by default).",
			"default": false,
			"type": "boolean",
			"routing": {
				"send": {
					"type": "query",
					"property": "error_on_redirect",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
		{
			"displayName": "Api Key",
			"name": "security_api_key",
			"type": "string",
			"default": "",
			"description": "API key for api_key (query: api_key)",
			"required": false,
			"routing": {
				"send": {
					"type": "query",
					"property": "api_key",
					"value": "={{ $value }}",
					"propertyInDotNotation": false
				}
			},
			"displayOptions": {
				"show": {
					"resource": [
						"HTML"
					],
					"operation": [
						"Get HTML"
					]
				}
			}
		},
];
